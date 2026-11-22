import type { Metadata } from "next";
import { PointerSpotlight, ScrollProgress } from "@/components/effects";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteConfig.url), title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` }, description: siteConfig.description, icons: { icon: "/favicon.svg" }, openGraph: { type: "website", siteName: siteConfig.name, title: `${siteConfig.name} — ${siteConfig.tagline}`, description: siteConfig.description }, twitter: { card: "summary", title: `${siteConfig.name} — ${siteConfig.tagline}`, description: siteConfig.description } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body><ThemeProvider><ScrollProgress /><PointerSpotlight /><Header /><main className="min-h-[70vh]">{children}</main><Footer /></ThemeProvider></body></html>; }
