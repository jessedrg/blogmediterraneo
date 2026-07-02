import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CtaBanner } from "@/components/sections"
import { posts } from "@/lib/blog"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: `${site.siteName} | Blog sobre tratamientos GLP-1 y pérdida de peso`,
  description:
    "Artículos y comparativas sobre tratamientos GLP-1, Ozempic, Wegovy, Mounjaro y pérdida de peso con supervisión de endocrinos. Información clara y fiable.",
  alternates: { canonical: "/blog" },
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function BlogPage() {
  const [featured, ...rest] = posts

  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-8 md:pt-20">
          <nav className="text-sm text-muted-foreground" aria-label="Migas de pan">
            <Link href="/" className="hover:text-foreground">
              Inicio
            </Link>{" "}
            / <span className="text-foreground">Blog</span>
          </nav>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {site.siteName}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            El blog de {site.domain}: información, guías y comparativas sobre tratamientos GLP-1,
            endocrinología y control del peso, revisadas con criterio médico.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-8">
          <Link
            href={`/blog/${featured.slug}`}
            className="group flex flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/40 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                {featured.category}
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold leading-tight text-foreground group-hover:text-primary">
                {featured.title}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {featured.excerpt}
              </p>
            </div>
            <span className="shrink-0 text-sm text-muted-foreground">
              {formatDate(featured.date)} · {featured.readingTime}
            </span>
          </Link>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {p.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {p.excerpt}
                </p>
                <span className="mt-4 text-xs text-muted-foreground">
                  {formatDate(p.date)} · {p.readingTime}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  )
}
