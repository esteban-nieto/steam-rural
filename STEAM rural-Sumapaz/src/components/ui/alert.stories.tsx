import preview from '../../../.storybook/preview'

import { Alert } from './alert'

const meta = preview.meta({
  title: 'UI/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { children: 'Los PIN no coinciden.', variant: 'destructive' },
  argTypes: { variant: { control: 'select', options: ['default', 'destructive', 'success'] } },
})

export const ErrorDeFormulario = meta.story({})

export const Exito = meta.story({ args: { variant: 'success', children: '¡Registrado! Tu profe verá tu progreso.' } })
