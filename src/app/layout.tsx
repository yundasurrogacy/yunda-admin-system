
import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast-provider";
import { SimpleToastProvider } from "@/components/ui/simple-toast";
import { GlobalAuthCheck } from "@/components/global-auth-check";
import { SidebarProvider } from "@/context/sidebar-context";
import { AppTypeProvider } from "@/context/app-type-context";
import LayoutWithGlobalSidebarHeader from "@/components/LayoutWithGlobalSidebarHeader";
// import { usePathname } from "next/navigation";

export const metadata: Metadata = {
  title: "孕达后台",
  description: "申请表审核与博客管理",
};



export default function RootLayout({ children }: { children: React.ReactNode }) {
  // 全局 sidebar/header 持久化渲染，sidebar config 根据 appType 自动切换
  return (
    <html lang="en">
      <body
        className="antialiased"
        style={{ background: 'rgba(250,241,224,0.25)' }}
      >
        <ToastProvider>
          <SimpleToastProvider>
            <AppTypeProvider>
              <SidebarProvider>
                <LayoutWithGlobalSidebarHeader>{children}</LayoutWithGlobalSidebarHeader>
              </SidebarProvider>
            </AppTypeProvider>
          </SimpleToastProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

