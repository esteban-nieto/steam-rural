import * as React from 'react'
import { ChevronDown } from 'lucide-react'

import { cn } from '@/lib/utils'

function NativeSelect({ className, ...props }: React.ComponentProps<'select'>) {
  return (
    <div data-slot="native-select-wrapper" className="relative w-full sm:w-auto">
      <select
        data-slot="native-select"
        className={cn(
          'h-12 w-full appearance-none rounded-[14px] border border-input bg-white pl-4 pr-9 text-base text-ink outline-none transition-colors focus-visible:border-paramo focus-visible:ring-2 focus-visible:ring-paramo/15 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-tierra" />
    </div>
  )
}

export { NativeSelect }
