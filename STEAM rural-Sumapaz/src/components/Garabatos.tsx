import type { CSSProperties } from 'react'
import { DibujoBombillo, DibujoEngranaje, DibujoHoja, DibujoLapiz, DibujoMolino } from '@/components/Ilustraciones'

const ubicaciones: { Dibujo: typeof DibujoHoja; clase: string; giro: number; retraso: number }[] = [
  { Dibujo: DibujoMolino, clase: 'left-[2%] top-[12%] size-24 sm:size-32 hidden sm:block', giro: -8, retraso: 0 },
  { Dibujo: DibujoHoja, clase: 'right-[4%] top-[8%] size-16 sm:size-24 hidden sm:block', giro: 12, retraso: 800 },
  { Dibujo: DibujoEngranaje, clase: 'left-[6%] bottom-[14%] size-16 sm:size-20 hidden sm:block', giro: 0, retraso: 400 },
  { Dibujo: DibujoBombillo, clase: 'right-[3%] bottom-[22%] size-20 sm:size-24 hidden sm:block', giro: 10, retraso: 1200 },
  { Dibujo: DibujoLapiz, clase: 'left-[4%] top-[48%] size-14 hidden lg:block', giro: -18, retraso: 600 },
]

// Dibujos sueltos alrededor de la portada, como garabatos en el margen.
export function Garabatos() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {ubicaciones.map(({ Dibujo, clase, giro, retraso }, i) => (
        <div key={i} className={`absolute flota opacity-90 ${clase}`} style={{ '--giro': `${giro}deg`, '--retraso': `${retraso}ms` } as CSSProperties}>
          <Dibujo className="size-full" />
        </div>
      ))}
    </div>
  )
}
