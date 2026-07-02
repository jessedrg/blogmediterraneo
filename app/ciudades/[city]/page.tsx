import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MapPin, ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CtaButton } from "@/components/cta-button"
import { TrustBar, HowItWorks, CtaBanner } from "@/components/sections"
import { treatments } from "@/lib/treatments"
import { uniqueCities, getCity, slugify } from "@/lib/cities"
import { site } from "@/lib/site"
import { cityMeta } from "@/lib/content"

export const dynamicParams = false

export function generateStaticParams() {
  return uniqueCities.map((c) => ({ city: slugify(c.name) }))
}

type Props = { params: Promise<{ city: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params
  const c = getCity(city)
  if (!c) return {}
  const m = cityMeta(c)
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: { canonical: `/ciudades/${slugify(c.name)}` },
    openGraph: {
      title: m.title,
      description: m.description,
      url: `https://${site.domain}/ciudades/${slugify(c.name)}`,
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

export default async function CityPage({ params }: Props) {
  const { city } = await params
  const c = getCity(city)
  if (!c) notFound()

  const nearbyCities = uniqueCities
    .filter((x) => x.province === c.province && x.name !== c.name)
    .slice(0, 12)

  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-16">
          <nav className="text-sm text-muted-foreground" aria-label="Migas de pan">
            <Link href="/" className="hover:text-foreground">
              Inicio
            </Link>{" "}
            /{" "}
            <Link href="/ciudades" className="hover:text-foreground">
              Ciudades
            </Link>{" "}
            / <span className="text-foreground">{c.name}</span>
          </nav>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            <MapPin className="size-3.5" /> {c.name}, {c.province}
          </span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Tratamientos de pérdida de peso en {c.name}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            En {c.name} puedes acceder a tratamientos GLP-1 con endocrinos colegiados a través de
            DoctorLife. Elige el tratamiento sobre el que quieres informarte. Primera consulta por{" "}
            {site.consultationPrice}, sin listas de espera.
          </p>
          <div className="mt-7">
            <CtaButton size="lg">Reserva tu consulta por {site.consultationPrice}</CtaButton>
          </div>
        </section>

        <TrustBar />

        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground">
            Tratamientos disponibles en {c.name}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {treatments.map((t) => (
              <Link
                key={t.slug}
                href={`/${t.slug}/${slugify(c.name)}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-foreground">
                    {t.name} en {c.name}
                  </h3>
                  <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <p className="mt-1 text-sm font-medium text-primary">{t.activeIngredient}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <HowItWorks />

        {nearbyCities.length > 0 && (
          <section className="border-t border-border bg-card">
            <div className="mx-auto max-w-6xl px-4 py-16">
              <h2 className="text-xl font-semibold text-foreground">
                Otras ciudades de {c.province}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {nearbyCities.map((n) => (
                  <Link
                    key={n.name}
                    href={`/ciudades/${slugify(n.name)}`}
                    className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <MapPin className="size-4 shrink-0 text-muted-foreground" />
                    {n.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBanner title={`Empieza tu tratamiento en ${c.name}`} />
      </main>
      <SiteFooter />
    </>
  )
}
