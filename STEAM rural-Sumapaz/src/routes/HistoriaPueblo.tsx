import { useRef, useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { Maximize, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const HISTORIA = {
  titulo: 'El molino que dio luz al pueblo',
  video: 'historia/pueblo-soleado-parte1.mp4',
  poster: 'historia/pueblo-soleado-poster.jpg',
}

export function HistoriaPueblo({ onBack }: { onBack: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [canPlay, setCanPlay] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onCanPlayThrough = () => {
      setCanPlay(true)
      setLoading(false)
    }
    const onWaiting = () => setLoading(true)
    const onPlaying = () => { setIsPlaying(true); setLoading(false) }
    const onPause = () => setIsPlaying(false)
    const onProgress = () => {
      if (v.buffered.length > 0) {
        const bufferedEnd = v.buffered.end(v.buffered.length - 1)
        if (bufferedEnd >= v.duration - 0.5) setCanPlay(true)
      }
    }
    v.addEventListener('canplaythrough', onCanPlayThrough)
    v.addEventListener('waiting', onWaiting)
    v.addEventListener('playing', onPlaying)
    v.addEventListener('pause', onPause)
    v.addEventListener('progress', onProgress)
    if (v.readyState >= 4) { setCanPlay(true); setLoading(false) }
    return () => {
      v.removeEventListener('canplaythrough', onCanPlayThrough)
      v.removeEventListener('waiting', onWaiting)
      v.removeEventListener('playing', onPlaying)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('progress', onProgress)
    }
  }, [])

  const handlePlay = () => {
    const v = videoRef.current
    if (!v || !canPlay) return
    v.play()
  }

  const handleFullscreen = () => {
    const v = videoRef.current as any
    if (!v) return
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else (v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen?.())?.catch?.(() => {})
  }

  return (
    <Layout title="Historia Pueblo Soleado" onBack={onBack}>
      <Card className="overflow-hidden paper-texture">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          <h2 className="font-display font-bold text-[17px] text-ink">{HISTORIA.titulo}</h2>
        </div>

        <div className="p-5">
          <div className="aspect-video w-full max-w-[calc(52vh*16/9)] mx-auto bg-black rounded-2xl overflow-hidden relative border border-border">
            <video
              ref={videoRef}
              src={`${import.meta.env.BASE_URL}${HISTORIA.video}`}
              poster={`${import.meta.env.BASE_URL}${HISTORIA.poster}`}
              preload="auto"
              playsInline
              controls={false}
              className="w-full h-full object-contain bg-black"
            />
            {loading && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 border-3 border-white/20 border-t-white rounded-full animate-spin" style={{ borderWidth: '3px' }} />
                <p className="text-white text-[12px] font-semibold tracking-wide">Cargando historia...</p>
                <p className="text-white/60 text-[11px]">Se habilitará Reproducir al terminar</p>
              </div>
            )}
            {!loading && !isPlaying && canPlay && (
              <button
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition"
                aria-label="Reproducir historia"
              >
                <span className="size-16 rounded-full bg-white/90 text-paramo flex items-center justify-center shadow-lg">
                  <Play className="size-7 fill-current translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>

          <div className="flex gap-2 justify-center mt-5 flex-wrap">
            <Button onClick={handlePlay} disabled={!canPlay}>
              {canPlay && <Play className="fill-current" aria-hidden="true" />}
              {canPlay ? 'Reproducir' : 'Cargando...'}
            </Button>
            {isPlaying && (
              <Button variant="outline" onClick={() => videoRef.current?.pause()}>
                <Pause aria-hidden="true" />
                Pausar
              </Button>
            )}
            <Button variant="outline" onClick={handleFullscreen} disabled={!canPlay} aria-label="Pantalla completa">
              <Maximize aria-hidden="true" />
              Pantalla completa
            </Button>
          </div>

          {!canPlay && <p className="text-center text-[12px] text-tierra mt-2">El video se está descargando para reproducirse sin cortes offline.</p>}
        </div>
      </Card>
    </Layout>
  )
}
