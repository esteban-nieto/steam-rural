import preview from '../../.storybook/preview'
import { fn } from 'storybook/test'
import { ClipboardList, Sprout } from 'lucide-react'

import { TarjetaRol } from './TarjetaRol'

const meta = preview.meta({
  title: 'Componentes/TarjetaRol',
  component: TarjetaRol,
  tags: ['autodocs'],
  args: { onClick: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-xs pt-4">
        <Story />
      </div>
    ),
  ],
})

export const Estudiante = meta.story({
  args: {
    titulo: 'Soy estudiante',
    descripcion: 'Hacer origami, construir molinos y explorar actividades',
    icono: <Sprout aria-hidden="true" />,
    tono: 'moss',
    inclinacion: '-rotate-1',
  },
})

export const Docente = meta.story({
  args: {
    titulo: 'Soy docente',
    descripcion: 'Evaluar rúbricas, registrar estudiantes y crear actividades',
    icono: <ClipboardList aria-hidden="true" />,
    tono: 'paramo',
    inclinacion: 'rotate-1',
  },
})
