import preview from '../../../.storybook/preview'
import { fn } from 'storybook/test'
import { ArrowRight, Save } from 'lucide-react'

import { Button } from './button'

const meta = preview.meta({
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Guardar registro', onClick: fn() },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'accent', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
    },
    size: { control: 'select', options: ['default', 'sm', 'lg', 'icon'] },
  },
})

export const Principal = meta.story({})

export const Acento = meta.story({ args: { variant: 'accent', children: 'Crear cuenta e ingresar' } })

export const Contorno = meta.story({ args: { variant: 'outline', children: 'Anterior' } })

export const ConIcono = meta.story({
  args: {
    children: (
      <>
        Siguiente
        <ArrowRight aria-hidden="true" />
      </>
    ),
  },
})

export const Grande = meta.story({
  args: {
    size: 'lg',
    children: (
      <>
        <Save aria-hidden="true" />
        Guardar Rúbrica PRE
      </>
    ),
  },
})

export const Destructivo = meta.story({ args: { variant: 'destructive', size: 'sm', children: 'Cerrar sesión' } })

export const Deshabilitado = meta.story({ args: { disabled: true } })
