import preview from '../../../.storybook/preview'

import { Input } from './input'
import { Label } from './label'
import { NativeSelect } from './native-select'
import { Textarea } from './textarea'

const meta = preview.meta({
  title: 'UI/Campos',
  component: Input,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
})

export const Texto = meta.story({
  render: () => (
    <div>
      <Label htmlFor="demo-nombre">Nombre del docente</Label>
      <Input id="demo-nombre" placeholder="Ej. Profe María" />
    </div>
  ),
})

export const Seleccion = meta.story({
  render: () => (
    <NativeSelect aria-label="Hasta qué paso llegó" defaultValue="0">
      <option value="0">0 — Sin avance</option>
      <option value="5">5 / 11</option>
      <option value="11">11 / 11 — Completado</option>
    </NativeSelect>
  ),
})

export const Observacion = meta.story({
  render: () => <Textarea placeholder="Escribe observación para 1. CIENCIAS (S)..." rows={2} />,
})
