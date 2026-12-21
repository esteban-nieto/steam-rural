import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const alertVariants = cva('w-full rounded-2xl border px-4 py-3 text-[13px] [&>svg]:mr-2 [&>svg]:inline [&>svg]:size-4', {
  variants: {
    variant: {
      default: 'border-border bg-mist text-ink',
      destructive: 'border-ausente/15 bg-ausente-suave text-ausente',
      success: 'border-moss/20 bg-mist text-paramo',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function Alert({ className, variant, ...props }: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return <div data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
}

export { Alert }
