import { Check, FileText } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

type CardProps = {
  title: string
  description?: string
  image?: string
  onClick?: () => void
  badge?: string
  meta?: string
  progress?: number
  state?: 'pendiente' | 'en_progreso' | 'completado'
}

export function Card({ title, description, image, onClick, badge, meta, progress, state }: CardProps) {
  const isCompleted = state === 'completado'
  return (
    <button
      onClick={onClick}
      aria-label={`${title} — ${state ?? 'pendiente'}`}
      className="group text-left w-full bg-card rounded-paper border border-border shadow-paper hover:shadow-lift hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 transition duration-300 overflow-hidden fold-corner outline-none focus-visible:ring-2 focus-visible:ring-terracota focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      <div className="h-40 bg-mist relative overflow-hidden flex items-center justify-center">
        {image ? (
          <img src={image} alt="" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500" aria-hidden="true" />
        ) : (
          <FileText className="size-12 text-moss/70" aria-hidden="true" />
        )}
        {badge && (
          <Badge variant="accent" className="absolute top-3 left-3 shadow-sm">
            {badge}
          </Badge>
        )}
        {isCompleted && (
          <Badge variant="success" className="absolute top-3 right-9 shadow-sm">
            <Check aria-hidden="true" />
            Completado
          </Badge>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="font-display font-bold text-ink text-[18px] leading-tight">{title}</h3>
        {description && <p className="text-[13px] leading-relaxed text-ink/60 mt-1">{description}</p>}
        {typeof progress === 'number' && (
          <div className="mt-3">
            <Progress value={progress} aria-label={`Progreso de ${title}`} />
            <span className="text-[12px] font-semibold text-ink/55 mt-1.5 inline-block">{progress}% completado</span>
          </div>
        )}
        {meta && !progress && <p className="text-[12px] font-semibold text-moss mt-2.5">{meta}</p>}
      </div>
    </button>
  )
}
