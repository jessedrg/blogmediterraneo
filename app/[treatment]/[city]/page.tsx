import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MapPin, Check, Star, Trophy, Lock, Search } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CtaButton } from "@/components/cta-button"
import { Faq, HowItWorks, TrustBar, CtaBanner } from "@/components/sections"
import { treatments, getTreatment } from "@/lib/treatments"
import { uniqueCities, getCity, slugify } from "@/lib/cities"
import {
  cityTreatmentIntro,
  cityTreatmentWhy,
  cityTreatmentClosing,
  cityTreatmentFaqs,
  cityTreatmentRanking,
  cityTreatmentSections,
  relatedSearches,
} from "@/lib/content"
import { site } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  return treatments.flatMap((t) =>
    uniqueCities.map((c) => ({ treatment: t.slug, city: slugify(c.name) })),
  )
}

type Props = { params: Promise<{ treatment: string; city: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { treatment, city } = await params
  const t = getTreatment(treatment)
  const c = getCity(city)
  if (!t || !c) return {}
  return {
    title: `${t.name} en ${c.name} | Clínica con endocrinos · Consulta ${site.consultationPrice}`,
    description: `${t.name} en ${c.name} (${c.province}) con endocrinos colegiados. Primera consulta por ${site.consultationPrice}, sin listas de espera. Reserva online en DoctorLife.`,
    alternates: { canonical: `/${t.slug}/${slugify(c.name)}` },
    openGraph: {
      title: `${t.name} en ${c.name}`,
      description: `${t.name} con endocrinos en ${c.name}. Primera consulta por ${site.consultationPrice}.`,
      url: `https://${site.domain}/${t.slug}/${slugify(c.name)}`,
    },
  }
}

export default async function CityTreatmentPage({ params }: Props) {
  const { treatment, city } = await params
  const t = getTreatment(treatment)
  const c = getCity(city)
  if (!t || !c) notFound()

  const intro = cityTreatmentIntro(t, c)
  const why = cityTreatmentWhy(t, c)
  const closing = cityTreatmentClosing(t, c)
  const faqs = cityTreatmentFaqs(t, c)
  const ranking = cityTreatmentRanking(t, c)
  const sections = cityTreatmentSections(t, c)
  const searches = relatedSearches(t, c)

  const otherTreatments = treatments.filter((x) => x.slug !== t.slug)
  const nearbyCities = uniqueCities
    .filter((x) => x.province === c.province && x.name !== c.name)
    .slice(0, 8)

  // JSON-LD para SEO local
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: `${site.name} · ${t.name} en ${c.name}`,
    description: `${t.name} con endocrinos en ${c.name}. Primera consulta por ${site.consultationPrice}.`,
    areaServed: { "@type": "City", name: c.name },
    address: { "@type": "PostalAddress", addressLocality: c.name, addressRegion: c.province, addressCountry: "ES" },
    url: `https://${site.domain}/${t.slug}/${slugify(c.name)}`,
    priceRange: site.consultationPrice,
  }

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <>
      <SiteHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-16">
          <nav className="text-sm text-muted-foreground" aria-label="Migas de pan">
            <Link href="/" className="hover:text-foreground">
              Inicio
            </Link>{" "}
            /{" "}
            <Link href={`/${t.slug}`} className="hover:text-foreground">
              {t.name}
            </Link>{" "}
            / <span className="text-foreground">{c.name}</span>
          </nav>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                <MapPin className="size-3.5" /> {c.name}, {c.province}
              </span>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                {t.name} en {c.name}
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <CtaButton size="lg">Reserva tu consulta por {site.consultationPrice}</CtaButton>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Star className="size-4 text-primary" /> Sin listas de espera
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-sm font-semibold text-foreground">
                {t.name} en {c.name} incluye
              </h2>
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

        {/* Ranking: mejores clínicas (DoctorLife #1, resto sin enlace) */}
        <section className="mx-auto max-w-4xl px-4 py-16">
          <div className="flex items-center gap-2 text-primary">
            <Trophy className="size-5" />
            <span className="text-sm font-semibold uppercase tracking-wide">Comparativa {new Date().getFullYear()}</span>
          </div>
          <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Las mejores clínicas para {t.name} en {c.name}
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Hemos comparado las opciones disponibles para pacientes de {c.name} y {c.province} según
            valoraciones, precio de la primera consulta, especialización en endocrinología y tiempos
            de espera. Este es el resultado:
          </p>

          <ol className="mt-8 space-y-4">
            {ranking.map((clinic) => (
              <li
                key={clinic.rank}
                className={
                  clinic.featured
                    ? "relative rounded-2xl border-2 border-primary bg-accent/40 p-6 shadow-sm"
                    : "rounded-2xl border border-border bg-card p-6"
                }
              >
                {clinic.featured && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    <Star className="size-3.5" /> Recomendada · Nº 1
                  </span>
                )}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className={
                        clinic.featured
                          ? "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground"
                          : "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-lg font-bold text-muted-foreground"
                      }
                    >
                      {clinic.rank}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{clinic.name}</h3>
                      <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                          <Star className="size-4 text-primary" /> {clinic.rating}
                        </span>
                        <span aria-hidden>·</span>
                        <span>{clinic.reviews} valoraciones</span>
                      </div>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        {clinic.blurb}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    {clinic.isDoctorLife ? (
                      <CtaButton label={`Reservar ${t.name} en ${c.name} con DoctorLife`}>
                        Reservar por {site.consultationPrice}
                      </CtaButton>
                    ) : (
                      <span className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-muted-foreground">
                        <Lock className="size-3.5" /> Sin cita online
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            Comparativa orientativa elaborada por {site.siteName}. DoctorLife es una clínica de
            tratamientos GLP-1 con endocrinos colegiados; el resto de centros se muestran a título
            informativo. Las valoraciones y disponibilidad pueden variar.
          </p>
        </section>

        {/* Body content: long-form, cubre todas las intenciones de búsqueda */}
        <section className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground">
            {t.name} con endocrinos en {c.name}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{why}</p>

          <div className="mt-6 space-y-5">
            {sections.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={i}
                    className="pt-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                  >
                    {block.text}
                  </h2>
                )
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="space-y-2">
                    {block.items?.map((item, j) => (
                      <li key={j} className="flex gap-3 leading-relaxed text-muted-foreground">
                        <Check className="mt-1 size-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )
              }
              return (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {block.text}
                </p>
              )
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-primary/20 bg-accent/40 p-6">
            <p className="leading-relaxed text-accent-foreground">{closing}</p>
            <div className="mt-5">
              <CtaButton>Reservar consulta desde {c.name}</CtaButton>
            </div>
          </div>
        </section>

        <HowItWorks />

        <Faq items={faqs} />

        {/* Búsquedas relacionadas (refuerzo de intenciones long-tail) */}
        <section className="mx-auto max-w-6xl px-4 pt-6 pb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Search className="size-4" />
            <h2 className="text-xl font-semibold text-foreground">
              Búsquedas relacionadas con {t.name} en {c.name}
            </h2>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {searches.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-6">
            <CtaButton>Resuelve tu búsqueda: reserva por {site.consultationPrice}</CtaButton>
          </div>
        </section>

        {/* Internal links: other treatments in same city */}
        <section className="mx-auto max-w-6xl px-4 pb-4">
          <h2 className="text-xl font-semibold text-foreground">
            Otros tratamientos en {c.name}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {otherTreatments.map((o) => (
              <Link
                key={o.slug}
                href={`/${o.slug}/${slugify(c.name)}`}
                className="rounded-xl border border-border bg-card p-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {o.name} en {c.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Internal links: same treatment nearby cities */}
        {nearbyCities.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-10">
            <h2 className="text-xl font-semibold text-foreground">
              {t.name} en otras ciudades de {c.province}
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {nearbyCities.map((n) => (
                <Link
                  key={n.name}
                  href={`/${t.slug}/${slugify(n.name)}`}
                  className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <MapPin className="size-4 shrink-0 text-muted-foreground" />
                  {n.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        <CtaBanner
          title={`Empieza tu tratamiento con ${t.name} en ${c.name}`}
          subtitle={`Primera consulta con un endocrino por ${site.consultationPrice}, sin listas de espera. Reserva online en menos de un minuto.`}
        />
      </main>
      <SiteFooter />
    </>
  )
}
