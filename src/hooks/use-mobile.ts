import { useMediaQuery } from "usehooks-ts";

const MOBILE_BREAKPOINT = 768;

// 화면 폭이 좁으면 true. 서버에는 화면 정보가 없으므로 처음에는 false입니다.
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    initializeWithValue: false,
  });
}
