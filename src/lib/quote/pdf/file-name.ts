// PDF 파일 이름은 "견적서_견적번호.pdf"입니다.
export function quotePdfFileName(quoteNumber: string) {
  // 파일 이름에 쓸 수 없는 문자와 줄바꿈 같은 제어 문자는 "-"로 바꿉니다
  const safeNumber = quoteNumber.replace(/[\\/:*?"<>|\p{Cc}]/gu, "-");
  return `견적서_${safeNumber}.pdf`;
}

// 응답 헤더에는 한글을 그대로 넣을 수 없어 UTF-8로 바꿔 적습니다(RFC 5987).
export function attachmentHeader(fileName: string) {
  const encoded = encodeURIComponent(fileName).replace(
    /['()*]/g,
    (letter) => `%${letter.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `attachment; filename="quote.pdf"; filename*=UTF-8''${encoded}`;
}
