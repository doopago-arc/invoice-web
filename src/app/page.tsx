import { Container } from "@/components/common/container";
import { PageHeader } from "@/components/common/page-header";
import { siteConfig } from "@/config/site";

// 견적서는 고유 링크로만 열기 때문에 첫 화면에는 안내만 둡니다.
export default function HomePage() {
  return (
    <main className="flex flex-1 items-center justify-center py-10 text-center">
      <Container>
        <PageHeader
          title={siteConfig.name}
          description="견적서는 전달받은 고유 링크로 확인해 주세요."
        />
      </Container>
    </main>
  );
}
