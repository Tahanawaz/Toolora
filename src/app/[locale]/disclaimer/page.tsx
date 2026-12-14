import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { ContentPage } from "@/components/content-page";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/i18n/seo";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations("disclaimer"); return pageMetadata({ locale: await getLocale() as Locale, path: "/disclaimer", title: t("title"), description: t("description") }); }
export default function DisclaimerPage() { const t = useTranslations("disclaimer"); return <ContentPage title={t("heading")} intro={t("intro")}>{[1, 2, 3, 4].slice(0, 3).map((n) => <section key={n}><h2>{t(`h${n}`)}</h2><p>{t(`p${n}`)}</p></section>)}</ContentPage>; }
