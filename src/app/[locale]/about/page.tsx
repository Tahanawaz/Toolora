import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { ContentPage } from "@/components/content-page";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/i18n/seo";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations("about"); return pageMetadata({ locale: await getLocale() as Locale, path: "/about", title: t("title"), description: t("description") }); }
export default function AboutPage() { const t = useTranslations("about"); return <ContentPage title={t("heading")} intro={t("intro")}><section><h2>{t("startTitle")}</h2><p>{t("startText")}</p></section><section><h2>{t("careTitle")}</h2><ul>{[1, 2, 3, 4].map((n) => <li key={n}>{t(`care${n}`)}</li>)}</ul></section></ContentPage>; }
