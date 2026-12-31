import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "소개" };

const stack = ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "shadcn/ui + Base UI", "lucide-react", "next-themes, sonner, usehooks-ts, date-fns"];

// 아래층은 위층을 가져다 쓰지 않습니다.
const layers = [
  { path: "app/**/page.tsx", role: "페이지: 구역을 배치" },
  { path: "components/sections", role: "구역: 화면의 한 부분" },
  { path: "components/layout", role: "레이아웃: 헤더, 푸터, 사이드바" },
  { path: "components/common", role: "공통 조합: 여러 화면에서 재사용" },
  { path: "components/ui", role: "기본 부품: shadcn/ui" },
];

export default function AboutPage() {
  return (
    <div className="space-y-6 py-10">
      <PageHeader title="소개" description="이 스타터킷의 기술 스택과 폴더 구조입니다." />
      <Card>
        <CardHeader>
          <CardTitle>기술 스택</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-inside list-disc space-y-1">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>컴포넌트 계층 (위에서 아래로 가져다 씀)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {layers.map((layer) => (
            <div key={layer.path} className="flex flex-col sm:flex-row sm:justify-between">
              <code className="font-mono">{layer.path}</code>
              <span className="text-muted-foreground">{layer.role}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
