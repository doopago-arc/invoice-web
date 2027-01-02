import { FileLockIcon } from "lucide-react";

import { NoticeCard } from "@/components/common/notice-card";

// 없는 견적서와 미발행 견적서는 존재 여부가 드러나지 않도록 같은 문구를 씁니다.
export default function NotFound() {
  return (
    <NoticeCard
      icon={FileLockIcon}
      title="견적서를 확인할 수 없습니다."
      description="링크를 보낸 분에게 문의해 주세요."
    />
  );
}
