// Claude Code 훅에서 실행되어 슬랙으로 알림을 보내는 스크립트입니다.
// 주의: stdout에 값을 쓰면 훅의 결정으로 해석될 수 있으므로, 안내는 모두 stderr에 씁니다.
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, join } from "node:path";
import { text } from "node:stream/consumers";

// 웹훅 주소는 비밀값이라 저장소 밖에 보관합니다.
const WEBHOOK_FILE = join(homedir(), ".claude", "slack-webhook-url.txt");
const WEBHOOK_PREFIX = "https://hooks.slack.com/";
const TIMEOUT_MS = 10_000;

// 설명(description)이 "명령 요약"을 뜻하는 도구만 적습니다.
// 다른 도구의 description에는 본문이 통째로 들어 있을 수 있습니다.
const TOOLS_WITH_SUMMARY = ["Bash", "PowerShell", "Agent"];

// 글자 수가 넘치면 잘라 냅니다.
function shorten(value, maxLength) {
  const characters = Array.from(value.trim());
  if (characters.length <= maxLength) {
    return characters.join("");
  }
  return `${characters.slice(0, maxLength).join("")}…`;
}

// 답변에서 내용이 있는 첫 줄을 찾습니다. 코드 블록, 표, 구분선은 건너뜁니다.
function findFirstTextLine(answer) {
  let insideCodeBlock = false;
  for (const rawLine of answer.split("\n")) {
    const line = rawLine.trim();
    if (line.startsWith("```")) {
      insideCodeBlock = !insideCodeBlock;
      continue;
    }
    const isTableOrDivider = line.startsWith("|") || /^[-*_]{3,}$/.test(line);
    if (!insideCodeBlock && line !== "" && !isTableOrDivider) {
      return line;
    }
  }
  return "";
}

// 휴대폰에서 읽기 쉽도록 마크다운 기호를 지웁니다.
function removeMarkdown(line) {
  return line
    .replace(/^(#{1,6}|>|[-*+]|\d+\.)\s+/, "") // 줄 앞의 제목, 인용, 목록 기호
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // 링크는 글자만 남김
    .replaceAll("**", "")
    .replaceAll("`", "");
}

// 답변의 제목(또는 첫 문장)을 한 줄로 뽑습니다.
function extractTopic(answer) {
  const line = findFirstTextLine(answer);
  const plainLine = removeMarkdown(line);
  if (line.startsWith("#")) {
    return shorten(plainLine, 79);
  }

  // 마침표 뒤에 공백이 있을 때만 나누므로 settings.json 같은 이름은 잘리지 않습니다.
  let topic = "";
  for (const sentence of plainLine.split(/(?<=[.!?])\s+/)) {
    topic = `${topic} ${sentence}`.trim();
    // "잘 하셨습니다."처럼 너무 짧으면 다음 문장까지 붙입니다.
    if (topic.length >= 20) {
      break;
    }
  }
  return shorten(topic, 79);
}

// 슬랙이 특별하게 해석하는 문자를 바꿔, <!channel> 같은 전체 호출을 막습니다.
function escapeForSlack(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildPermissionMessage(input, projectName) {
  const toolName = input.tool_name ?? "알 수 없는 도구";

  if (toolName === "AskUserQuestion") {
    return `❓ [${projectName}] 질문에 답을 기다려요`;
  }
  if (toolName === "ExitPlanMode") {
    return `📋 [${projectName}] 계획 승인을 기다려요`;
  }

  const lines = [`🔐 [${projectName}] 권한 요청`, `도구: ${toolName}`];
  const description = input.tool_input?.description;
  if (TOOLS_WITH_SUMMARY.includes(toolName) && typeof description === "string") {
    lines.push(`설명: ${shorten(description, 79)}`);
  }
  return lines.join("\n");
}

function buildStopMessage(input, projectName) {
  // 백그라운드 작업이 남아 있으면 아직 다 끝난 것이 아닙니다.
  const runningCount = input.background_tasks?.length ?? 0;
  const title =
    runningCount > 0
      ? `⏳ [${projectName}] 응답 완료, 백그라운드 작업 ${runningCount}개 진행 중`
      : `✅ [${projectName}] 작업 완료`;

  const topic = extractTopic(input.last_assistant_message ?? "");
  if (topic === "") {
    return title;
  }
  return `${title}\n${topic}`;
}

function buildMessage(input) {
  const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();
  const projectName = basename(projectDir);

  if (input.hook_event_name === "PermissionRequest") {
    return buildPermissionMessage(input, projectName);
  }
  if (input.hook_event_name === "Stop") {
    return buildStopMessage(input, projectName);
  }
  return null;
}

async function readWebhookUrl() {
  let url;
  try {
    url = (await readFile(WEBHOOK_FILE, "utf8")).trim();
  } catch {
    throw new Error(`웹훅 주소 파일을 읽을 수 없습니다: ${WEBHOOK_FILE}`);
  }
  if (!url.startsWith(WEBHOOK_PREFIX)) {
    throw new Error(`웹훅 주소는 ${WEBHOOK_PREFIX} 로 시작해야 합니다`);
  }
  return url;
}

async function main() {
  // 훅 정보는 표준 입력(stdin)으로 JSON 형태로 들어옵니다.
  const input = JSON.parse(await text(process.stdin));
  const message = buildMessage(input);
  if (message === null) {
    return;
  }

  const url = await readWebhookUrl();

  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: escapeForSlack(message) }),
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    // 오류 원문에는 주소가 섞일 수 있어 종류만 남깁니다.
    throw new Error(`슬랙에 연결하지 못했습니다 (${error.name})`);
  }

  if (!response.ok) {
    throw new Error(`슬랙이 요청을 거절했습니다 (HTTP ${response.status})`);
  }
  console.error("슬랙 알림을 보냈습니다");
}

// 알림이 실패해도 Claude의 작업은 막지 않도록 정상 종료합니다.
main().catch((error) => {
  console.error(`[slack-notify] ${error.message}`);
});
