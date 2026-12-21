import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-20 w-full rounded-[14px] border border-input bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-tierra/75 focus-visible:border-paramo focus-visible:ring-2 focus-visible:ring-paramo/15 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
