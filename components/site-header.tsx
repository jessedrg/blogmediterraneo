import Link from "next/link"
import { HeartPulse } from "lucide-react"
import { CtaButton } from "./cta-button"
import { site } from "@/lib/site"

const nav = [
  { href: "/tratamientos", label: "Tratamientos" },
  { href: "/ozempic", label: "Ozempic" },
  { href: "/wegovy", label: "Wegovy" },
  { href: "/mounjaro", label: "Mounjaro" },
  { href: "/ciudades", label: "Ciudades" },
  { href: "/blog", label: "Blog" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label={`${site.siteName} inicio`}>
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <HeartPulse className="size-5" />
          </span>
          <span className="text-base font-bold leading-none tracking-tight text-foreground sm:text-lg">
            {site.siteName}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Principal">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <CtaButton className="hidden sm:inline-flex">Consulta 25€</CtaButton>
      </div>
    </header>
  )
}
