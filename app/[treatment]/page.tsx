import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MapPin, Check, Stethoscope, Syringe, Users } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CtaButton } from "@/components/cta-button"
import { Faq, HowItWorks, TrustBar } from "@/components/sections"
import { treatments, treatmentSlugs, getTreatment } from "@/lib/treatments"
import { uniqueCities, slugify } from "@/lib/cities"
import { site } from "@/lib/site"
import { treatmentMeta } from "@/lib/content"

export const dynamicParams = false

export function generateStaticParams() {
  return treatmentSlugs.map((treatment) => ({ treatment }))
}

type Props = { params: Promise<{ treatment: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { treatment } = await params
  const t = getTreatment(treatment)
  if (!t) return {}
  const m = treatmentMeta(t)
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: { canonical: `/${t.slug}` },
    openGraph: {
      title: m.title,
      description: m.description,
      url: `https://${site.domain}/${t.slug}`,
      type: "website",
      siteName: site.siteName,
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
    },
  }
}

export default async function TreatmentPage({ params }: Props) {
  const { treatment } = await params
  const t = getTreatment(treatment)
  if (!t) notFound()

  const others = treatments.filter((x) => x.slug !== t.slug)
  const featuredCities = uniqueCities.slice(0, 24)

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-16">
          <nav className="text-sm text-muted-foreground" aria-label="Migas de pan">
            <Link href="/" className="hover:text-foreground">
              Inicio
            </Link>{" "}
            /{" "}
            <Link href="/tratamientos" className="hover:text-foreground">
              Tratamientos
            </Link>{" "}
            / <span className="text-foreground">{t.name}</span>
          </nav>
          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t.activeIngredient}
              </span>
              <h1 className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {t.name} con endocrinos
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {t.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                {t.summary}
              </p>
              <div className="mt-7">
                <CtaButton size="lg">Reserva tu consulta por {site.consultationPrice}</CtaButton>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-sm font-semibold text-foreground">Puntos clave</h2>
              <ul className="mt-4 space-y-3">
                {t.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* Info blocks */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Users className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Para quién es</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.indicatedFor}</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Syringe className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Cómo se administra</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.administration}</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Stethoscope className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Supervisión médica</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t.name} se prescribe y se supervisa por endocrinos colegiados dentro de un plan
                personalizado con seguimiento continuo.
              </p>
            </div>
          </div>
        </section>

        <HowItWorks />

        {/* Cities funnel */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground">
              {t.name} cerca de ti
            </h2>
            <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
              Selecciona tu ciudad para ver la información de {t.name} con endocrinos en tu zona.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {featuredCities.map((c) => (
                <Link
                  key={c.name}
                  href={`/${t.slug}/${slugify(c.name)}`}
                  className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <MapPin className="size-4 shrink-0 text-muted-foreground" />
                  {c.name}
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/ciudades" className="text-sm font-semibold text-primary hover:underline">
                Ver todas las ciudades
              </Link>
            </div>
          </div>
        </section>

        <Faq items={t.faqs} />

        {/* Other treatments */}
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <h2 className="text-xl font-semibold text-foreground">Otros tratamientos</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/${o.slug}`}
                className="rounded-xl border border-border bg-card p-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
