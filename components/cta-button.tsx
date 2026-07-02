import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

type CtaButtonProps = {
  children?: React.ReactNode
  className?: string
  size?: "default" | "lg"
  variant?: "primary" | "outline"
  /** Texto de seguimiento accesible / analítica */
  label?: string
}

export function CtaButton({
  children = `Reserva tu consulta por ${site.consultationPrice}`,
  className,
  size = "default",
  variant = "primary",
  label,
}: CtaButtonProps) {
  return (
    <Link
      href={site.ctaUrl}
      target="_blank"
      rel="noopener"
      aria-label={label ?? "Reservar consulta"}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
          : "border border-border bg-card text-foreground hover:bg-muted",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}
