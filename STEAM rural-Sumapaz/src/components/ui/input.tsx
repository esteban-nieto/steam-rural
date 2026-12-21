import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-12 w-full min-w-0 rounded-[14px] border border-input bg-white px-4 text-base text-ink outline-none transition-colors placeholder:text-tierra/75 focus-visible:border-paramo focus-visible:ring-2 focus-visible:ring-paramo/15 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-2 aria-invalid:border-ausente file:border-0 file:bg-transparent file:text-sm file:font-medium',
        className
      )}
      {...props}
    />
  )
}

export { Input }
