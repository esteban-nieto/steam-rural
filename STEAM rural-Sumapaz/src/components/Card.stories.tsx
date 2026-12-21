import preview from '../../.storybook/preview'
import { fn } from 'storybook/test'

import { Card } from './Card'

const meta = preview.meta({
  title: 'Componentes/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Robot con tapas recicladas',
    description: 'Arma un robot sencillo con tapas, cartón y un motor pequeño.',
    onClick: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
})

export const Pendiente = meta.story({
  args: { badge: 'Nuevo', meta: '45 min' },
})

export const EnProgreso = meta.story({
  args: { state: 'en_progreso', progress: 60 },
})

export const Completado = meta.story({
  args: { state: 'completado', progress: 100 },
})
