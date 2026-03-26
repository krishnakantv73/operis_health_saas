import React, { useState } from "react";
import SideNav from "./SideNav.tsx";
import TopNav from "./TopNav.tsx";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideNav collapsed={collapsed} />

      <div className="flex flex-col flex-1">
        <TopNav toggleSidebar={() => setCollapsed(!collapsed)} />

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;