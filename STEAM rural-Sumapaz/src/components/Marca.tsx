import { Badge } from '@/components/ui/badge'

export function Marca() {
  return (
    <div className="flex items-center gap-2">
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" aria-hidden="true" className="size-8 rounded-full" />
      <span className="font-display font-bold text-[17px] tracking-tight text-ink">STEAM Rural</span>
      <Badge className="hidden sm:inline-flex">Sumapaz</Badge>
    </div>
  )
}
