import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FixMate | On-Demand Device & Appliance Repair Marketplace",
  description: "FixMate connects customers with certified repair technicians for fast, reliable, transparent device and home appliance repairs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
