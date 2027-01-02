import { Skeleton } from "@/components/ui/skeleton";

// 견적서를 불러오는 동안 보여주는 자리 표시 화면입니다.
export function QuoteSkeleton() {
  return (
    <div role="status" className="space-y-8">
      <span className="sr-only">불러오는 중입니다.</span>
      <div className="space-y-3" aria-hidden="true">
        <Skeleton className="h-8 w-28" />
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-5 w-56" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2" aria-hidden="true">
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
      </div>
      <Skeleton className="h-32" aria-hidden="true" />
      <Skeleton className="ml-auto h-24 w-full sm:w-72" aria-hidden="true" />
    </div>
  );
}
