import preview from '../../.storybook/preview'
import { fn } from 'storybook/test'

import { Layout } from './Layout'

const meta = preview.meta({
  title: 'Componentes/Layout',
  component: Layout,
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Actividades',
    onBack: fn(),
    children: <p className="text-tierra">Contenido de la pantalla</p>,
  },
})

export const Estudiante = meta.story({})
