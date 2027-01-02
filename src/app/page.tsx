import { FileTextIcon } from "lucide-react";

import { NoticeCard } from "@/components/common/notice-card";
import { siteConfig } from "@/config/site";

// 견적서는 고유 링크로만 열기 때문에 첫 화면에는 안내만 둡니다.
export default function HomePage() {
  return (
    <NoticeCard
      icon={FileTextIcon}
      title={siteConfig.name}
      description="견적서는 전달받은 고유 링크로 확인해 주세요."
    />
  );
}
