import preview from '../../.storybook/preview'

import { DibujoBombillo, DibujoEngranaje, DibujoGrulla, DibujoHoja, DibujoLapiz, DibujoMolino } from './Ilustraciones'

const meta = preview.meta({
  title: 'Componentes/Ilustraciones',
  tags: ['autodocs'],
})

export const Taller = meta.story({
  render: () => (
    <div className="fondo-kraft p-6 flex flex-wrap gap-6 [&_svg]:size-24">
      <DibujoEngranaje titulo="Engranaje" />
      <DibujoHoja titulo="Hoja" />
      <DibujoMolino titulo="Molino" />
      <DibujoGrulla titulo="Grulla de papel" />
      <DibujoLapiz titulo="Lápiz" />
      <DibujoBombillo titulo="Bombillo" />
    </div>
  ),
})
