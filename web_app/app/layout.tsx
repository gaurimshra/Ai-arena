import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { HAS_CLERK } from "@/lib/auth-config";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurora | AI Fitness Coach",
  description: "Premium AI fitness interface with motion, coaching, progress tracking, and women-centric health support.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="app-shell">
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute left-[8%] top-20 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" />
            <div className="absolute right-[12%] top-16 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          </div>
          {children}
        </div>
      </body>
    </html>
  );

  if (!HAS_CLERK) {
    return content;
  }

  return (
    <ClerkProvider>{content}</ClerkProvider>
  );
}
