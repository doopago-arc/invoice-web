import { Accessibility, Blocks, LayoutDashboard, Moon, Smartphone, Zap } from "lucide-react";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  { icon: Zap, title: "최신 Next.js", description: "App Router와 서버 컴포넌트를 기본으로 사용합니다." },
  { icon: Blocks, title: "계층형 컴포넌트", description: "부품, 조합, 레이아웃, 구역을 폴더로 나눴습니다." },
  { icon: Moon, title: "다크 모드", description: "라이트, 다크, 시스템 설정을 지원합니다." },
  { icon: Smartphone, title: "반응형 화면", description: "휴대폰과 PC 모두에 맞춰 배치가 바뀝니다." },
  { icon: LayoutDashboard, title: "대시보드", description: "사이드바가 있는 관리 화면 예시가 들어 있습니다." },
  { icon: Accessibility, title: "접근성", description: "Base UI 기반 부품이 키보드 조작을 지원합니다." },
];

export function Features() {
  return (
    <section className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ icon: Icon, title, description }) => (
        <Card key={title}>
          <CardHeader>
            <Icon className="mb-2 size-5" />
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </section>
  );
}
