import { useState, useRef, useEffect } from 'react'
import { Layout } from '../../components/Layout'
import { RegistroFinalActividad } from '../../components/RegistroFinalActividad'
import type { Actividad } from '../../services/db'
import { ArrowLeft, ArrowRight, PartyPopper, Wrench } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

interface Props {
  actividad: Actividad
  onBack: () => void
}

export function ActividadDinamica({ actividad, onBack }: Props) {
  const [paso, setPaso] = useState(0)
  const [completados, setCompletados] = useState<Set<number>>(new Set())
  const videoRef = useRef<HTMLVideoElement>(null)

  const pasos = actividad.pasos || []
  const total = actividad.numeroPasos || pasos.length || 1
  const pasoActual = pasos[paso]
  const esVideoSegmentado = actividad.tipoActividad === 'video_segmentado' && !!actividad.videoPrincipal

  // El video se pasa a un blob en memoria: así cualquier punto es alcanzable y el salto al
  // inicio del paso no se pierde (antes se reproducía desde el segundo 0 hasta el fin del paso).
  const [videoSrc, setVideoSrc] = useState<string>()
  useEffect(() => {
    if (!esVideoSegmentado || !actividad.videoPrincipal) return
    let cancelado = false
    let objectUrl: string | undefined
    fetch(actividad.videoPrincipal)
      .then((r) => r.blob())
      .then((blob) => {
        if (cancelado) return
        objectUrl = URL.createObjectURL(blob)
        setVideoSrc(objectUrl)
      })
      .catch(() => {
        if (!cancelado) setVideoSrc(actividad.videoPrincipal)
      })
    return () => {
      cancelado = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [esVideoSegmentado, actividad.videoPrincipal])

  const inicioPaso = pasoActual?.videoStart ?? 0
  const finPaso = pasoActual?.videoEnd

  // Salta al inicio del paso solo cuando el video ya conoce su duración.
  useEffect(() => {
    const v = videoRef.current
    if (!esVideoSegmentado || !v || !videoSrc || !pasoActual) return
    const irAlPaso = () => {
      v.currentTime = inicioPaso
      v.play().catch(() => {})
    }
    if (v.readyState >= HTMLMediaElement.HAVE_METADATA) {
      irAlPaso()
      return
    }
    v.addEventListener('loadedmetadata', irAlPaso, { once: true })
    return () => v.removeEventListener('loadedmetadata', irAlPaso)
  }, [paso, esVideoSegmentado, videoSrc])

  const handleTimeUpdate = () => {
    const v = videoRef.current
    if (!esVideoSegmentado || !v || finPaso === undefined) return
    if (v.currentTime >= finPaso - 0.1) {
      v.pause()
    }
  }

  // Si el estudiante pulsa reproducir fuera del tramo del paso, vuelve a su inicio.
  const handlePlay = () => {
    const v = videoRef.current
    if (!esVideoSegmentado || !v) return
    if (v.currentTime < inicioPaso - 0.25 || (finPaso !== undefined && v.currentTime >= finPaso - 0.1)) {
      v.currentTime = inicioPaso
    }
  }

  const marcarSiguiente = () => {
    const n = new Set(completados)
    n.add(paso)
    setCompletados(n)
    if (paso < total - 1) {
      setPaso(paso + 1)
    }
  }

  const progreso = total > 0 ? Math.round(((paso + 1) / total) * 100) : 0

  return (
    <Layout title={actividad.nombre} onBack={onBack}>
      <Card className="overflow-hidden recorte-calmo">
        <div className="px-5 pt-5 pb-3 flex items-center justify-between">
          <Badge variant="accent" className="sticker inline-flex text-[15px]">
            Paso {paso + 1} de {total}
          </Badge>
          <span className="text-[13px] font-semibold text-tierra">{progreso}%</span>
        </div>
        <div className="px-5">
          <Progress value={progreso} className="h-2" aria-label="Progreso de la actividad" />
        </div>

        <div className="p-5">
          <div className="h-[45vh] min-h-[220px] max-h-[440px] bg-mist/40 rounded-2xl border border-border flex items-center justify-center overflow-hidden relative">
            {esVideoSegmentado ? (
              <video
                ref={videoRef}
                src={videoSrc}
                controls
                onTimeUpdate={handleTimeUpdate}
                onPlay={handlePlay}
                className="w-full h-full object-contain p-2"
              />
            ) : pasoActual?.multimedia ? (
              pasoActual.tipoMultimedia === 'video' ? (
                <video
                  src={pasoActual.multimedia}
                  controls
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <img
                  src={pasoActual.multimedia}
                  alt={`Paso ${paso + 1}`}
                  className="w-full h-full object-contain p-2"
                />
              )
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 text-tierra">
                <Wrench className="size-10" aria-hidden="true" />
                <span className="text-[13px] font-semibold">Paso interactivo</span>
              </div>
            )}
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-paper border border-border">
            <h3 className="font-display font-bold text-ink text-[17px] mb-1">
              Instrucción del Paso {paso + 1}
            </h3>
            <p className="text-[14px] leading-relaxed text-ink">
              {pasoActual?.texto || 'Sigue las instrucciones del profesor.'}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 mt-5">
            <Button variant="outline" onClick={() => setPaso((p) => Math.max(0, p - 1))} disabled={paso === 0}>
              <ArrowLeft aria-hidden="true" />
              Anterior
            </Button>

            {paso < total - 1 ? (
              <Button onClick={marcarSiguiente} className="flex-1">
                Completar paso y seguir
                <ArrowRight aria-hidden="true" />
              </Button>
            ) : (
              <Alert variant="success" className="flex-1 w-auto text-center font-semibold">
                <PartyPopper aria-hidden="true" />
                ¡Has completado todos los pasos!
              </Alert>
            )}
          </div>

          {paso === total - 1 && (
            <div className="mt-6 pt-5 border-t border-border text-center">
              <RegistroFinalActividad actividadId={actividad.id} totalPasos={total} />
            </div>
          )}
        </div>
      </Card>
    </Layout>
  )
}
