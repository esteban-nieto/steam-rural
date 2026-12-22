import { cn } from '@/lib/utils'

// Dibujos del cuaderno de taller: trazo grueso verde páramo y rellenos de la paleta.
const TRAZO = '#2D5016'

type DibujoProps = { className?: string; titulo?: string }

function Lienzo({ className, titulo, children }: DibujoProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={cn('shrink-0', className)}
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      fill="none"
      stroke={TRAZO}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

export function DibujoEngranaje(props: DibujoProps) {
  const dientes = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <Lienzo {...props}>
      {dientes.map((g) => (
        <rect key={g} x="41" y="10" width="14" height="18" rx="3" fill="#E9C46A" transform={`rotate(${g} 48 48)`} />
      ))}
      <circle cx="48" cy="48" r="26" fill="#E9C46A" />
      <circle cx="48" cy="48" r="10" fill="#FDF8F0" />
      <path d="M30 40a20 20 0 0 1 10-10" stroke="#FDF8F0" strokeWidth="3" />
    </Lienzo>
  )
}

export function DibujoHoja(props: DibujoProps) {
  return (
    <Lienzo {...props}>
      <path d="M20 76C18 44 38 20 78 18c2 40-22 60-58 58z" fill="#C47A3C" />
      <path d="M20 76l40-40M38 58l-2-14M50 46l12 2M30 66l14 2" />
      <path d="M58 26c8 0 12 2 14 4" stroke="#FDF8F0" strokeWidth="3" />
    </Lienzo>
  )
}

export function DibujoMolino(props: DibujoProps) {
  return (
    <Lienzo {...props}>
      <path d="M40 88l5-46h6l5 46z" fill="#FDF8F0" />
      <path d="M43 64h10M42 76h12" />
      <path d="M48 40L48 10c10 4 12 14 0 30z" fill="#2F6690" />
      <path d="M48 40l26 15c-8 7-18 6-26-15z" fill="#E9C46A" />
      <path d="M48 40L22 55c-2-10 6-18 26-15z" fill="#C47A3C" />
      <circle cx="48" cy="40" r="5" fill="#FDF8F0" />
      <path d="M26 88h44" />
    </Lienzo>
  )
}

export function DibujoGrulla(props: DibujoProps) {
  return (
    <Lienzo {...props}>
      <path d="M48 52L40 12l22 38z" fill="#E4EEF6" />
      <path d="M48 52L58 18l4 32z" fill="#FDF8F0" />
      <path d="M30 58l18-8 18 8-18 10z" fill="#FDF8F0" />
      <path d="M34 57L14 28l4-2 20 28" fill="#FDF8F0" />
      <path d="M14 28l-6 8 9-3" fill="#C47A3C" />
      <path d="M62 56l24-28-2 6-18 26" fill="#FDF8F0" />
      <path d="M48 68v-18" strokeWidth="2.5" />
      <path d="M16 84h20M58 84h22" stroke="#2F6690" strokeWidth="3" />
    </Lienzo>
  )
}

export function DibujoLapiz(props: DibujoProps) {
  return (
    <Lienzo {...props}>
      <path d="M22 74l6-18 40-40 12 12-40 40z" fill="#E9C46A" />
      <path d="M62 22l12 12M28 56l12 12" />
      <path d="M22 74l6-18 12 12z" fill="#FDF8F0" />
      <path d="M22 74l3-8 5 5z" fill={TRAZO} />
    </Lienzo>
  )
}

export function DibujoBombillo(props: DibujoProps) {
  return (
    <Lienzo {...props}>
      <path d="M34 58c-8-6-12-14-10-24 2-12 12-20 24-20s22 8 24 20c2 10-2 18-10 24v8H34z" fill="#E9C46A" />
      <path d="M36 74h24M40 82h16M42 46l6 8 6-8" />
      <path d="M48 54v12" />
      <path d="M14 30l-6-4M82 30l6-4" />
    </Lienzo>
  )
}

// Fila de anillos del cuaderno; se repite a lo largo del borde de la hoja.
export function Espiral({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('espiral', className)} />
}
