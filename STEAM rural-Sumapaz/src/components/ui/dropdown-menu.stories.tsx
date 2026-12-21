import preview from '../../../.storybook/preview'
import { ChevronDown, ClipboardList, Settings, Wifi } from 'lucide-react'

import { Button } from './button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'

const meta = preview.meta({
  title: 'UI/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
})

export const OpcionesDelCurso = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Settings aria-hidden="true" />
          Opciones del Curso
          <ChevronDown className="text-tierra" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel>Herramientas del docente</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <ClipboardList aria-hidden="true" />
          Llamar a Lista
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Wifi aria-hidden="true" />
          Sincronizar Sala
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
})
