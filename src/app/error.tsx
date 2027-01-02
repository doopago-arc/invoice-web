"use client"; // 오류 화면은 브라우저에서 동작해야 합니다

import { TriangleAlertIcon } from "lucide-react";
import { useEffect } from "react";

import { NoticeCard } from "@/components/common/notice-card";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // 실제 서비스에서는 오류 수집 도구로 보내세요.
    console.error(error);
  }, [error]);

  // 내부 정보가 새지 않도록 오류 내용은 화면에 보여주지 않습니다.
  return (
    <NoticeCard
      icon={TriangleAlertIcon}
      title="견적서를 불러오지 못했습니다."
      description="잠시 후 다시 시도해 주세요."
    >
      <Button size="lg" className="h-11 px-6" onClick={() => retry()}>
        다시 시도
      </Button>
    </NoticeCard>
  );
}
