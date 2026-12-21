import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Marca } from '@/components/Marca'

export function Layout({
  children,
  title,
  onBack,
  rightAction,
}: {
  children: ReactNode
  title?: string
  onBack?: () => void
  rightAction?: ReactNode
}) {
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[56px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <Button variant="outline" size="icon" onClick={onBack} aria-label="Volver" className="text-ink">
                <ArrowLeft aria-hidden="true" />
              </Button>
            )}
            <Marca />
          </div>
          <div className="flex items-center gap-3">
            {title && <span className="font-display font-semibold text-paramo text-sm hidden md:block">{title}</span>}
            {rightAction}
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">{children}</main>
    </div>
  )
}
