import { useState, useEffect } from 'react'
import { Login } from './routes/Auth/Login'
import { Registro } from './routes/Auth/Registro'
import { ProfesorHome } from './routes/Profesor/Home'
import { EstudianteHome } from './routes/Estudiante/Home'
import { OrigamiDetalle } from './routes/Estudiante/Origami'
import { MolinoCasa } from './routes/Estudiante/MolinoCasa'
import { ActividadDinamica } from './routes/Estudiante/ActividadDinamica'
import { HistoriaPueblo } from './routes/HistoriaPueblo'
import { useAppStore } from './stores/app.store'
import type { Actividad } from './services/db'
import { ArrowLeft, ClipboardList, Sprout } from 'lucide-react'
import { BannerHistoria } from '@/components/BannerHistoria'
import { Button } from '@/components/ui/button'
import { Marca } from '@/components/Marca'
import { TarjetaRol } from '@/components/TarjetaRol'

type View =
  | 'selector'
  | 'login'
  | 'registro'
  | 'profesor'
  | 'estudiante'
  | 'origami'
  | 'molino'
  | 'historia'
  | 'actividad_dinamica'

export default function App() {
  const [view, setView] = useState<View>(() => {
    const h = location.hash.replace('#', '') as View
    return ([
      'selector',
      'login',
      'registro',
      'profesor',
      'estudiante',
      'origami',
      'molino',
      'historia',
      'actividad_dinamica',
    ].includes(h)
      ? h
      : 'selector') as View
  })

  const [actividadSeleccionada, setActividadSeleccionada] = useState<Actividad | null>(null)
  const usuario = useAppStore((s) => s.usuario)
  const setUsuario = useAppStore((s) => s.setUsuario)

  const pushView = (v: View) => {
    try {
      history.pushState({ view: v }, '', `#${v}`)
    } catch {}
    setView(v)
  }

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const h = location.hash.replace('#', '')
      const v = (e.state?.view || h || 'selector') as View
      if (
        [
          'selector',
          'login',
          'registro',
          'profesor',
          'estudiante',
          'origami',
          'molino',
          'historia',
          'actividad_dinamica',
        ].includes(v)
      ) {
        setView(v)
      } else if (h === 'ficha' || h === 'rubrica') {
        // Sub-vistas modales dentro de profesor: no alterar view principal
      } else {
        setView('selector')
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (view === 'selector')
    return (
      <div className="min-h-screen bg-paper paper-texture">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav className="h-[56px] flex items-center justify-between gap-2">
            <Marca />
            <Button variant="outline" size="sm" onClick={() => pushView('login')} aria-label="Acceso docente">
              Soy profesor
            </Button>
          </nav>

          <main className="min-h-[calc(100vh-56px)] flex items-center justify-center py-12">
            <div className="w-full max-w-2xl">
              <div className="text-center mb-10">
                <h1 className="font-display font-extrabold text-[38px] sm:text-[52px] text-ink leading-[1.05] mb-3 text-balance">
                  Aprender con las manos y el corazón
                </h1>
                <p className="text-[15px] sm:text-[17px] text-ink/70">
                  Ciencia, tecnología y arte para las escuelas rurales del Sumapaz
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <TarjetaRol
                  titulo="Soy estudiante"
                  descripcion="Hacer origami, construir molinos y explorar actividades"
                  icono={<Sprout aria-hidden="true" />}
                  tono="moss"
                  inclinacion="-rotate-1"
                  onClick={() => pushView('estudiante')}
                />
                <TarjetaRol
                  titulo="Soy docente"
                  descripcion="Evaluar rúbricas, registrar estudiantes y crear actividades"
                  icono={<ClipboardList aria-hidden="true" />}
                  tono="paramo"
                  inclinacion="rotate-1"
                  onClick={() => pushView('login')}
                />
              </div>

              <div className="mt-8">
                <BannerHistoria
                  etiqueta="Video educativo"
                  descripcion="Aprende sobre energía y comunidad con el video animado del pueblo"
                  onClick={() => pushView('historia')}
                />
              </div>
            </div>
          </main>
        </div>
      </div>
    )

  // El panel docente exige sesión, también al entrar por el hash o con "atrás".
  const sesionDocente = usuario.rol === 'profesor' && !!usuario.profesor

  if (view === 'login' || (view === 'profesor' && !sesionDocente))
    return (
      <div className="min-h-screen bg-paper paper-texture flex flex-col items-center justify-center p-4">
        <Button variant="ghost" size="sm" className="mb-4" onClick={() => pushView('selector')}>
          <ArrowLeft aria-hidden="true" />
          Volver al inicio
        </Button>
        <Login onSuccess={() => pushView('profesor')} onRegistrar={() => pushView('registro')} />
      </div>
    )

  if (view === 'registro')
    return (
      <div className="min-h-screen bg-paper paper-texture flex flex-col items-center justify-center p-4">
        <Button variant="ghost" size="sm" className="mb-4" onClick={() => pushView('selector')}>
          <ArrowLeft aria-hidden="true" />
          Volver al inicio
        </Button>
        <Registro onSuccess={() => pushView('profesor')} onIrALogin={() => pushView('login')} />
      </div>
    )

  if (view === 'profesor')
    return (
      <ProfesorHome
        onCerrarSesion={() => {
          setUsuario({ rol: 'login', profesor: undefined })
          pushView('selector')
        }}
      />
    )

  if (view === 'estudiante')
    return (
      <EstudianteHome
        onSelectOrigami={() => pushView('origami')}
        onSelectMolino={() => pushView('molino')}
        onSelectHistoria={() => pushView('historia')}
        onSelectActividadDinamica={(act) => {
          setActividadSeleccionada(act)
          pushView('actividad_dinamica')
        }}
        onBack={() => pushView('selector')}
      />
    )

  if (view === 'actividad_dinamica' && actividadSeleccionada)
    return (
      <ActividadDinamica
        actividad={actividadSeleccionada}
        onBack={() => pushView('estudiante')}
      />
    )

  if (view === 'origami') return <OrigamiDetalle onBack={() => pushView('estudiante')} />
  if (view === 'molino') return <MolinoCasa onBack={() => pushView('estudiante')} />
  if (view === 'historia') return <HistoriaPueblo onBack={() => pushView('estudiante')} />

  return null
}
