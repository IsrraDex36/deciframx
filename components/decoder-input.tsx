"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { decodeCURP, decodeRFC } from "@/lib/curp-rfc-decoder"
import { DecoderDisplay } from "@/components/decoder-display"
import { SummaryCard } from "@/components/summary-card"
import { toast } from "sonner"

type DocumentType = "curp" | "rfc"
type RecentEntry = { type: DocumentType; value: string }
const RECENT_STORAGE_KEY = "deciframx.recent.v1"

export function DecoderInput({ intro }: { intro?: React.ReactNode }) {
  const [docType, setDocType] = useState<DocumentType>("curp")
  const [value, setValue] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const [recentItems, setRecentItems] = useState<RecentEntry[]>([])
  const lastPersistedRef = useRef<string>("")

  const decoded = docType === "curp" ? decodeCURP(value) : decodeRFC(value)

  const handleClear = useCallback(() => {
    setValue("")
  }, [])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENT_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as RecentEntry[]
      if (!Array.isArray(parsed)) return
      const safe = parsed.filter(
        (item): item is RecentEntry =>
          typeof item?.value === "string" && (item?.type === "curp" || item?.type === "rfc")
      )
      setRecentItems(safe.slice(0, 6))
    } catch {
      // Silently ignore corrupted localStorage values.
    }
  }, [])

  useEffect(() => {
    const completedLength = docType === "curp" ? 18 : value.length >= 12 ? value.length : 13
    const isComplete = value.length === completedLength
    if (!decoded.isValid || !isComplete) return

    const entry: RecentEntry = { type: docType, value: value.toUpperCase() }
    const entryKey = `${entry.type}:${entry.value}`
    if (entryKey === lastPersistedRef.current) return
    lastPersistedRef.current = entryKey

    setRecentItems((prev) => {
      const next = [entry, ...prev.filter((item) => !(item.type === entry.type && item.value === entry.value))]
        .slice(0, 6)
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota and privacy mode failures.
      }
      return next
    })
  }, [decoded.isValid, docType, value])

  const handleUseRecent = useCallback((entry: RecentEntry) => {
    setDocType(entry.type)
    setValue(entry.value)
  }, [])

  const clearRecent = useCallback(() => {
    setRecentItems([])
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY)
    } catch {
      // noop
    }
    toast.success("Historial limpiado")
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value.toUpperCase()
    const maxLength = docType === "curp" ? 18 : 13
    if (newValue.length <= maxLength) {
      setValue(newValue)
    }
  }

  const maxLength = docType === "curp" ? 18 : 13
  const placeholder = docType === "curp"
    ? "Ej. GODE850101HDFRRL09…"
    : "Ej. GODE850101ABC…"

  const selectType = (type: DocumentType) => {
    setDocType(type)
    setValue("")
  }

  return (
    <div className="grid items-start gap-10 sm:gap-12 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-16 3xl:gap-24">
      {/* Columna izquierda: intro + captura. Sticky solo si cabe en pantalla. */}
      <div className="min-w-0 space-y-8 sm:space-y-10 xl:[@media(min-height:64rem)]:sticky xl:[@media(min-height:64rem)]:top-8">
        {intro}

        <div className="@container space-y-6 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-6">
          {/* Document Type Toggle */}
          <div className="flex" role="tablist" aria-label="Tipo de documento">
            <div className="grid w-full grid-cols-2 rounded-md border border-border bg-background p-1 @md:inline-grid @md:w-auto">
              {(["curp", "rfc"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={docType === type}
                  aria-controls="document-input"
                  onClick={() => selectType(type)}
                  className={cn(
                    "min-h-11 rounded-sm px-8 text-sm font-medium transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    docType === type
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  )}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Input Field: tamaño de fuente según el ancho del contenedor, nunca desborda */}
          <div className="relative">
            <label htmlFor="document-input" className="sr-only">
              Ingresa tu {docType.toUpperCase()}
            </label>
            <input
              id="document-input"
              name="document-input"
              type="text"
              value={value}
              onChange={handleInputChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={placeholder}
              aria-label={`Ingresa tu ${docType.toUpperCase()}`}
              aria-describedby="document-input-hint"
              className={cn(
                "relative w-full rounded-none border-b-2 bg-transparent px-10 py-4 text-center font-mono font-medium tracking-[0.12em] transition-colors duration-300 sm:py-5",
                "text-[min(calc((100cqi-5rem)/13),3.5rem)]",
                "placeholder:font-sans placeholder:tracking-normal placeholder:text-muted-foreground/40 placeholder:text-[min(5.5cqi,1.75rem)]",
                "focus:outline-none touch-manipulation",
                value.length > 0 && decoded.isValid
                  ? "border-foreground"
                  : value.length > 0
                  ? "border-muted-foreground"
                  : "border-border hover:border-muted-foreground focus:border-foreground"
              )}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
            />
            {value ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClear}
                className="absolute top-1/2 right-0 size-11 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Limpiar campo"
              >
                <X className="size-4" />
              </Button>
            ) : null}
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="h-0.5 max-w-50 flex-1 overflow-hidden bg-muted">
              <div
                className={cn(
                  "h-full transition-all duration-500",
                  decoded.isValid ? "bg-foreground" : "bg-muted-foreground"
                )}
                style={{ width: `${(value.length / maxLength) * 100}%` }}
              />
            </div>
            <span className="min-w-12 text-right font-mono text-xs text-muted-foreground" aria-live="polite">
              {value.length}/{maxLength}
            </span>
          </div>

          {/* Privacy Note on Focus (en flujo, con alto reservado: no tapa nada) */}
          <p
            id="document-input-hint"
            className={cn(
              "min-h-8 text-center text-[11px] leading-snug text-muted-foreground transition-opacity duration-300",
              isFocused ? "opacity-100" : "opacity-0"
            )}
          >
            Tu información no se almacena ni se envía a ningún servidor. Todo se procesa localmente en tu navegador.
          </p>
        </div>

        {recentItems.length > 0 ? (
          <div className="rounded-md border border-border bg-card px-3 py-3 sm:px-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Recientes</p>
              <button
                type="button"
                onClick={clearRecent}
                className="inline-flex min-h-11 items-center px-1 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground sm:min-h-8"
              >
                Limpiar
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentItems.map((entry) => (
                <button
                  type="button"
                  key={`${entry.type}-${entry.value}`}
                  onClick={() => handleUseRecent(entry)}
                  className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-1 rounded-sm border border-border bg-muted/40 px-2.5 text-xs text-foreground transition-colors hover:bg-muted sm:min-h-8"
                >
                  <span className="font-semibold text-muted-foreground">{entry.type.toUpperCase()}</span>
                  <span className="truncate font-mono">{entry.value}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Columna derecha: resultado, o en escritorio un esqueleto con su forma */}
      <section aria-label="Resultado" className="@container min-w-0">
        {value.length > 0 ? (
          <div id="capture-zone" className="space-y-8 rounded-2xl bg-card p-3 sm:p-6 3xl:p-8">
            {/* Summary Card: primero el veredicto, luego el detalle */}
            {decoded.summary !== null ? (
              <SummaryCard decoded={decoded} type={docType} value={value} />
            ) : null}

            <DecoderDisplay
              value={value}
              segments={decoded.segments}
              type={docType}
            />
          </div>
        ) : (
          <EmptyResult length={maxLength} />
        )}
      </section>
    </div>
  )
}

function EmptyResult({ length }: { length: number }) {
  const half = Math.ceil(length / 2)
  return (
    <div className="hidden rounded-2xl border border-dashed border-border p-6 xl:block 3xl:p-8">
      <div
        className="char-tiles mx-auto max-w-5xl gap-1.5 @lg:gap-2"
        style={{ "--n": length, "--half": half } as React.CSSProperties}
        aria-hidden="true"
      >
        {Array.from({ length }, (_, i) => (
          <div key={i} className="aspect-[4/5] rounded-sm border border-border bg-muted/40" />
        ))}
      </div>
      <div className="mt-8 grid gap-4 @xl:grid-cols-2 @[52rem]:grid-cols-3" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-start gap-4 rounded-lg border border-border p-5">
            <div className="size-10 shrink-0 rounded-md bg-muted/60" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 rounded-sm bg-muted/60" />
              <div className="h-3 w-full rounded-sm bg-muted/40" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Escribe tu CURP o RFC y aquí verás qué significa cada carácter.
      </p>
    </div>
  )
}
