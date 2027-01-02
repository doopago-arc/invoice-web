// 노션 속성을 화면에서 쓰는 값으로 바꿉니다.
// 속성이 없거나 타입이 다르면 빈 값으로 숨기지 않고 오류를 던집니다.
// 속성은 있는데 값이 비어 있으면 null입니다(숫자 0과 다릅니다).
import "server-only";

import type { PageObjectResponse } from "@notionhq/client";

import type { QuoteStatus } from "@/lib/quote/types";

type Properties = PageObjectResponse["properties"];
type Property = Properties[string];

function readProperty<Type extends Property["type"]>(
  properties: Properties,
  name: string,
  type: Type,
) {
  const property = properties[name];
  if (property === undefined || property.type !== type) {
    throw new Error(`노션 속성이 없거나 타입이 다릅니다: ${name}`);
  }
  return property as Extract<Property, { type: Type }>;
}

// 서식이 다른 부분은 조각으로 나뉘어 오므로 모두 이어 붙입니다
function joinText(fragments: { plain_text: string }[]) {
  const text = fragments.map((fragment) => fragment.plain_text).join("");
  return text === "" ? null : text;
}

export function readTitle(properties: Properties, name: string) {
  return joinText(readProperty(properties, name, "title").title);
}

export function readText(properties: Properties, name: string) {
  return joinText(readProperty(properties, name, "rich_text").rich_text);
}

export function readNumber(properties: Properties, name: string) {
  return readProperty(properties, name, "number").number;
}

// 기간(시작~끝)이면 끝 날짜를 쓰고, 시각이 붙어 있으면 날짜만 남깁니다
export function readDate(properties: Properties, name: string) {
  const { date } = readProperty(properties, name, "date");
  return date === null ? null : (date.end ?? date.start).slice(0, 10);
}

// 정해 둔 두 값이 아니면 "발행"이 아니므로 null로 둡니다
export function readStatus(
  properties: Properties,
  name: string,
): QuoteStatus | null {
  const value = readProperty(properties, name, "select").select?.name;
  return value === "작성 중" || value === "발행" ? value : null;
}

export function readFirstRelationId(properties: Properties, name: string) {
  return readProperty(properties, name, "relation").relation[0]?.id ?? null;
}
