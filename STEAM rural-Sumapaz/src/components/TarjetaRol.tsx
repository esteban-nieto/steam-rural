import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const tonos = {
  moss: { sticker: 'bg-quebrada text-white', fondo: 'bg-quebrada-suave' },
  paramo: { sticker: 'bg-paramo text-frailejon', fondo: 'bg-[#E6EFE6]' },
}

type TarjetaRolProps = {
  titulo: string
  descripcion: string
  icono: ReactNode
  tono: keyof typeof tonos
  giro?: number
  etiqueta?: string
  retraso?: number
  onClick: () => void
}

// Recorte de cartulina: se endereza y salta un poco al pasar el cursor.
export function TarjetaRol({ titulo, descripcion, icono, tono, giro = 0, etiqueta, retraso = 0, onClick }: TarjetaRolProps) {
  const estilo = { '--giro': `${giro}deg`, '--retraso': `${retraso}ms` } as CSSProperties
  return (
    <button
      onClick={onClick}
      style={estilo}
      className="recorte entra-rebotando group tape px-6 pt-10 pb-7 text-center outline-none focus-visible:ring-4 focus-visible:ring-cobre/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      {etiqueta && (
        <span className={cn('sticker inline-flex absolute -top-4 -right-3 text-[13px]', tonos[tono].sticker)} style={{ '--giro': '8deg' } as CSSProperties}>
          {etiqueta}
        </span>
      )}
      <div className={cn('menea size-28 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] flex items-center justify-center mx-auto mb-4 [&_svg]:size-20', tonos[tono].fondo)}>
        {icono}
      </div>
      <h2 className="font-display font-extrabold text-[28px] leading-tight text-ink mb-1">{titulo}</h2>
      <p className="text-[15px] text-tierra text-balance">{descripcion}</p>
    </button>
  )
}
