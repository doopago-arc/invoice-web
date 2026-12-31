// Claude Code가 파일을 저장한 직후(PostToolUse) 실행되는 스크립트입니다.
// 저장한 파일 하나만 Prettier로 정리하고, ESLint로 검사합니다.
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { extname, isAbsolute, join, relative, sep } from "node:path";
import { text } from "node:stream/consumers";
import { promisify } from "node:util";

const run = promisify(execFile);

// ESLint로 검사할 파일 종류입니다.
const LINT_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"];

// 종료 코드의 뜻: 2는 Claude에게 오류를 전달하고, 1은 사용자에게만 알립니다.
const EXIT_TELL_CLAUDE = 2;
const EXIT_TOOL_PROBLEM = 1;

// 프로젝트 안의 파일이고, 정리해도 되는 위치인지 확인합니다.
function isTargetFile(projectDir, filePath) {
  const pathInProject = relative(projectDir, filePath);
  const parts = pathInProject.split(sep);
  const isOutside = parts[0] === ".." || isAbsolute(pathInProject);
  return !isOutside && !parts.includes("node_modules") && existsSync(filePath);
}

// node_modules에 설치된 도구를 셸 없이 실행합니다.
// 셸을 거치지 않으므로 파일 이름에 특수문자가 있어도 안전합니다.
async function runTool(projectDir, scriptPath, args) {
  const script = join(projectDir, "node_modules", scriptPath);
  if (!existsSync(script)) {
    console.error(`[format-file] ${scriptPath}가 없습니다. npm install을 실행해 주세요.`);
    process.exit(EXIT_TOOL_PROBLEM);
  }
  await run(process.execPath, [script, ...args], { cwd: projectDir });
}

// 도구가 실패했을 때, Claude가 고칠 수 있는 문제인지 구분해서 종료합니다.
function reportFailure(toolName, error, canClaudeFix) {
  const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
  console.error(`[format-file] ${toolName}\n${output || error.message}`);
  process.exit(canClaudeFix ? EXIT_TELL_CLAUDE : EXIT_TOOL_PROBLEM);
}

async function main() {
  // 훅 정보는 표준 입력(stdin)으로 JSON 형태로 들어옵니다.
  const input = JSON.parse(await text(process.stdin));
  const filePath = input.tool_input?.file_path;
  const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd;

  if (!filePath || !projectDir || !isTargetFile(projectDir, filePath)) {
    return;
  }

  // 1단계: 코드 모양 정리. 지원하지 않는 파일과 제외 목록은 Prettier가 건너뜁니다.
  try {
    await runTool(projectDir, "prettier/bin/prettier.cjs", [
      "--write",
      "--ignore-unknown",
      filePath,
    ]);
  } catch (error) {
    const isSyntaxError = String(error.stderr).includes("SyntaxError");
    reportFailure("Prettier", error, isSyntaxError);
  }

  // 2단계: 코드 문제 검사. 고칠 수 있는 것은 고치고, 남은 오류만 알립니다.
  if (!LINT_EXTENSIONS.includes(extname(filePath))) {
    return;
  }
  try {
    await runTool(projectDir, "eslint/bin/eslint.js", [
      "--fix",
      "--quiet",
      "--no-warn-ignored",
      filePath,
    ]);
  } catch (error) {
    // ESLint 종료 코드 1은 코드 오류, 그 밖은 설정 문제입니다.
    reportFailure("ESLint", error, error.code === 1);
  }
}

main().catch((error) => {
  console.error(`[format-file] ${error.message}`);
  process.exit(EXIT_TOOL_PROBLEM);
});
