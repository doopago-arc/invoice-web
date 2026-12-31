import Link from "next/link";

import { CopyButton } from "@/components/common/copy-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const startCommand = "npm install && npm run dev";

export function Hero() {
  return (
    <section className="flex flex-col items-center gap-5 py-16 text-center">
      <Badge variant="secondary">Next.js · TypeScript · Tailwind CSS</Badge>
      <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        바로 시작하는 웹 프로젝트
      </h1>
      <p className="max-w-xl text-muted-foreground text-balance">
        {siteConfig.description}. 이름과 메뉴, 문구만 바꿔서 사용하세요.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
          대시보드 보기
        </Link>
        <Link href="/about" className={buttonVariants({ size: "lg", variant: "outline" })}>
          소개 보기
        </Link>
      </div>
      <div className="flex items-center gap-2 rounded-lg border bg-muted/50 py-1.5 pr-1.5 pl-3">
        <code className="font-mono text-sm">{startCommand}</code>
        <CopyButton text={startCommand} />
      </div>
    </section>
  );
}
