import type { Metadata } from "next";

import { Container } from "@/components/common/container";
import { PageHeader } from "@/components/common/page-header";

// 탭 제목은 고정값입니다. 견적 번호를 넣으면 미발행 견적서의 존재가 드러날 수 있습니다.
export const metadata: Metadata = {
  title: "견적서",
};

// 견적 내용은 아직 없습니다. 화면 구역은 Task 007에서 추가합니다.
export default function QuotePage() {
  return (
    <main className="flex-1 py-10">
      <Container>
        <PageHeader title="견적서" />
      </Container>
    </main>
  );
}
