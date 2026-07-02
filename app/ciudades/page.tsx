import type { Metadata } from "next"
import Link from "next/link"
import { MapPin } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CtaBanner } from "@/components/sections"
import { citiesByProvince, slugify } from "@/lib/cities"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Clínicas por ciudad | Tratamientos GLP-1 en el Mediterráneo",
  description:
    "Encuentra tratamientos GLP-1 (Ozempic, Wegovy, Mounjaro) con endocrinos en tu ciudad. Cobertura en Cataluña, Comunidad Valenciana, Murcia, Andalucía e Islas Baleares. Consulta $499 MXN.",
  alternates: { canonical: "/ciudades" },
}

export default function CitiesPage() {
  const grouped = citiesByProvince()
  const provinces = Object.keys(grouped).sort()

  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-8 md:pt-20">
          <nav className="text-sm text-muted-foreground" aria-label="Migas de pan">
            <Link href="/" className="hover:text-foreground">
              Inicio
            </Link>{" "}
            / <span className="text-foreground">Ciudades</span>
          </nav>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Clínicas por ciudad
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Ofrecemos tratamientos GLP-1 con endocrinos en toda la costa mediterránea.
            Selecciona tu localidad para ver la información específica. Primera consulta por{" "}
            {site.consultationPrice}, sin listas de espera.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="space-y-10">
            {provinces.map((province) => (
              <div key={province}>
                <h2 className="flex items-center gap-2 text-xl font-semibold text-foreground">
                  <MapPin className="size-5 text-primary" /> {province}
                  <span className="text-sm font-normal text-muted-foreground">
                    ({grouped[province][0].region})
                  </span>
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  {grouped[province].map((c) => (
                    <Link
                      key={c.name}
                      href={`/ciudades/${slugify(c.name)}`}
                      className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  )
}
