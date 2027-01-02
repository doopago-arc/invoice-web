import { Skeleton } from "@/components/ui/skeleton";

// 견적서를 불러오는 동안 보여주는 자리 표시 화면입니다.
export function QuoteSkeleton() {
  return (
    <div role="status" className="mx-auto max-w-3xl">
      <span className="sr-only">불러오는 중입니다.</span>
      <div className="space-y-4" aria-hidden="true">
        {/* 실제 구역과 높이를 비슷하게 맞춰, 불러온 뒤 화면이 크게 밀리지 않게 합니다 */}
        <Skeleton className="h-56 rounded-xl sm:h-24" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-24 rounded-xl sm:h-48" />
        </div>
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-20 rounded-xl" />
      </div>
    </div>
  );
}
