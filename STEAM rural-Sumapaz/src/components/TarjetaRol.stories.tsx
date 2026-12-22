import preview from '../../.storybook/preview'
import { fn } from 'storybook/test'
import { DibujoEngranaje, DibujoGrulla } from './Ilustraciones'

import { TarjetaRol } from './TarjetaRol'

const meta = preview.meta({
  title: 'Componentes/TarjetaRol',
  component: TarjetaRol,
  tags: ['autodocs'],
  args: { onClick: fn() },
  decorators: [
    (Story) => (
      <div className="max-w-xs p-6 fondo-kraft">
        <Story />
      </div>
    ),
  ],
})

export const Estudiante = meta.story({
  args: {
    titulo: 'Soy estudiante',
    descripcion: 'Hacer origami, construir molinos y explorar actividades',
    icono: <DibujoGrulla />,
    tono: 'moss',
    giro: -2,
    etiqueta: '¡A crear!',
  },
})

export const Docente = meta.story({
  args: {
    titulo: 'Soy docente',
    descripcion: 'Evaluar rúbricas, registrar estudiantes y crear actividades',
    icono: <DibujoEngranaje />,
    tono: 'paramo',
    giro: 2,
    etiqueta: 'Profes',
  },
})
