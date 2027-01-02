import { Skeleton } from "@/components/ui/skeleton";

// 견적서를 불러오는 동안 보여주는 자리 표시 화면입니다.
export function QuoteSkeleton() {
  return (
    <div role="status" className="mx-auto max-w-3xl">
      <span className="sr-only">불러오는 중입니다.</span>
      <div className="space-y-4" aria-hidden="true">
        <Skeleton className="h-32 rounded-xl" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-56 rounded-xl" />
          <Skeleton className="h-56 rounded-xl" />
        </div>
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-20 rounded-xl" />
      </div>
    </div>
  );
}
