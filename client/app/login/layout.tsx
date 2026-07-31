import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Budget Monitoring and Allocation System",
    template: "%s | Budget Monitoring and Allocation System",
  },
  description:
    "Web-Based Budget Monitoring and Allocation System for the University of Abra.",
  applicationName: "Budget Monitoring and Allocation System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#f8fbff] to-[#ffffff] text-slate-900 antialiased">
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
          {/* Background Decorations */}
          <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute -right-44 bottom-0 h-[30rem] w-[30rem] rounded-full bg-sky-400/10 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/5 blur-3xl" />

          {/* Grid Overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />

          <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}