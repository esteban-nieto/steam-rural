import { useState, useEffect } from 'react'
import { Card } from '../../components/Card'
import { Layout } from '../../components/Layout'
import { obtenerActividadesLocales, type Actividad } from '../../services/db'
import { BannerHistoria } from '../../components/BannerHistoria'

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
    <Layout title="Actividades" onBack={onBack}>
      <div className="max-w-2xl mx-auto mb-8">
        <BannerHistoria
          etiqueta="Historia animada"
          descripcion="Mira en video cómo el molino le dio luz al pueblo."
          onClick={onSelectHistoria}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <Card
          title="Origami Conejo"
          description="Dobla papel y crea un conejo — 11 pasos"
          badge="STEAM"
          meta="11 pasos · Papel reciclado"
          image={`${import.meta.env.BASE_URL}origami/conejo/Portada.jpeg`}
          onClick={onSelectOrigami}
        />
        <Card
          title="Creación de molino + casa"
          description="Construye un molino que enciende la luz de una casa — video por pasos"
          badge="STEAM"
          meta="Video · 20 pasos"
          image={`${import.meta.env.BASE_URL}videos/Portada.png`}
          onClick={onSelectMolino}
        />

        {actividadesExtra.map((act) => (
          <Card
            key={act.id}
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

