"use client";

import { CommonSidebar } from "@/components/common-sidebar";
import { CommonHeader } from "@/components/common-header";
import { GlobalAuthCheck } from "@/components/global-auth-check";
import { useSidebar } from "@/context/sidebar-context";
import { getAdminSidebarConfig } from "@/config/sidebar-config";

export default function LayoutWithGlobalSidebarHeader({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  return (
    <>
      <div style={{ position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 100, width: "16rem", pointerEvents: sidebarOpen ? "auto" : "none" }}>
        <CommonSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          groups={getAdminSidebarConfig()}
          type="admin"
        />
      </div>
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, width: "100%" }}>
        <CommonHeader showMenuButton={true} type="admin" />
      </div>
      <GlobalAuthCheck>
        <div style={{ paddingTop: "80px" }}>
          {children}
        </div>
      </GlobalAuthCheck>
    </>
  );
}
