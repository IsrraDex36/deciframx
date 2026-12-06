import Image from "next/image"
import Link from "next/link"
import { Lock, Zap, Heart } from "lucide-react"
import { DecoderInput } from "@/components/decoder-input"
import { InfoSection } from "@/components/info-section"
import { ThemeToggle } from "@/components/theme-toggle"
import { PrivacyModal } from "@/components/privacy-modal"

const badges = [
  { icon: Lock, label: "Tu información nunca sale del navegador" },
  { icon: Zap, label: "Sin registro" },
  { icon: Heart, label: "Gratis" },
] as const

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col selection:bg-primary/10">
      {/* Skip to content link for a11y */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-background focus:text-foreground focus:ring-2 focus:ring-ring focus:rounded-sm border border-border"
      >
        Saltar al contenido principal
      </a>

      {/* Top bar: marca a la izquierda, navegación y tema a la derecha */}
      <header className="shell flex items-center justify-between gap-4 py-4 sm:py-6">
        <Link href="/" className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Image
            src="/logo.png"
            alt=""
            width={40}
            height={40}
            className="size-9 shrink-0 rounded-md object-contain sm:size-10 dark:bg-white dark:p-1"
            priority
          />
          <span className="truncate text-lg font-bold tracking-tighter text-foreground sm:text-xl">
            DescífraMX.
          </span>
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-1 sm:gap-2">
          <a
            href="#preguntas"
            className="hidden min-h-11 items-center rounded-sm px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            Preguntas
          </a>
          <a
            href="/documentacion-api"
            className="hidden min-h-11 items-center rounded-sm px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            API
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <main id="main-content" className="shell flex-1 pt-6 pb-16 sm:pt-10 xl:pt-14 3xl:pt-20 animate-slide-up">
        <DecoderInput
          intro={
            <header>
              <h1 className="mb-5 text-[clamp(2.25rem,1.6rem+2.6vw,4.5rem)] font-medium leading-[1.05] tracking-tight text-balance text-foreground">
                Comprende la estructura de tu identidad.
              </h1>
              <p className="mb-6 max-w-[38rem] text-[clamp(1rem,0.9rem+0.45vw,1.3rem)] font-light leading-relaxed text-pretty text-muted-foreground">
                Un diseño transparente para descifrar cada carácter de tu CURP o RFC. Todo se procesa localmente en tu navegador.
              </p>
              <ul className="flex flex-wrap items-center gap-2" aria-label="Características">
                {badges.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    <Icon className="size-3.5 shrink-0" aria-hidden="true" /> {label}
                  </li>
                ))}
              </ul>
            </header>
          }
        />

        <InfoSection />
      </main>

      <footer className="border-t border-border">
        <div className="shell flex flex-col items-start justify-between gap-6 py-10 text-sm text-muted-foreground sm:flex-row">
          <div className="space-y-3">
            <p className="font-medium text-foreground">Hecho con 💚 en México</p>
            <p className="max-w-md text-xs leading-relaxed">
              DescífraMX no está afiliado al SAT, RENAPO ni ninguna entidad gubernamental mexicana. Es una herramienta 100% educativa y sin telemetría.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/documentacion-api"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-foreground"
              title="La API procesa solicitudes en servidor (sin almacenamiento persistente)."
            >
              API
            </a>
            <PrivacyModal />
          </div>
        </div>
      </footer>
    </div>
  )
}
