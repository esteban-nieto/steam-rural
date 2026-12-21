import { useState } from 'react'
import preview from '../../.storybook/preview'

import { EmotionPicker } from './EmotionPicker'

const meta = preview.meta({
  title: 'Componentes/EmotionPicker',
  component: EmotionPicker,
  tags: ['autodocs'],
})

export const Interactivo = meta.story({
  render: function Render() {
    const [valor, setValor] = useState<string>()
    return <EmotionPicker value={valor} onSelect={setValor} />
  },
})

export const ConSeleccion = meta.story({
  args: { value: 'feliz', onSelect: () => {} },
})
