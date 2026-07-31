import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Budget Monitoring and Allocation System",
  description: "University of Abra",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[#F7F8FC] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}