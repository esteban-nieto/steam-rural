import type { CSSProperties } from 'react'
import { Check, FileText } from 'lucide-react'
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
  giro?: number
  retraso?: number
}

// Foto pegada en el cuaderno: marco blanco, cinta arriba y calcomanía en la esquina.
export function Card({ title, description, image, onClick, badge, meta, progress, state, giro = 0, retraso = 0 }: CardProps) {
  const isCompleted = state === 'completado'
  const estilo = { '--giro': `${giro}deg`, '--retraso': `${retraso}ms` } as CSSProperties
  return (
    <button
      onClick={onClick}
      style={estilo}
      aria-label={`${title} — ${state ?? 'pendiente'}`}
      className="recorte entra-rebotando tape group text-left w-full p-3 pb-5 outline-none focus-visible:ring-4 focus-visible:ring-cobre/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      <div className="h-44 bg-mist relative overflow-hidden flex items-center justify-center rounded-[10px_4px_12px_6px] border-2 border-paramo">
        {image ? (
          <img src={image} alt="" className="w-full h-full object-cover group-hover:scale-[1.05] transition duration-500" aria-hidden="true" />
        ) : (
          <FileText className="size-12 text-moss/70" aria-hidden="true" />
        )}
      </div>
      {badge && (
        <span className="sticker inline-flex bg-cobre text-white text-[14px] absolute top-3 -left-3 menea">{badge}</span>
      )}
      {isCompleted && (
        <span className="sticker inline-flex bg-presente text-white text-[13px] absolute top-4 -right-3" style={{ '--giro': '7deg' } as CSSProperties}>
          <Check className="size-4" aria-hidden="true" />
          Completado
        </span>
      )}
      <div className="px-2 pt-4">
        <h3 className="font-display font-extrabold text-ink text-[22px] leading-tight">{title}</h3>
        {description && <p className="text-[14px] leading-relaxed text-tierra mt-1">{description}</p>}
        {typeof progress === 'number' && (
          <div className="mt-3">
            <Progress value={progress} aria-label={`Progreso de ${title}`} />
            <span className="text-[13px] font-semibold text-tierra mt-1.5 inline-block">{progress}% completado</span>
          </div>
        )}
        {meta && !progress && (
          <p className="inline-block text-[13px] font-bold text-quebrada mt-3 px-3 py-1 rounded-full border-2 border-dashed border-quebrada/50 bg-quebrada-suave/60">
            {meta}
          </p>
        )}
      </div>
    </button>
  )
}
