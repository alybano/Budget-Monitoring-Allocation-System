import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
}

export default function PageContainer({
  children,
}: PageContainerProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-gray-100 p-6">
      {children}
    </main>
  );
}