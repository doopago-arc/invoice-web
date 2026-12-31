import { Blocks } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/common/container";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    // sticky: 스크롤해도 헤더가 위에 붙어 있습니다.
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center gap-4">
        <MobileNav />
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Blocks className="size-5" />
          {siteConfig.name}
        </Link>
        <nav className="hidden gap-4 text-sm md:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Link href="/login" className={buttonVariants({ variant: "ghost" })}>
            로그인
          </Link>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
