import { CtaButton } from "./cta-button"
import { site } from "@/lib/site"
import {
  ShieldCheck,
  Clock,
  Stethoscope,
  Wallet,
  ClipboardList,
  CalendarCheck,
  Video,
  ChevronDown,
} from "lucide-react"

const trustItems = [
  {
    icon: Stethoscope,
    title: "Endocrinos colegiados",
    text: "Tratamientos prescritos y supervisados por especialistas.",
  },
  {
    icon: Wallet,
    title: `Primera consulta ${site.consultationPrice}`,
    text: "Precio claro y sin sorpresas para tu valoración inicial.",
  },
  {
    icon: Clock,
    title: "Sin listas de espera",
    text: "Reserva tu cita y empieza cuanto antes.",
  },
  {
    icon: ShieldCheck,
    title: "Seguimiento continuo",
    text: "Acompañamiento médico durante todo el tratamiento.",
  },
]

export function TrustBar() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-4 py-8 sm:gap-8 lg:grid-cols-4">
        {trustItems.map((item) => (
          <div key={item.title} className="flex flex-col gap-2 py-2">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <item.icon className="size-5" />
            </span>
            <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const steps = [
  {
    icon: CalendarCheck,
    title: "1. Reserva tu consulta",
    text: `Elige el horario que mejor te venga. La primera consulta cuesta ${site.consultationPrice}.`,
  },
  {
    icon: Video,
    title: "2. Valoración con el endocrino",
    text: "Un especialista revisa tu caso y resuelve todas tus dudas.",
  },
  {
    icon: ClipboardList,
    title: "3. Plan personalizado",
    text: "Recibes un plan de pérdida de peso adaptado a ti, con seguimiento.",
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground">
          Cómo funciona
        </h2>
        <p className="mt-3 text-pretty text-muted-foreground">
          Empezar tu tratamiento médico de pérdida de peso es sencillo y rápido.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <div key={step.title} className="rounded-2xl border border-border bg-card p-6">
            <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <step.icon className="size-5" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-balance text-center text-3xl font-bold tracking-tight text-foreground">
        Preguntas frecuentes
      </h2>
      <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
        {items.map((item) => (
          <details key={item.q} className="group px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-foreground">
              {item.q}
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function CtaBanner({
  title = "Empieza hoy tu tratamiento de pérdida de peso",
  subtitle,
}: {
  title?: string
  subtitle?: string
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
        <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-primary-foreground/80">
          {subtitle ??
            `Primera consulta con un endocrino por ${site.consultationPrice}, sin listas de espera. Reserva online en menos de un minuto.`}
        </p>
        <div className="mt-7 flex justify-center">
          <CtaButton size="lg" variant="outline" className="bg-card text-foreground">
            Reservar mi consulta por {site.consultationPrice}
          </CtaButton>
        </div>
      </div>
    </section>
  )
}
