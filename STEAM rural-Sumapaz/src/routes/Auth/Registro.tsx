import { useState, type FormEvent } from 'react'
import { adoptarDatosSinDueno, guardarProfesorLocal, obtenerProfesores } from '../../services/db'
import { PIN_MINIMO, crearCredencial, sinCredenciales } from '../../services/auth'
import { useAppStore } from '../../stores/app.store'
import type { Profesor } from '../../types/models'
import { DibujoHoja } from '@/components/Ilustraciones'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function Registro({ onSuccess, onIrALogin }: { onSuccess: () => void; onIrALogin: () => void }) {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [pin, setPin] = useState('')
  const [confirmacion, setConfirmacion] = useState('')
  const [error, setError] = useState('')
  const setUsuario = useAppStore((s) => s.setUsuario)

  const registrar = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    const nombreLimpio = nombre.trim()
    const emailLimpio = email.trim()

    if (pin.length < PIN_MINIMO) {
      setError(`El PIN debe tener al menos ${PIN_MINIMO} caracteres.`)
      return
    }
    if (pin !== confirmacion) {
      setError('Los PIN no coinciden.')
      return
    }

    try {
      const profesores = await obtenerProfesores()
      const nuevosDatos = [nombreLimpio.toLowerCase(), emailLimpio.toLowerCase()].filter(Boolean)
      const repetido = profesores.some((p) =>
        [p.nombre, p.email].some((v) => v && nuevosDatos.includes(v.toLowerCase()))
      )
      if (repetido) {
        setError('Ya existe una cuenta con ese nombre o correo.')
        return
      }

      const nuevo: Profesor = {
        id: crypto.randomUUID(),
        nombre: nombreLimpio,
        email: emailLimpio || undefined,
        ...(await crearCredencial(pin)),
        created_at: new Date().toISOString(),
      }
      await guardarProfesorLocal(nuevo)
      await adoptarDatosSinDueno(nuevo.id)
      setUsuario({ rol: 'profesor', profesor: sinCredenciales(nuevo) })
      onSuccess()
    } catch {
      setError('No se pudo crear la cuenta. Inténtalo de nuevo.')
    }
  }

  return (
    <Card className="cinta-esquinas recorte-calmo hoja-cuadricula w-full max-w-sm entra-rebotando">
      <CardHeader className="items-center text-center pt-8">
        <div className="menea size-20 rounded-[45%_55%_50%_50%] bg-[#E6EFE6] border-2 border-paramo flex items-center justify-center mb-2 shadow-[3px_3px_0_var(--paramo)]">
          <DibujoHoja className="size-14" />
        </div>
        <CardTitle className="text-[28px] font-extrabold">Crear cuenta docente</CardTitle>
        <CardDescription>Tus datos se guardan solo en este equipo</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={registrar} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="registro-nombre">Nombre del docente</Label>
            <Input id="registro-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required autoComplete="name" />
          </div>
          <div>
            <Label htmlFor="registro-email">
              Correo <span className="font-normal text-tierra">(opcional)</span>
            </Label>
            <Input id="registro-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="registro-pin">PIN o contraseña</Label>
            <Input id="registro-pin" type="password" value={pin} onChange={(e) => setPin(e.target.value)} required minLength={PIN_MINIMO} autoComplete="new-password" />
          </div>
          <div>
            <Label htmlFor="registro-confirmacion">Repite el PIN</Label>
            <Input id="registro-confirmacion" type="password" value={confirmacion} onChange={(e) => setConfirmacion(e.target.value)} required autoComplete="new-password" />
          </div>

          <p className="text-[12px] text-tierra">Guarda bien tu PIN: por ahora no se puede recuperar.</p>

          {error && <Alert variant="destructive">{error}</Alert>}

          <Button type="submit" variant="accent" size="lg" className="mt-1">
            Crear cuenta e ingresar
          </Button>
          <Button type="button" variant="link" onClick={onIrALogin} className="self-center">
            Ya tengo cuenta
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
