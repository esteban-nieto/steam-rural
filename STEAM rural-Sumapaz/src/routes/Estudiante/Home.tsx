import { useState, useEffect } from 'react'
import { Card } from '../../components/Card'
import { Layout } from '../../components/Layout'
import { obtenerActividadesLocales, type Actividad } from '../../services/db'
import { BannerHistoria } from '../../components/BannerHistoria'
import { DibujoGrulla, DibujoHoja } from '../../components/Ilustraciones'

export function EstudianteHome({
  onSelectOrigami,
  onSelectMolino,
  onSelectHistoria,
  onSelectActividadDinamica,
  onBack,
}: {
  onSelectOrigami?: () => void
  onSelectMolino?: () => void
  onSelectHistoria?: () => void
  onSelectActividadDinamica?: (actividad: Actividad) => void
  onBack: () => void
}) {
  const [actividadesExtra, setActividadesExtra] = useState<Actividad[]>([])

  useEffect(() => {
    obtenerActividadesLocales().then(setActividadesExtra)
  }, [])

  return (
    <Layout
      title="Actividades"
      onBack={onBack}
      pestanas={onSelectHistoria ? [{ etiqueta: 'Historia del pueblo', onClick: onSelectHistoria, tono: 'azul' }] : []}
    >
      <div className="flex items-center gap-4 mb-8 max-w-3xl mx-auto">
        <DibujoGrulla className="size-16 sm:size-20 flota" />
        <div>
          <h1 className="font-display font-extrabold text-[32px] sm:text-[44px] leading-[1.05] text-ink">¿Qué creamos hoy?</h1>
          <p className="text-[15px] sm:text-[17px] text-tierra">Escoge una actividad y sigue los pasos con calma.</p>
        </div>
        <DibujoHoja className="size-12 ml-auto hidden sm:block flota [--retraso:600ms]" />
      </div>

      <div className="max-w-3xl mx-auto mb-10">
        <BannerHistoria
          etiqueta="Historia animada"
          descripcion="Mira en video cómo el molino le dio luz al pueblo."
          onClick={onSelectHistoria}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-3xl mx-auto px-2">
        <Card
          title="Origami Conejo"
          description="Dobla papel y crea un conejo — 11 pasos"
          badge="STEAM"
          meta="11 pasos · Papel reciclado"
          image={`${import.meta.env.BASE_URL}origami/conejo/Portada.jpeg`}
          giro={-1.8}
          retraso={80}
          onClick={onSelectOrigami}
        />
        <Card
          title="Creación de molino + casa"
          description="Construye un molino que enciende la luz de una casa — video por pasos"
          badge="STEAM"
          meta="Video · 20 pasos"
          image={`${import.meta.env.BASE_URL}videos/Portada.png`}
          giro={1.5}
          retraso={180}
          onClick={onSelectMolino}
        />

        {actividadesExtra.map((act, i) => (
          <Card
            key={act.id}
            giro={i % 2 ? 1.2 : -1.2}
            retraso={280 + i * 100}
            title={act.nombre}
            description={`Actividad creada por el profesor con ${act.numeroPasos} pasos interactivos.`}
            badge="Personalizada"
            meta={`${act.numeroPasos} pasos · Práctica`}
            image={
              act.portada ||
              act.pasos.find((p) => p.multimedia && p.tipoMultimedia !== 'video')?.multimedia ||
              `${import.meta.env.BASE_URL}origami/conejo/Portada.jpeg`
            }
            onClick={() => onSelectActividadDinamica && onSelectActividadDinamica(act)}
          />
        ))}
      </div>
    </Layout>
  )
}

