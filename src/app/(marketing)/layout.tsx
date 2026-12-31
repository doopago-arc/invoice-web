import { Container } from "@/components/common/container";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Container>{children}</Container>
      </main>
      <SiteFooter />
    </>
  );
}
