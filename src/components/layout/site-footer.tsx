import { Container } from "@/components/common/container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t py-6 text-sm text-muted-foreground">
      <Container>{siteConfig.name} · {siteConfig.description}</Container>
    </footer>
  );
}
