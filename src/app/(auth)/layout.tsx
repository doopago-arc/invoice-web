import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

// 로그인처럼 내용을 화면 한가운데에 놓는 페이지들의 공통 틀
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      {/* flex-1: 헤더와 푸터를 뺀 남은 높이를 모두 차지합니다 */}
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
