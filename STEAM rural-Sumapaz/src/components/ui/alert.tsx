import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { CircleAlert, CircleCheck } from 'lucide-react'

import { cn } from '@/lib/utils'

const alertVariants = cva('flex w-full items-start gap-2.5 rounded-2xl border-2 px-4 py-3 text-[14px] leading-snug [&>svg]:mt-0.5 [&>svg]:size-[18px] [&>svg]:shrink-0', {
  variants: {
    variant: {
      default: 'border-border bg-mist text-ink',
      destructive: 'border-ausente/30 bg-ausente-suave font-semibold text-ausente',
      success: 'border-presente/30 bg-presente-suave font-semibold text-paramo',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function Alert({ className, variant, children, ...props }: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  const Icono = variant === 'destructive' ? CircleAlert : variant === 'success' ? CircleCheck : null
  return (
    <div data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      {Icono && <Icono aria-hidden="true" />}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export { Alert }
