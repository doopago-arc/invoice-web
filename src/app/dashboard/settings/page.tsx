import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { ThemeSettings } from "@/components/sections/dashboard/theme-settings";

export const metadata: Metadata = { title: "설정" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="설정" description="화면 표시 방식을 바꿉니다." />
      <ThemeSettings />
    </>
  );
}
