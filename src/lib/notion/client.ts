// 노션 연결 설정입니다. 접근 키를 다루므로 서버에서만 가져올 수 있습니다.
import "server-only";

import { Client, LogLevel } from "@notionhq/client";

// SDK 기본값(요청당 60초, 재시도 2회, 최대 60초 대기)은 화면이 오래 기다려 줄입니다.
const REQUEST_TIMEOUT_MS = 10_000;
const RETRY_OPTIONS = {
  maxRetries: 1,
  initialRetryDelayMs: 500,
  maxRetryDelayMs: 2_000,
};

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    // 이름만 남기고 값은 기록하지 않습니다
    console.error(`[notion] 환경 변수가 없습니다: ${name}`);
    throw new Error("노션 설정이 없습니다.");
  }
  return value;
}

// 빌드할 때가 아니라 요청이 올 때 환경 변수를 확인합니다.
export function getNotionConfig() {
  const client = new Client({
    auth: requireEnv("NOTION_API_KEY"),
    timeoutMs: REQUEST_TIMEOUT_MS,
    retry: RETRY_OPTIONS,
    logLevel: LogLevel.WARN,
    // 응답 본문과 메시지는 남기지 않고 오류 코드만 남깁니다
    logger: (_level, _message, extraInfo) => {
      console.warn("[notion] 요청 실패:", extraInfo.code);
    },
  });

  return {
    client,
    quoteDataSourceId: requireEnv("NOTION_QUOTE_DATA_SOURCE_ID"),
    itemDataSourceId: requireEnv("NOTION_ITEM_DATA_SOURCE_ID"),
  };
}
