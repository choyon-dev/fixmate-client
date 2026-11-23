import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import { ThemedToaster } from "@/components/ui/ThemedToaster";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const balooDa = Baloo_Da_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const themeInitScript = `(function(){try{var t=localStorage.getItem("fixmate_theme");var d=t==="dark";document.documentElement.classList.toggle("dark",d)}catch(e){}})();if(typeof window!=="undefined"&&window.fetch){fetch("/api/health",{priority:"low"}).catch(function(){})}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "FixMate | Device and appliance repair in Dhaka",
  description:
    "Book a repair technician for your phone, laptop, AC, fridge, TV or washing machine. See who they are and the price first, and pay after the repair is done.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0C1813" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${balooDa.variable} ${hindSiliguri.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} suppressHydrationWarning />
      </head>
      <body suppressHydrationWarning className="min-h-dvh flex flex-col">
        <ThemeProvider>
          <AuthProvider>
            {children}
            <ThemedToaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
