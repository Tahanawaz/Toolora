import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { ScrollProgress, CardSpotlight } from "@/components/effects";
import { LanguageBanner } from "@/components/i18n/language-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/theme-provider";
import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/routing";
import "@fontsource-variable/noto-sans-devanagari";
import "../globals.css";

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return { metadataBase: new URL(siteConfig.url), title: { default: t("siteTitle"), template: `%s | ${siteConfig.name}` }, description: t("siteDescription"), icons: { icon: "/favicon.svg" } };
}

// Only the text that interactive components need is sent to the browser.
const clientNamespaces = ["categories", "tools", "nav", "search", "footer", "ui", "text", "developer", "pdf", "image", "passport", "signature", "ocr", "word"] as const;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale(); const messages = await getMessages();
  const clientMessages = Object.fromEntries(clientNamespaces.map((name) => [name, messages[name]]));
  return <html lang={locale} suppressHydrationWarning><body><NextIntlClientProvider messages={clientMessages}><ThemeProvider><ScrollProgress /><CardSpotlight /><Header /><main className="min-h-[70vh]">{children}</main><Footer /><LanguageBanner /></ThemeProvider></NextIntlClientProvider></body></html>;
}
