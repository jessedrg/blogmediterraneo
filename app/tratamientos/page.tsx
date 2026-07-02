import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CtaBanner } from "@/components/sections"
import { treatments } from "@/lib/treatments"

export const metadata: Metadata = {
  title: "Tratamientos GLP-1: Ozempic, Wegovy y Mounjaro",
  description:
    "Descubre nuestros tratamientos médicos de pérdida de peso: Ozempic, Wegovy, Mounjaro y consulta de endocrinología. Prescritos por endocrinos. Primera consulta $499 MXN.",
  alternates: { canonical: "/tratamientos" },
}

export default function TreatmentsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-8 md:pt-20">
          <nav className="text-sm text-muted-foreground" aria-label="Migas de pan">
            <Link href="/" className="hover:text-foreground">
              Inicio
            </Link>{" "}
            / <span className="text-foreground">Tratamientos</span>
          </nav>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Tratamientos de pérdida de peso
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Conoce en detalle cada uno de nuestros tratamientos GLP-1 y la consulta de
            endocrinología. Todos se prescriben y supervisan por especialistas colegiados.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="grid gap-6 sm:grid-cols-2">
            {treatments.map((t) => (
              <Link
                key={t.slug}
                href={`/${t.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/40"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {t.activeIngredient}
                </span>
                <h2 className="mt-2 flex items-center justify-between gap-2 text-2xl font-semibold text-foreground">
                  {t.name}
                  <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.summary}</p>
                <ul className="mt-4 space-y-1.5">
                  {t.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-foreground">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      {h}
                    </li>
                  ))}
                </ul>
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
