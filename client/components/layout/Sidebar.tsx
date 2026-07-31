"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderOpen,
  Database,
  FileSpreadsheet,
  BarChart3,
  Users,
  Settings,
  LogOut,
  Wallet,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menu = [
  {
    title: "",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "BUDGET MANAGEMENT",
    items: [
      {
        name: "Budget Allocation",
        href: "/budget-allocation",
        icon: FolderOpen,
      },
      {
        name: "Fund Sources",
        href: "/fund-sources",
        icon: Wallet,
      },
    ],
  },
  {
    title: "REGISTRIES",
    items: [
      {
        name: "RAOD Registry",
        href: "/raod",
        icon: Database,
      },
      {
        name: "RBUD Registry",
        href: "/rbud",
        icon: FileSpreadsheet,
      },
    ],
  },
  {
    title: "REPORTS",
    items: [
      {
        name: "Reports",
        href: "/reports",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "ADMINISTRATION",
    items: [
      {
        name: "User Management",
        href: "/users",
        icon: Users,
      },
      {
        name: "Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
];

export default function Sidebar({
  collapsed,
  onToggle,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen flex-col bg-[#0B2D89] text-white shadow-xl transition-all duration-300 ${
        collapsed ? "w-20" : "w-[260px]"
      }`}
    >
      {/* Logo */}
      <div className="flex flex-col items-center border-b border-blue-800 px-4 py-6">
        <Image
          src="/logo.jpeg"
          alt="University of Abra"
          width={collapsed ? 50 : 90}
          height={collapsed ? 50 : 90}
          className="rounded-full bg-white object-contain transition-all duration-300"
        />

        {!collapsed && (
          <>
            <h1 className="mt-4 text-center text-[15px] font-bold uppercase leading-5">
              University of Abra
            </h1>

            <p className="mt-2 text-center text-sm leading-5 text-blue-100">
              Budget Monitoring &
              <br />
              Allocation System
            </p>
          </>
        )}
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
        {menu.map((section) => (
          <div key={section.title} className="mb-7">
            {!collapsed && section.title && (
              <p className="mb-3 px-3 text-[11px] tracking-widest text-blue-200">
                {section.title}
              </p>
            )}

            {section.items.map((item) => {
              const Icon = item.icon;

              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={collapsed ? item.name : ""}
                  className={`relative mb-2 flex items-center rounded-xl px-4 py-3 transition-all duration-300 ${
                    collapsed ? "justify-center" : "gap-3"
                  } ${
                    active
                      ? "bg-[#1F5EFF] shadow-lg"
                      : "hover:bg-[#1747C8] hover:translate-x-1"
                  }`}
                >
                  {active && (
                    <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-white" />
                  )}

                  <Icon size={20} className="shrink-0" />

                  {!collapsed && (
                    <span className="text-[15px]">
                      {item.name}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-blue-800 p-4">
        <button
          className={`flex w-full items-center rounded-xl px-4 py-3 transition-all duration-300 hover:bg-[#1747C8] ${
            collapsed ? "justify-center" : "gap-3"
          }`}
        >
          <LogOut size={20} />

          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}