import { cn } from '@/lib/utils'

const DIENTES = [0, 45, 90, 135, 180, 225, 270, 315]

type SimboloProps = {
  tamano?: number
  sobreColor?: boolean
  className?: string
}

// Engranaje con la hoja cobre adentro; bajo 32 px la hoja se vuelve un hueco, como pide el manual.
export function SimboloMarca({ tamano = 32, sobreColor = false, className }: SimboloProps) {
  const fondo = sobreColor ? '#2D5016' : '#E9C46A'
  const pieza = sobreColor ? '#FDF8F0' : '#2D5016'
  const pequeno = tamano < 32
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 64 64" aria-hidden="true" className={cn('shrink-0', className)}>
      <rect width="64" height="64" rx="16" fill={fondo} />
      {DIENTES.map((g) => (
        <rect key={g} x="28" y="8" width="8" height="11" rx="2" fill={pieza} transform={`rotate(${g} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="16" fill={pieza} />
      {pequeno ? (
        <circle cx="32" cy="32" r="6" fill={fondo} />
      ) : (
        <>
          <path d="M25 39c0-8 5-13 14-14 0 9-5 14-14 14z" fill="#C47A3C" />
          <path d="M25 39l7-7" stroke={pieza} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

export function Marca() {
  return (
    <div className="flex items-center gap-2">
      <SimboloMarca tamano={36} className="drop-shadow-[2px_2px_0_rgba(45,80,22,0.9)]" />
      <span className="font-display font-extrabold text-[21px] leading-none tracking-tight text-paramo whitespace-nowrap">
        STEAM <span className="text-cobre">Rural</span>
      </span>
      <span className="sticker hidden sm:inline-flex bg-paramo text-frailejon text-[12px] ml-1 !py-0">Sumapaz</span>
    </div>
  )
}
