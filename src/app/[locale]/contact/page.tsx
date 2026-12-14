import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { ContentPage } from "@/components/content-page";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/i18n/seo";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations("contact"); return pageMetadata({ locale: await getLocale() as Locale, path: "/contact", title: t("title"), description: t("description") }); }
export default function ContactPage() { const t = useTranslations("contact"); const email = process.env.CONTACT_EMAIL; return <ContentPage title={t("heading")} intro={t("intro")}><section><h2>{t("emailTitle")}</h2>{email ? <p><a className="font-semibold text-primary hover:underline" href={`mailto:${email}`}>{email}</a></p> : <p>{t.rich("noEmail", { code: (chunks) => <code className="rounded bg-muted px-1.5 py-1 font-mono text-sm text-foreground">{chunks}</code> })}</p>}</section><section><h2>{t("reportTitle")}</h2><p>{t("reportText")}</p></section></ContentPage>; }
