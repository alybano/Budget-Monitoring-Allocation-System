"use client";

import { ReactNode, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface AppShellProps {
  children: ReactNode;
  title: string;
  description?: string;
}

export default function AppShell({
  children,
  title,
  description,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F7FC]">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />

      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "lg:ml-20" : "lg:ml-[270px]"
        }`}
      >
        <Header
          title={title}
          description={description}
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />

        <main className="pt-[96px] px-8 pb-8">
          <div className="mx-auto w-full max-w-[1700px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}