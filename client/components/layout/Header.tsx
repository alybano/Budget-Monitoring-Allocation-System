"use client";

import TopNavbar from "./TopNavbar";

interface HeaderProps {
  title: string;
  description?: string;
  collapsed: boolean;
  onToggle: () => void;
}

export default function Header({
  collapsed,
  onToggle,
}: HeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-30 bg-white">
      <TopNavbar
        pageTitle="Dashboard"
        welcomeMessage="Welcome back, Administrator! 👋"
        collapsed={collapsed}
        onToggle={onToggle}
      />
    </header>
  );
}