// 노션에서 견적서와 견적 항목을 읽습니다(읽기 전용).
// 결과를 캐시하지 않고 부를 때마다 다시 조회합니다.
import "server-only";

import {
  APIErrorCode,
  ClientErrorCode,
  isFullPage,
  isNotionClientError,
  type PageObjectResponse,
} from "@notionhq/client";
import { connection } from "next/server";

import { getNotionConfig } from "@/lib/notion/client";
import {
  readDate,
  readFirstRelationId,
  readNumber,
  readStatus,
  readText,
  readTitle,
} from "@/lib/notion/properties";
import type { QuoteItemRecord, QuoteRecord } from "@/lib/quote/types";

// 노션 페이지 ID: 32자리 16진수(하이픈은 있어도 되고 없어도 됨)
const PAGE_ID_PATTERN =
  /^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;

export type QuoteHeaderResult =
  | {
      status: "ok";
      quote: Omit<QuoteRecord, "items">;
      isInTrash: boolean;
    }
  | { status: "unavailable" }
  | { status: "failed" };

export type QuoteItemsResult =
  { status: "ok"; items: QuoteItemRecord[] } | { status: "failed" };

function normalizeId(id: string) {
  return id.replaceAll("-", "").toLowerCase();
}

// SDK 오류는 logger가 코드를 남기므로, 그 밖의 오류만 여기서 남깁니다
function logUnexpectedError(error: unknown) {
  if (!isNotionClientError(error)) {
    console.error(
      "[notion] 조회 실패:",
      error instanceof Error ? error.message : "알 수 없는 오류",
    );
  }
}

// 견적서 조회에서만 "없는 견적서"로 볼 수 있는 오류입니다
function isNotFoundError(error: unknown) {
  return (
    isNotionClientError(error) &&
    (error.code === APIErrorCode.ObjectNotFound ||
      error.code === APIErrorCode.ValidationError ||
      error.code === ClientErrorCode.InvalidPathParameter)
  );
}

// 견적서 1건을 읽습니다. 항목은 queryQuoteItems로 따로 읽습니다.
// 상태 "발행"과 휴지통 여부의 판단은 부르는 쪽에서 합니다.
export async function retrieveQuote(id: string): Promise<QuoteHeaderResult> {
  if (!PAGE_ID_PATTERN.test(id)) {
    return { status: "unavailable" };
  }

  // 실제 요청이 온 뒤에 조회합니다. 미리 그리는 단계의 중단 신호를
  // 아래 catch가 "불러오기 실패"로 삼키지 않도록 try 밖에 둡니다.
  await connection();

  try {
    const { client, quoteDataSourceId } = getNotionConfig();
    const page = await client.pages.retrieve({ page_id: id });
    if (!isFullPage(page)) {
      throw new Error("견적서 페이지의 속성을 받지 못했습니다.");
    }

    // 다른 데이터베이스의 페이지는 속성을 읽기 전에 거릅니다
    if (
      page.parent.type !== "data_source_id" ||
      normalizeId(page.parent.data_source_id) !== normalizeId(quoteDataSourceId)
    ) {
      return { status: "unavailable" };
    }

    const { properties } = page;
    return {
      status: "ok",
      isInTrash: page.in_trash,
      quote: {
        id: page.id,
        quoteNumber: readTitle(properties, "견적 번호"),
        clientName: readText(properties, "클라이언트명"),
        issueDate: readDate(properties, "발행일"),
        validUntil: readDate(properties, "유효기간"),
        status: readStatus(properties, "상태"),
        note: readText(properties, "비고"),
      },
    };
  } catch (error) {
    if (isNotFoundError(error)) {
      return { status: "unavailable" };
    }
    logUnexpectedError(error);
    return { status: "failed" };
  }
}

function toItemRecord(page: PageObjectResponse): QuoteItemRecord {
  const { properties } = page;
  return {
    id: page.id,
    name: readTitle(properties, "항목명"),
    quantity: readNumber(properties, "수량"),
    unitPrice: readNumber(properties, "단가"),
    sortOrder: readNumber(properties, "표시 순서"),
    quoteId: readFirstRelationId(properties, "견적서"),
  };
}

// 표시 순서 오름차순, 빈 값은 뒤, 같거나 비면 노션에서 만든 순
function compareItemPages(
  a: { item: QuoteItemRecord; createdTime: string },
  b: { item: QuoteItemRecord; createdTime: string },
) {
  const orderA = a.item.sortOrder ?? Number.POSITIVE_INFINITY;
  const orderB = b.item.sortOrder ?? Number.POSITIVE_INFINITY;
  if (orderA !== orderB) {
    return orderA < orderB ? -1 : 1;
  }
  // 만든 시각은 분 단위라, 같으면 0을 돌려줘 노션이 보낸 순서를 유지합니다
  return a.createdTime.localeCompare(b.createdTime);
}

// 견적서에 연결된 항목을 다음 결과가 없을 때까지 모두 읽습니다.
// 여기서 난 404는 "견적 항목" 공유 누락일 수 있어 모든 오류를 불러오기 실패로 봅니다.
export async function queryQuoteItems(
  quoteId: string,
): Promise<QuoteItemsResult> {
  await connection();

  try {
    const { client, itemDataSourceId } = getNotionConfig();
    const rows: { item: QuoteItemRecord; createdTime: string }[] = [];
    let cursor: string | null = null;

    do {
      const response: Awaited<ReturnType<typeof client.dataSources.query>> =
        await client.dataSources.query({
          data_source_id: itemDataSourceId,
          filter: { property: "견적서", relation: { contains: quoteId } },
          sorts: [
            { property: "표시 순서", direction: "ascending" },
            { timestamp: "created_time", direction: "ascending" },
          ],
          page_size: 100,
          start_cursor: cursor,
        });

      // 노션이 결과를 일부만 준 경우 적은 금액이 보이지 않도록 실패 처리합니다
      if (response.request_status?.type === "incomplete") {
        throw new Error("항목을 끝까지 읽지 못했습니다.");
      }

      for (const page of response.results) {
        if (page.object !== "page" || !isFullPage(page)) {
          throw new Error("항목의 속성을 받지 못했습니다.");
        }
        rows.push({ item: toItemRecord(page), createdTime: page.created_time });
      }

      cursor = response.has_more ? response.next_cursor : null;
    } while (cursor !== null);

    rows.sort(compareItemPages);
    return { status: "ok", items: rows.map((row) => row.item) };
  } catch (error) {
    logUnexpectedError(error);
    return { status: "failed" };
  }
}
