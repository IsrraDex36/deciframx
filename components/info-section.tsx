"use client"

import { Info, CheckCircle, XCircle } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const sampleWords = [
  "BACA", "BAKA", "BUEI", "BUEY", "CACA", "CACO", "CAGA", "CAGO", "CAKA", "CAKO",
  "COGE", "COGI", "COJA", "COJE", "COJI", "COJO", "COLA", "CULO", "FALO", "FETO"
]

const doesList = [
  "Valida que la estructura sea correcta",
  "Explica cada segmento visualmente",
  "Detecta errores de formato",
  "Decodifica información embebida en el documento",
]

const doesNotList = [
  "Confirmar que existe en RENAPO",
  "Consultar bases de datos del SAT",
  "Verificar si está activo o cancelado",
  "Acceder a datos reales del titular",
]

export function InfoSection() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-titulo"
      className="mt-20 grid gap-8 border-t border-border pt-10 sm:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 3xl:mt-36"
    >
      <div className="lg:sticky lg:top-8 lg:self-start">
        <h2 id="preguntas-titulo" className="flex items-center gap-2 text-xl font-medium sm:text-2xl">
          <Info className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          Preguntas Frecuentes
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Qué hace la herramienta, qué no hace y por qué tu clave se ve como se ve.
        </p>
      </div>
      <Accordion type="single" collapsible className="w-full min-w-0 max-w-4xl space-y-1">
        <AccordionItem value="item-1" className="bg-transparent border-b border-border">
          <AccordionTrigger className="text-left font-medium text-base hover:no-underline hover:text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring py-4">
            ¿Cómo funciona?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-6 pt-2">
            <p className="mb-6">
              Esta herramienta analiza la estructura estándar de una CURP (18 caracteres) o 
              un RFC (13 caracteres para personas físicas). Separa cada componente 
              (letras del nombre, fecha de nacimiento, sexo, estado, etc.) y explica 
              qué significa cada uno según las reglas oficiales de SEGOB y el SAT.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-background p-4">
                <p className="mb-3 flex items-center gap-2 font-medium text-foreground">
                  <CheckCircle className="size-4 shrink-0 text-green-600 dark:text-green-500" aria-hidden="true" />
                  Lo que SÍ hace DescífraMX
                </p>
                <ul className="space-y-2">
                  {doesList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-border bg-background p-4">
                <p className="mb-3 flex items-center gap-2 font-medium text-foreground">
                  <XCircle className="size-4 shrink-0 text-red-600 dark:text-red-500" aria-hidden="true" />
                  Lo que NO hace DescífraMX
                </p>
                <ul className="space-y-2">
                  {doesNotList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-2" className="bg-transparent border-b border-border">
          <AccordionTrigger className="text-left font-medium text-base hover:no-underline hover:text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring py-4">
            ¿Por qué mi CURP/RFC tiene letras extrañas al final?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-6 pt-2">
            <p>
              Los últimos caracteres suelen ser la <strong>homoclave</strong> (asignada por el SAT
              para evitar duplicados) y un <strong>dígito verificador</strong> (un número o letra 
              calculado matemáticamente para comprobar que todo el código es correcto).
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3" className="bg-transparent border-b border-border">
          <AccordionTrigger className="text-left font-medium text-base hover:no-underline hover:text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring py-4">
            Privacidad y Seguridad
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground text-sm leading-relaxed space-y-4 pb-6 pt-2">
            <p>
              <strong>Tus datos están seguros.</strong> Todo el procesamiento y descodificación 
              se realiza localmente en tu navegador mediante JavaScript. 
            </p>
            <div className="border-l-2 border-muted-foreground pl-4 py-1">
              <p className="text-sm">
                Esta página <strong>nunca</strong> envía tu CURP, RFC o información personal 
                a ningún servidor. Funciona incluso si te desconectas de internet.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-4" className="bg-transparent border-b border-border">
          <AccordionTrigger className="text-left font-medium text-base hover:no-underline hover:text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring py-4">
            Palabras inconvenientes
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-6 pt-2">
            <div className="mb-6 rounded-md border-l-4 border-amber-500 bg-amber-500/10 p-4">
              <p className="text-sm font-medium text-amber-900 dark:text-amber-200">
                😅 El SAT sustituye automáticamente combinaciones de letras que pueden formar palabras ofensivas. No somos nosotros, es el gobierno.
              </p>
            </div>

            <p className="mb-4">
              Para evitar palabras altisonantes que puedan formarse con las primeras cuatro letras 
              (las iniciales del nombre), el sistema las sustituye por una &quot;X&quot;. Algunas de estas palabras son:
            </p>
            <div className="flex flex-wrap gap-2">
              {sampleWords.map((word) => (
                <span key={word} className="px-1.5 py-0.5 text-xs font-mono font-medium text-foreground border border-border">
                  {word}
                </span>
              ))}
              <span className="px-1.5 py-0.5 text-xs font-mono font-medium text-muted-foreground">
                entre otras...
              </span>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-5" className="bg-transparent border-b-0 border-border">
          <AccordionTrigger className="text-left font-medium text-base hover:no-underline hover:text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring py-4">
            ¿Cuál es la diferencia entre CURP y RFC?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-6 pt-2">
            <p className="mb-3">
              Aunque comparten la misma estructura para las letras del nombre y la fecha de nacimiento (los primeros 10 caracteres):
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                El <strong>CURP</strong> (Clave Única de Registro de Población) tiene 18 caracteres. 
                Sirve para identificarte como ciudadano residente en México e incluye información sobre 
                tu sexo y el estado donde naciste.
              </li>
              <li>
                El <strong>RFC</strong> (Registro Federal de Contribuyentes) de personas físicas tiene 13 caracteres. 
                Se usa exclusivamente para fines fiscales y tributarios ante el SAT.
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  )
}
