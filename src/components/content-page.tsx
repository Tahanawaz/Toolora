/** Simple long-form page. `eyebrow` is kept for compatibility but no longer rendered. */
export function ContentPage({ title, intro, children }: { eyebrow?: string; title: string; intro: string; children: React.ReactNode }) {
  return <div className="relative isolate"><div className="aurora" aria-hidden="true" /><div className="container py-14 sm:py-20"><div className="mx-auto max-w-2xl"><h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1><p className="mt-4 text-lg leading-8 text-muted-foreground">{intro}</p><div className="panel mt-10 space-y-8 rounded-3xl p-6 sm:p-10 text-base leading-7 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-muted-foreground">{children}</div></div></div></div>;
}
