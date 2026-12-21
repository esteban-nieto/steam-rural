import preview from '../../../.storybook/preview'
import { Check } from 'lucide-react'

import { Badge } from './badge'

const meta = preview.meta({
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Sumapaz' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'accent', 'outline', 'success', 'destructive'],
    },
  },
})

export const Principal = meta.story({})

export const Paso = meta.story({ args: { variant: 'accent', children: 'Paso 3 de 11' } })

export const Completado = meta.story({
  args: {
    variant: 'success',
    children: (
      <>
        <Check aria-hidden="true" />
        Completado
      </>
    ),
  },
})
