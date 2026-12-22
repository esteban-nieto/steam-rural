import type { CSSProperties } from 'react'
import { Play } from 'lucide-react'
import { DibujoMolino } from '@/components/Ilustraciones'

type BannerHistoriaProps = {
  etiqueta: string
  descripcion: string
  onClick?: () => void
}

// Tira de película pegada en el cuaderno, con perforaciones arriba y abajo.
export function BannerHistoria({ etiqueta, descripcion, onClick }: BannerHistoriaProps) {
  return (
    <button
      onClick={onClick}
      className="recorte group w-full !bg-paramo text-white text-left overflow-hidden outline-none focus-visible:ring-4 focus-visible:ring-cobre/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      style={{ '--giro': '-0.6deg' } as CSSProperties}
    >
      <div aria-hidden="true" className="h-3 mx-3 mt-2 bg-[radial-gradient(circle,#FDF8F0_0_3px,transparent_3.5px)] bg-[length:18px_12px] bg-repeat-x opacity-80" />
      <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="size-16 sm:size-20 rounded-full bg-frailejon/90 flex items-center justify-center shrink-0 border-[3px] border-[#FDF8F0]">
            <DibujoMolino className="size-12 sm:size-14" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-frailejon mb-0.5 uppercase tracking-wide">{etiqueta}</p>
            <h3 className="font-display font-extrabold text-[21px] sm:text-[25px] leading-tight text-white">Historia de Pueblo Soleado</h3>
            <p className="text-[14px] text-white/80">{descripcion}</p>
          </div>
        </div>
        <span className="sticker hidden sm:inline-flex bg-frailejon text-paramo text-[15px] shrink-0 group-hover:animate-[menear_0.6s_ease-in-out]" style={{ '--giro': '5deg', borderColor: '#FDF8F0' } as CSSProperties}>
          <Play className="size-4 fill-current" aria-hidden="true" />
          Ver historia
        </span>
      </div>
      <div aria-hidden="true" className="h-3 mx-3 mb-2 bg-[radial-gradient(circle,#FDF8F0_0_3px,transparent_3.5px)] bg-[length:18px_12px] bg-repeat-x opacity-80" />
    </button>
  )
}
