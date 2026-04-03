// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// app/layout.tsx — Root layout
// Wraps the entire app with fonts, providers, and metadata.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: {
    default: "CoreUI — Build smarter dashboards",
    template: "%s | CoreUI",
  },
  description:
    "CoreUI is a dashboard builder, UI kit, and code export system. Build smarter dashboards and ship faster.",
  keywords: ["dashboard", "UI kit", "components", "Next.js", "React"],
  authors: [{ name: "CoreUI" }],
  creator: "CoreUI",
  metadataBase: new URL("https://coreui.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://coreui.dev",
    title: "CoreUI — Build smarter dashboards",
    description: "Build smarter dashboards. Ship faster.",
    siteName: "CoreUI",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563EB",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Font preconnect — speeds up Google Fonts loading.
          Fonts are imported in styles/globals.css.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-canvas text-ink-primary font-sans">
        {/*
          PROVIDERS — wrap additional context providers here.
          ADD NEW PROVIDERS HERE (e.g. ThemeProvider, AuthProvider)
        */}
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
