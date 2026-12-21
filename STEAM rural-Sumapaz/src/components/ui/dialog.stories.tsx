import preview from '../../../.storybook/preview'

import { Button } from './button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog'

const meta = preview.meta({
  title: 'UI/Dialog',
  component: Dialog,
  tags: ['autodocs'],
})

export const EliminarCurso = meta.story({
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Eliminar curso</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Eliminar Quinto A?</DialogTitle>
          <DialogDescription>Se borran sus estudiantes y registros de este equipo.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button variant="destructive">Eliminar curso</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
})
