import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { ThemeProvider } from "@/hooks/useTheme";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { Navbar } from "@/components/ui/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import { AIAssistantWidget } from "@/components/ui/AIAssistantWidget";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || profile.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.role.replace(/\.$/, "")}`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.tagline} ${profile.bio}`,
  keywords: [
    profile.name,
    "AI Engineer",
    "Full-Stack Developer",
    "RAG Pipelines",
    "Workflow Automation",
    "Next.js 15",
    "TypeScript",
    "LangGraph",
    "Three.js",
    "React Three Fiber",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    siteName: `${profile.name} Portfolio`,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#262626" },
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body
        style={{
          fontFamily: "var(--font-space-grotesk), sans-serif",
        }}
        className="min-h-screen antialiased selection:bg-[var(--text-primary)] selection:text-[var(--bg-primary)]"
      >
        <ThemeProvider>
          <SmoothScrollProvider>
            {/* Subtle monochrome film-grain overlay */}
            <div className="film-grain-overlay" aria-hidden="true" />

            {/* Intro Glitch / Scanline Preloader */}
            <Preloader />

            {/* Custom Monochrome Cursor (hidden on touch devices) */}
            <CustomCursor />

            {/* Fixed Top-Center Blurred Glass Pill Navbar */}
            <Navbar />

            {/* Main Page Sections */}
            {children}

            {/* Floating Bottom-Right AI Assistant Widget */}
            <AIAssistantWidget />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
