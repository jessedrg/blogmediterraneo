import Link from "next/link"
import { HeartPulse } from "lucide-react"
import { site } from "@/lib/site"
import { treatments } from "@/lib/treatments"
import { provinces } from "@/lib/cities"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <HeartPulse className="size-4" />
              </span>
              <span className="text-base font-bold text-foreground">{site.siteName}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {site.tagline}. Primera consulta por {site.consultationPrice} sin listas de espera.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Tratamientos</h3>
            <ul className="mt-3 space-y-2">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/${t.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Zonas</h3>
            <ul className="mt-3 space-y-2">
              {provinces.slice(0, 8).map((p) => (
                <li key={p}>
                  <Link
                    href={`/ciudades`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {p}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/ciudades" className="text-sm font-medium text-primary hover:underline">
                  Ver todas las ciudades
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Recursos</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/tratamientos" className="text-sm text-muted-foreground hover:text-foreground">
                  Todos los tratamientos
                </Link>
              </li>
              <li>
                <Link
                  href={site.ctaUrl}
                  target="_blank"
                  rel="noopener"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Reservar consulta
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {site.siteName} ofrece información general sobre tratamientos médicos de pérdida de peso.
            El contenido de este sitio tiene carácter informativo y no sustituye el consejo médico.
            Los tratamientos con Ozempic, Wegovy y Mounjaro requieren prescripción y seguimiento por
            un endocrino. Consulta siempre con un profesional sanitario.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.legalName}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
