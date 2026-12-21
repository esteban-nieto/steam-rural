import { useEffect, useState } from 'react'
import { EmotionPicker } from './EmotionPicker'
import { db, guardarProgresoLocal } from '../services/db'
import type { Estudiante } from '../types/models'
import { Check } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { NativeSelect } from '@/components/ui/native-select'

/** Al terminar una actividad, el estudiante indica quién es y cómo se siente. */
export function RegistroFinalActividad({ actividadId, totalPasos }: { actividadId: string; totalPasos: number }) {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([])
  const [estudianteId, setEstudianteId] = useState('')
  const [emocion, setEmocion] = useState<string>()
  const [estado, setEstado] = useState<'editando' | 'guardado' | 'error'>('editando')

  useEffect(() => {
    db.estudiantes
      .toArray()
      .then((lista) =>
        setEstudiantes(
          lista.sort((a, b) => a.curso.localeCompare(b.curso) || a.nombre.localeCompare(b.nombre))
        )
      )
      .catch(() => setEstado('error'))
  }, [])

  const guardar = async () => {
    try {
      await guardarProgresoLocal({
        id: crypto.randomUUID(),
        estudiante_id: estudianteId,
        actividad_id: actividadId,
        estado: 'completado',
        pasos_completados: Array.from({ length: totalPasos }, (_, i) => i + 1),
        emocion_inicio: '',
        emocion_fin: emocion ?? null,
        fecha: new Date().toISOString(),
      })
      setEstado('guardado')
    } catch {
      setEstado('error')
    }
  }

  if (estado === 'guardado') {
    return (
      <Alert variant="success" className="mt-3 font-semibold">
        <Check aria-hidden="true" />
        ¡Registrado! Tu profe verá tu progreso.
      </Alert>
    )
  }

  return (
    <div className="mt-4">
      <p className="text-[13px] text-tierra mb-2">¿Cómo te sientes al terminar?</p>
      <EmotionPicker value={emocion} onSelect={setEmocion} />
      {estudiantes.length === 0 ? (
        <p className="text-[12px] text-tierra mt-3">Pídele a tu profe que te agregue para guardar tu registro.</p>
      ) : (
        <div className="flex flex-col sm:flex-row gap-2 justify-center mt-3">
          <NativeSelect
            aria-label="Selecciona tu nombre"
            value={estudianteId}
            onChange={(e) => setEstudianteId(e.target.value)}
          >
            <option value="">Selecciona tu nombre</option>
            {estudiantes.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nombre} ({e.curso})
              </option>
            ))}
          </NativeSelect>
          <Button type="button" onClick={guardar} disabled={!estudianteId || !emocion}>
            Guardar
          </Button>
        </div>
      )}
      {estado === 'error' && (
        <p className="text-[12px] text-ausente mt-2">No se pudo guardar. Avísale a tu profe.</p>
      )}
    </div>
  )
}
