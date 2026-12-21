import preview from '../../../.storybook/preview'

import { Progress } from './progress'

const meta = preview.meta({
  title: 'UI/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 45, 'aria-label': 'Progreso de la actividad' },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
})

export const Avance = meta.story({})

export const Completo = meta.story({ args: { value: 100 } })
