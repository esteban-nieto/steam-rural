import { DibujoLapiz } from '@/components/Ilustraciones'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import { adoptarDatosSinDueno, guardarProfesorLocal, obtenerProfesores } from '../../services/db'
import {
  PIN_MINIMO,
  crearCredencial,
  esperaLogin,
  limpiarFallosLogin,
  pinQueCoincide,
  registrarFalloLogin,
  sinCredenciales,
} from '../../services/auth'
import { useAppStore } from '../../stores/app.store'

export function Login({ onSuccess, onRegistrar }: { onSuccess: () => void; onRegistrar: () => void }) {
  const [identificador, setIdentificador] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const setUsuario = useAppStore((s) => s.setUsuario)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const inputNombre = identificador.trim()
    const inputPin = pin.trim()

    if (!inputNombre) {
      setError('Por favor ingresa tu nombre de usuario o correo.')
      return
    }

    const espera = esperaLogin()
    if (espera > 0) {
      setError(`Demasiados intentos. Espera ${Math.ceil(espera / 1000)} segundos.`)
      return
    }

    const claveCorta = `La contraseña o PIN debe tener al menos ${PIN_MINIMO} caracteres.`
    const profesores = await obtenerProfesores()

    if (profesores.length > 0) {
      const buscado = inputNombre.toLowerCase()
      const profesor = profesores.find(
        (p) => p.nombre?.toLowerCase() === buscado || p.email?.toLowerCase() === buscado
      )

      if (!profesor) {
        registrarFalloLogin()
        setError('El usuario o correo no coincide con ningún profesor registrado en este equipo.')
        return
      }

      const tieneClave = Boolean(profesor.pinHash || profesor.pin)
      if (!tieneClave && inputPin.length < PIN_MINIMO) {
        setError(claveCorta)
        return
      }
      const pinCorrecto = tieneClave ? await pinQueCoincide(profesor, pin) : inputPin
      if (pinCorrecto === null) {
        registrarFalloLogin()
        setError('La contraseña o PIN ingresado es incorrecto.')
        return
      }
      limpiarFallosLogin()

      // Perfiles antiguos: el PIN en texto plano se reemplaza por su hash.
      if (!profesor.pinHash) {
        const { pin: _antiguo, ...resto } = profesor
        await guardarProfesorLocal({ ...resto, ...(await crearCredencial(pinCorrecto)) })
      }

      await adoptarDatosSinDueno(profesor.id)
      setUsuario({
        rol: 'profesor',
        profesor: sinCredenciales(profesor),
      })
      onSuccess()
      return
    }

    setError('Aún no hay cuentas en este equipo. Crea la primera con "Crear cuenta".')
  }

  return (
    <Card className="cinta-esquinas recorte-calmo hoja-cuadricula w-full max-w-sm entra-rebotando">
      <CardHeader className="items-center text-center pt-8">
        <div className="menea size-20 rounded-[45%_55%_50%_50%] bg-[#E6EFE6] border-2 border-paramo flex items-center justify-center mb-2 shadow-[3px_3px_0_var(--paramo)]">
          <DibujoLapiz className="size-14" />
        </div>
        <CardTitle className="text-[28px] font-extrabold">Acceso docente</CardTitle>
        <CardDescription>Ingresa tu usuario o correo y tu contraseña o PIN</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="login-usuario">Usuario o nombre del docente</Label>
            <Input
              id="login-usuario"
              placeholder="Ej. Profe María"
              value={identificador}
              onChange={(e) => setIdentificador(e.target.value)}
              required
              autoComplete="username"
            />
          </div>

          <div>
            <Label htmlFor="login-pin">Contraseña o PIN de acceso</Label>
            <Input
              id="login-pin"
              placeholder="Ingresa tu clave o PIN"
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          {error && <Alert variant="destructive">{error}</Alert>}

          <Button type="submit" size="lg" className="mt-1">
            Ingresar al Panel
          </Button>
          <Button type="button" variant="link" onClick={onRegistrar} className="self-center">
            Crear cuenta
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
