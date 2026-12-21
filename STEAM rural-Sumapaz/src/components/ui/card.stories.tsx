import preview from '../../../.storybook/preview'

import { Button } from './button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card'
import { Input } from './input'

const meta = preview.meta({
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
})

export const AgregarEstudiante = meta.story({
  render: () => (
    <Card className="max-w-xl paper-texture">
      <CardHeader>
        <CardTitle>Agregar estudiante</CardTitle>
        <CardDescription>Solo nombre y curso. El registro se hace al seleccionar.</CardDescription>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Input placeholder="Ej. Ana María" aria-label="Nombre del estudiante" className="flex-1" />
        <Button>Agregar</Button>
      </CardContent>
    </Card>
  ),
})
