import * as React from 'react'
import { Slot } from 'radix-ui'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-clay',
        accent: 'bg-accent text-accent-foreground hover:bg-clay',
        outline: 'border-2 border-paramo bg-card text-paramo hover:bg-paper-deep',
        secondary: 'bg-paper-deep text-paramo hover:bg-[#EAE0CC]',
        ghost: 'text-tierra hover:bg-paper-deep hover:text-paramo',
        destructive: 'bg-ausente-suave text-ausente hover:bg-ausente/15',
        link: 'h-auto px-0 text-quebrada underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-12 px-6 text-[15px]',
        sm: 'h-9 rounded-[12px] px-4 text-[13px]',
        lg: 'h-12 px-7 text-base',
        icon: 'size-10 rounded-[12px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
