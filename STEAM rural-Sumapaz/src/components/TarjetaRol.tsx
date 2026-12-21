import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const tonos = {
  moss: { borde: 'hover:border-moss', icono: 'bg-mist text-moss' },
  paramo: { borde: 'hover:border-paramo', icono: 'bg-paper-deep text-paramo' },
}

type TarjetaRolProps = {
  titulo: string
  descripcion: string
  icono: ReactNode
  tono: keyof typeof tonos
  inclinacion?: string
  onClick: () => void
}

// Tarjeta de papel con cinta: la inclinación se endereza al pasar el cursor.
export function TarjetaRol({ titulo, descripcion, icono, tono, inclinacion, onClick }: TarjetaRolProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'tape group bg-white rounded-paper border-2 border-[#E8E0D0] px-6 pt-9 pb-7 text-center shadow-paper transition duration-300 hover:rotate-0 hover:shadow-lift motion-reduce:rotate-0 outline-none focus-visible:ring-2 focus-visible:ring-terracota focus-visible:ring-offset-2 focus-visible:ring-offset-paper',
        tonos[tono].borde,
        inclinacion
      )}
    >
      <div className={cn('size-16 rounded-full flex items-center justify-center mx-auto mb-4 [&_svg]:size-8', tonos[tono].icono)}>
        {icono}
      </div>
      <h2 className="font-display font-bold text-[23px] text-ink mb-1">{titulo}</h2>
      <p className="text-[14px] text-ink/60 text-balance">{descripcion}</p>
    </button>
  )
}
