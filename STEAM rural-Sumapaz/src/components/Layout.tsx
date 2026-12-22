import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Marca } from '@/components/Marca'
import { cn } from '@/lib/utils'

export type Pestana = {
  etiqueta: string
  onClick: () => void
  tono?: 'azul' | 'verde' | 'cobre'
}

const TONOS = { azul: 'pestana-azul', verde: 'pestana-verde', cobre: 'pestana-cobre' }

// El contenido vive en una hoja de cuaderno; las secciones son pestañas que sobresalen arriba.
export function Layout({
  children,
  title,
  onBack,
  rightAction,
  pestanas = [],
  variante = 'estudiante',
}: {
  children: ReactNode
  title?: string
  onBack?: () => void
  rightAction?: ReactNode
  pestanas?: Pestana[]
  variante?: 'estudiante' | 'docente'
}) {
  const docente = variante === 'docente'
  return (
    <div className="min-h-screen fondo-kraft">
      <header className="max-w-6xl mx-auto px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4">
        <Marca />
        <div className="flex items-center gap-3">{rightAction}</div>
      </header>
      <div className="max-w-6xl mx-auto px-3 sm:px-6 pb-12">
        <nav aria-label="Secciones" className="relative flex sm:flex-wrap items-end gap-1 sm:gap-1.5 pl-2 sm:pl-10 pt-2">
          {onBack && (
            <button type="button" onClick={onBack} aria-label="Volver" className="pestana pestana-cobre">
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Volver</span>
            </button>
          )}
          {title && (
            <span className="pestana" aria-current="page">
              {title}
            </span>
          )}
          {pestanas.map((p) => (
            <button key={p.etiqueta} type="button" onClick={p.onClick} className={cn('pestana', TONOS[p.tono ?? 'azul'])}>
              {p.etiqueta}
            </button>
          ))}
        </nav>
        <main className={cn('relative', docente ? 'recorte-calmo hoja-cuadricula' : 'recorte-hoja hoja-rayada')}>
          <div aria-hidden="true" className="espiral-v absolute -left-[13px] top-6 bottom-6 w-[26px] hidden sm:block" />
          <div className={cn('relative px-4 pt-7 pb-8 sm:pr-10', docente ? 'sm:pl-12' : 'sm:pl-16')}>{children}</div>
        </main>
      </div>
    </div>
  )
}
