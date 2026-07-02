import Image from "next/image"
import Link from "next/link"
import { MapPin, ArrowRight, Star } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CtaButton } from "@/components/cta-button"
import { TrustBar, HowItWorks, Faq, CtaBanner } from "@/components/sections"
import { treatments } from "@/lib/treatments"
import { uniqueCities, slugify } from "@/lib/cities"
import { posts } from "@/lib/blog"
import { site } from "@/lib/site"

const generalFaqs = [
  {
    q: "¿Cuánto cuesta la primera consulta?",
    a: `La primera consulta con un endocrino cuesta ${site.consultationPrice} y no hay listas de espera.`,
  },
  {
    q: "¿Qué tratamientos ofrecéis?",
    a: "Ofrecemos tratamientos GLP-1 como Ozempic, Wegovy y Mounjaro, además de la consulta de endocrinología para el control del peso, siempre bajo supervisión médica.",
  },
  {
    q: "¿Necesito receta para Ozempic, Wegovy o Mounjaro?",
    a: "Sí. Todos estos medicamentos requieren prescripción médica. En la primera consulta un endocrino valora si son adecuados para tu caso.",
  },
  {
    q: "¿Dónde tenéis clínicas?",
    a: "Atendemos en toda la costa mediterránea, con especial cobertura en Cataluña, Comunidad Valenciana, Región de Murcia, Andalucía oriental e Islas Baleares.",
  },
]

export default function HomePage() {
  const featuredCities = uniqueCities.slice(0, 18)

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-accent/40"
          />
          <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 md:pt-20">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-3 py-1 text-xs font-semibold text-primary shadow-sm">
                  <Star className="size-3.5 fill-primary" /> Primera consulta {site.consultationPrice} · sin listas de espera
                </span>
                <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Tratamientos de pérdida de peso con endocrinos
                </h1>
                <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                  Ozempic, Wegovy y Mounjaro prescritos y supervisados por especialistas.
                  Reserva tu primera consulta por {site.consultationPrice} y empieza tu plan
                  personalizado, sin esperas.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <CtaButton size="lg">Reserva tu consulta por {site.consultationPrice}</CtaButton>
                  <Link
                    href="/tratamientos"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    Ver tratamientos <ArrowRight className="size-4" />
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="flex text-primary">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-4 fill-primary" />
                      ))}
                    </span>
                    <strong className="font-semibold text-foreground">4,9/5</strong> valoración media
                  </span>
                  <span className="hidden h-4 w-px bg-border sm:block" />
                  <span>+2.000 pacientes atendidos</span>
                </div>
              </div>
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-border shadow-lg">
                  <Image
                    src="/images/hero-clinica.png"
                    alt="Paciente sonriente tras su tratamiento de pérdida de peso"
                    width={720}
                    height={900}
                    className="aspect-[4/5] h-full w-full object-cover object-top"
                    priority
                  />
                </div>
                <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-border bg-card p-4 shadow-lg sm:block">
                  <p className="text-xs font-medium text-muted-foreground">Primera consulta</p>
                  <p className="mt-0.5 text-2xl font-bold text-foreground">{site.consultationPrice}</p>
                  <p className="text-xs text-primary">Sin listas de espera</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* Treatments */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground">
              Nuestros tratamientos GLP-1
            </h2>
            <p className="mt-3 text-pretty text-muted-foreground">
              Elige el tratamiento sobre el que quieres informarte. La decisión final
              siempre la toma un endocrino tras valorar tu caso.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {treatments.map((t) => (
              <Link
                key={t.slug}
                href={`/${t.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-foreground">{t.name}</h3>
                  <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <p className="mt-1 text-sm font-medium text-primary">{t.activeIngredient}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <HowItWorks />

        {/* Featured cities */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground">
                  Clínicas cerca de ti
                </h2>
                <p className="mt-3 max-w-xl text-pretty text-muted-foreground">
                  Encontramos tratamiento GLP-1 con endocrinos en tu ciudad. Selecciona tu
                  localidad para ver la información específica.
                </p>
              </div>
              <Link href="/ciudades" className="text-sm font-semibold text-primary hover:underline">
                Ver todas las ciudades
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {featuredCities.map((c) => (
                <Link
                  key={c.name}
                  href={`/consulta-endocrino/${slugify(c.name)}`}
                  className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <MapPin className="size-4 shrink-0 text-muted-foreground" />
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Blog preview */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground">
              Desde el blog
            </h2>
            <Link href="/blog" className="text-sm font-semibold text-primary hover:underline">
              Ver todos los artículos
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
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
                <span className="mt-4 text-xs text-muted-foreground">{p.readingTime} de lectura</span>
              </Link>
            ))}
          </div>
        </section>

        <Faq items={generalFaqs} />

        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  )
}
