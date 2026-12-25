import { useRef, useState, useEffect } from 'react'
import { RegistroFinalActividad } from '../../components/RegistroFinalActividad'
import { Layout } from '../../components/Layout'
import { ArrowLeft, ArrowRight, Check, PartyPopper, Pause, Play } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

type Checkpoint = { id: number; start: number; end: number; label: string }

const CHECKPOINTS: Checkpoint[] = [
  { id: 1, start: 8, end: 10, label: 'Paso 1' },
  { id: 2, start: 10, end: 14, label: 'Paso 2' },
  { id: 3, start: 20, end: 33, label: 'Paso 3' },
  { id: 4, start: 34, end: 46, label: 'Paso 4' },
  { id: 5, start: 47, end: 64, label: 'Paso 5' },
  { id: 6, start: 65, end: 85, label: 'Paso 6' },
  { id: 7, start: 86, end: 99, label: 'Paso 7' },
  { id: 8, start: 100, end: 105, label: 'Paso 8' },
  { id: 9, start: 128, end: 152, label: 'Paso 9' },
  { id: 10, start: 153, end: 178, label: 'Paso 10' },
  { id: 11, start: 179, end: 185, label: 'Paso 11' },
  { id: 12, start: 188, end: 189, label: 'Paso 12' },
  { id: 13, start: 190, end: 237, label: 'Paso 13' },
  { id: 14, start: 239, end: 279, label: 'Paso 14' },
  { id: 15, start: 280, end: 291, label: 'Paso 15' },
  { id: 16, start: 292, end: 326, label: 'Paso 16' },
  { id: 17, start: 327, end: 358, label: 'Paso 17' },
  { id: 18, start: 359, end: 391, label: 'Paso 18' },
  { id: 19, start: 392, end: 408, label: 'Paso 19' },
  { id: 20, start: 428, end: 435, label: 'Paso 20' },
]

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

export function MolinoCasa({ onBack }: { onBack: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [idx, setIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [completado, setCompletado] = useState(false)
  const cp = CHECKPOINTS[idx]
  const total = CHECKPOINTS.length

  // El servidor interno de la app no permite saltar a partes aún no descargadas del video:
  // el salto se ignoraba si el paso no había terminado. Con el video completo en memoria,
  // cualquier punto es alcanzable.
  const [videoSrc, setVideoSrc] = useState<string>()
  useEffect(() => {
    const url = `${import.meta.env.BASE_URL}videos/molino-casa.mp4`
    let cancelado = false
    let objectUrl: string | undefined
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.blob()
      })
      .then((blob) => {
        if (cancelado) return
        objectUrl = URL.createObjectURL(blob)
        setVideoSrc(objectUrl)
      })
      .catch(() => {
        if (!cancelado) setVideoSrc(url)
      })
    return () => {
      cancelado = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v || !videoSrc) return
    const irAlPaso = () => {
      v.currentTime = cp.start
      v.play().catch(() => {})
    }
    if (v.readyState >= HTMLMediaElement.HAVE_METADATA) {
      irAlPaso()
      return
    }
    v.addEventListener('loadedmetadata', irAlPaso, { once: true })
    return () => v.removeEventListener('loadedmetadata', irAlPaso)
  }, [idx, videoSrc])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onTimeUpdate = () => {
      if (v.currentTime >= cp.end - 0.15) {
        v.pause()
        setIsPlaying(false)
      }
    }
    v.addEventListener('timeupdate', onTimeUpdate)
    return () => v.removeEventListener('timeupdate', onTimeUpdate)
  }, [cp])

  const goPrev = () => {
    if (idx > 0) setIdx(idx - 1)
  }
  const goNext = () => {
    if (idx < total - 1) setIdx(idx + 1)
  }
  const handlePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.currentTime < cp.start || v.currentTime >= cp.end) v.currentTime = cp.start
    v.play().catch(() => {})
  }

  const handlePause = () => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    setIsPlaying(false)
  }

  return (
    <Layout title="Molino + Casa" onBack={onBack}>
      <Card className="overflow-hidden recorte-calmo">
        <div className="px-5 pt-5 pb-3 flex items-center justify-between">
          <Badge variant="accent" className="sticker inline-flex text-[15px]">
            Paso {cp.id} de {total}
          </Badge>
          <span className="text-[13px] font-medium text-tierra tabular-nums">
            {formatTime(cp.start)} a {formatTime(cp.end)}
          </span>
        </div>

        <div className="px-5">
          <Progress value={((idx + 1) / total) * 100} className="h-2" aria-label="Progreso del molino" />
        </div>

        <div className="p-5">
          <div className="aspect-video w-full max-w-[calc(52vh*16/9)] mx-auto bg-black rounded-2xl overflow-hidden relative border border-border">
            <video
              ref={videoRef}
              src={videoSrc}
              poster={`${import.meta.env.BASE_URL}videos/Portada.png`}
              preload="metadata"
              playsInline
              className="w-full h-full object-contain bg-black"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          </div>
          <p className="text-center text-[14px] font-semibold text-moss mt-3">{cp.label}</p>

          <div className="flex gap-2 justify-center mt-4">
            <Button variant="outline" onClick={goPrev} disabled={idx === 0}>
              <ArrowLeft aria-hidden="true" />
              Anterior
            </Button>
            {isPlaying ? (
              <Button variant="outline" onClick={handlePause}>
                <Pause aria-hidden="true" />
                Pausar
              </Button>
            ) : (
              <Button variant="outline" onClick={handlePlay}>
                <Play aria-hidden="true" />
                Reproducir
              </Button>
            )}
            {idx === total - 1 ? (
              completado ? (
                <Badge variant="secondary" className="h-10 px-5 text-[13px]">
                  <Check aria-hidden="true" />
                  Completado
                </Badge>
              ) : (
                <Button
                  onClick={() => {
                    setCompletado(true)
                    const v = videoRef.current
                    if (v) v.pause()
                  }}
                >
                  Completar
                </Button>
              )
            ) : (
              <Button onClick={goNext}>
                Siguiente
                <ArrowRight aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </Card>

      {completado && (
        <Card className="p-6 mt-6 text-center recorte-calmo cinta-esquinas">
          <PartyPopper className="size-8 text-terracota mx-auto mb-2" aria-hidden="true" />
          <h3 className="font-display font-bold text-[18px] text-ink">¡Molino y casa terminados!</h3>
          <p className="text-[13px] text-tierra mt-2">Así debe quedar tu proyecto:</p>
          <img src={`${import.meta.env.BASE_URL}videos/Portada.png`} alt="Molino y casa terminados - referencia final" className="w-full max-w-sm mx-auto mt-4 rounded-2xl border border-border object-contain" />
          <RegistroFinalActividad actividadId="molino-casa" totalPasos={total} />
        </Card>
      )}

      <p className="text-center text-[13px] text-tierra mt-4">Video se pausa automáticamente al final del paso. Usa Reproducir para verlo de nuevo.</p>
    </Layout>
  )
}
