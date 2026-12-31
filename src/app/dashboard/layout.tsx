import { AppSidebar } from "@/components/layout/app-sidebar";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

// 주의: 로그인 보호가 없습니다. 실제 데이터를 넣기 전에 인증을 추가하세요.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      {/* min-w-0: 넓은 표가 화면 밖으로 밀려나지 않게 합니다 */}
      <SidebarInset className="min-w-0">
        <DashboardHeader />
        <div className="flex-1 space-y-6 p-4 sm:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
