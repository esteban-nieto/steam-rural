import * as React from 'react'
import { Slot } from 'radix-ui'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-0.5 text-[13px] font-bold [&>svg]:size-3 [&>svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-paramo text-white',
        secondary: 'bg-paper-deep text-paramo',
        quebrada: 'bg-quebrada-suave text-[#1F4C70]',
        aviso: 'bg-tarde-suave text-tarde',
        accent: 'bg-cobre text-white',
        outline: 'border border-border text-tierra',
        success: 'bg-presente-suave text-presente',
        destructive: 'bg-ausente-suave text-ausente',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span'

  return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
