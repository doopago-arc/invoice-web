import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

// 첫 화면, 열람 불가, 불러오기 실패처럼 안내만 하는 화면의 공통 모양입니다.
export function NoticeCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: React.ReactNode; // 버튼이 필요한 화면에서만 넣습니다
}) {
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/40 px-4 py-10">
      <Card className="w-full max-w-md text-center shadow-sm [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(8)]">
        <CardContent className="flex flex-col items-center gap-4">
          <span className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Icon className="size-7 text-muted-foreground" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          <p className="text-base text-muted-foreground">{description}</p>
          {children}
        </CardContent>
      </Card>
    </main>
  );
}
