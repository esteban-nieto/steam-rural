import { Film, Play } from 'lucide-react'

type BannerHistoriaProps = {
  etiqueta: string
  descripcion: string
  onClick?: () => void
}

export function BannerHistoria({ etiqueta, descripcion, onClick }: BannerHistoriaProps) {
  return (
    <button
      onClick={onClick}
      className="group w-full bg-paramo text-white rounded-paper p-5 sm:p-6 text-left shadow-paper hover:shadow-lift transition-shadow flex items-center justify-between gap-4 outline-none focus-visible:ring-2 focus-visible:ring-terracota focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      <div className="flex items-center gap-4">
        <div className="size-12 rounded-full bg-frailejon/25 text-frailejon flex items-center justify-center shrink-0">
          <Film className="size-6" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[12px] font-semibold text-frailejon mb-0.5">{etiqueta}</p>
          <h3 className="font-display font-bold text-[19px] sm:text-[21px] leading-tight text-white">Historia de Pueblo Soleado</h3>
          <p className="text-[13px] text-white/75">{descripcion}</p>
        </div>
      </div>
      <span className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-sm bg-white text-paramo px-4 py-2 rounded-full shrink-0 transition-transform group-hover:translate-x-0.5">
        <Play className="size-3.5 fill-current" aria-hidden="true" />
        Ver historia
      </span>
    </button>
  )
}
