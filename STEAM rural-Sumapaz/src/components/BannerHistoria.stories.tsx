import preview from '../../.storybook/preview'
import { fn } from 'storybook/test'

import { BannerHistoria } from './BannerHistoria'

const meta = preview.meta({
  title: 'Componentes/BannerHistoria',
  component: BannerHistoria,
  tags: ['autodocs'],
  args: {
    etiqueta: 'Historia animada',
    descripcion: 'Mira en video cómo el molino le dio luz al pueblo.',
    onClick: fn(),
  },
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
})

export const Principal = meta.story({})
