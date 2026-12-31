import { LayoutDashboard, Settings, type LucideIcon } from "lucide-react";

// 사이트 이름과 메뉴를 한곳에서 관리합니다. 새 프로젝트에서는 이 파일부터 고치세요.
export const siteConfig = {
  name: "Next 스타터킷",
  description: "Next.js와 shadcn/ui로 만든 범용 웹 스타터킷",
};

// 상단 헤더 메뉴
export const mainNav = [
  { title: "소개", href: "/about" },
  { title: "대시보드", href: "/dashboard" },
];

// 대시보드 사이드바 메뉴
export const dashboardNav: { title: string; href: string; icon: LucideIcon }[] = [
  { title: "개요", href: "/dashboard", icon: LayoutDashboard },
  { title: "설정", href: "/dashboard/settings", icon: Settings },
];
