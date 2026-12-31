import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { ActivityTable } from "@/components/sections/dashboard/activity-table";
import { StatCards } from "@/components/sections/dashboard/stat-cards";

export const metadata: Metadata = { title: "대시보드" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="개요" description="아래 숫자와 목록은 예시 데이터입니다." />
      <StatCards />
      <ActivityTable />
    </>
  );
}
