import { cn } from '@/lib/utils'

const EMOJIS = [
  { id: 'feliz', emoji: '😄', label: 'Feliz' },
  { id: 'contento', emoji: '🙂', label: 'Bien' },
  { id: 'neutro', emoji: '😐', label: 'Normal' },
  { id: 'triste', emoji: '😔', label: 'Triste' },
  { id: 'enfado', emoji: '😠', label: 'Molesto' },
] as const

export function EmotionPicker({ value, onSelect }: { value?: string; onSelect: (id: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Selecciona cómo te sientes" className="grid grid-cols-5 gap-1 sm:flex sm:gap-3 sm:justify-center py-2 overflow-visible">
      {EMOJIS.map((e) => {
        const selected = value === e.id
        return (
          <button
            key={e.id}
            role="radio"
            aria-checked={selected}
            aria-label={e.label}
            onClick={() => onSelect(e.id)}
            onKeyDown={(ev) => {
              if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault()
                onSelect(e.id)
              }
            }}
            className={cn(
              'group flex min-w-0 flex-col items-center gap-1.5 px-0.5 py-2 sm:px-2 rounded-2xl transition-all duration-200 focus-visible:ring-2 focus-visible:ring-terracota focus-visible:outline-none',
              selected ? 'bg-mist scale-105' : 'hover:bg-white/60'
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'size-12 sm:size-14 rounded-full bg-white flex items-center justify-center text-2xl border-2 transition',
                selected ? 'border-paramo' : 'border-transparent'
              )}
            >
              {e.emoji}
            </span>
            <span className={cn('text-[13px] font-semibold', selected ? 'text-paramo' : 'text-tierra')}>{e.label}</span>
          </button>
        )
      })}
    </div>
  )
}
