import { useState } from 'react'
import { Layout } from '../../components/Layout'
import { DibujoGrulla } from '../../components/Ilustraciones'
import { RegistroFinalActividad } from '../../components/RegistroFinalActividad'
import { FileText, PartyPopper } from 'lucide-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

const base = import.meta.env.BASE_URL
const PASOS_EJEMPLO = [
  { img: `${base}origami/conejo/Paso%201.jpeg`, desc: 'Rota el papel como aparece en la imagen y visualiza los puntos del papel.' },
  { img: `${base}origami/conejo/Paso%202.jpeg`, desc: 'Dobla por la mitad el papel formando un triángulo.' },
  { img: `${base}origami/conejo/Paso%203.jpeg`, desc: 'Pliega la mitad del triángulo y vuelve a abrirlo para que se marque la línea.' },
  { img: `${base}origami/conejo/Paso%204.jpeg`, desc: 'Dobla por la mitad el triángulo entre L, T y O.' },
  { img: `${base}origami/conejo/Paso%205.jpeg`, desc: 'Haz lo mismo, pero esta vez con el triángulo entre L, T y R.' },
  { img: `${base}origami/conejo/Paso%206.jpeg`, desc: 'Desdobla los triángulos hechos en los pasos 4 y 5.' },
  { img: `${base}origami/conejo/Paso%207.jpeg`, desc: 'Une una punta de T y llévala hasta O.' },
  { img: `${base}origami/conejo/Paso%208.jpeg`, desc: 'Como hiciste en el paso 4, vuelve a doblar el triángulo entre L, T y O.' },
  { img: `${base}origami/conejo/Paso%209.jpeg`, desc: 'Ahora haz lo mismo, pero con el triángulo entre L, T y R.' },
  { img: `${base}origami/conejo/Paso%2010.jpeg`, desc: 'Deberá quedarte en forma de rombo.' },
  { img: `${base}origami/conejo/Paso%2011.jpeg`, desc: 'Ahora dobla ambas esquinas de T hacia adentro formando un bolsillo.' },
]

export function OrigamiDetalle({ onBack }: { onBack: () => void }) {
  const [paso, setPaso] = useState(0)
  const [completados, setCompletados] = useState<Set<number>>(new Set())

  const marcar = () => {
    const n = new Set(completados)
    n.add(paso)
    setCompletados(n)
    if (paso < PASOS_EJEMPLO.length - 1) setPaso(paso + 1)
  }

  const progreso = PASOS_EJEMPLO.length ? Math.round(((paso + 1) / PASOS_EJEMPLO.length) * 100) : 0

  return (
    <Layout title="Origami · Conejo" onBack={onBack}>
      <Card className="overflow-visible recorte-calmo">
        <div className="px-5 pt-5 pb-3 flex items-center justify-between">
          <span className="sticker inline-flex bg-cobre text-white text-[16px]">Paso {paso + 1} de {PASOS_EJEMPLO.length}</span>
          <span className="text-[13px] font-semibold text-tierra">{progreso}%</span>
        </div>
        <div className="px-5">
          <Progress value={progreso} className="h-2" aria-label="Progreso del origami" />
        </div>

        <div className="p-5">
          <div className="h-[45vh] min-h-[220px] max-h-[440px] bg-mist/40 rounded-2xl border border-border flex items-center justify-center overflow-hidden relative tape">
            <img
              src={PASOS_EJEMPLO[paso].img}
              alt={`Paso ${paso + 1}`}
              className="w-full h-full object-contain p-2"
              onError={(e) => {
                ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                ;(e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex'
              }}
            />
            <div className="hidden absolute inset-0 items-center justify-center flex-col gap-2">
              <FileText className="size-10 text-ink/30" aria-hidden="true" />
              <span className="text-[13px] font-semibold text-tierra">Imagen no disponible</span>
            </div>
          </div>

          <p className="text-center font-medium text-[14px] leading-relaxed text-ink mt-4 px-2">{PASOS_EJEMPLO[paso].desc}</p>

          <div className="flex gap-2 justify-center mt-5">
            <Button variant="outline" disabled={paso === 0} onClick={() => setPaso(paso - 1)}>
              <ArrowLeft aria-hidden="true" />
              Anterior
            </Button>
            {paso === PASOS_EJEMPLO.length - 1 ? (
              <Button onClick={marcar} variant={completados.has(paso) ? 'secondary' : 'default'}>
                {completados.has(paso) ? 'Completado' : 'Completar'}
              </Button>
            ) : (
              <Button onClick={() => setPaso(paso + 1)}>
                Siguiente
                <ArrowRight aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </Card>

      {progreso === 100 && (
        <Card className="p-6 mt-6 text-center recorte-calmo cinta-esquinas entra-rebotando">
          <div className="flex items-center justify-center gap-2 mb-2">
            <PartyPopper className="size-8 text-terracota" aria-hidden="true" />
            <DibujoGrulla className="size-16 menea" />
          </div>
          <h3 className="font-display font-extrabold text-[30px] text-ink">¡Muy bien!</h3>
          <p className="text-[14px] leading-relaxed text-ink mt-2">Ahora decóralo como tu animal favorito y podrás llevarlo siempre en tu cuaderno.</p>
          <RegistroFinalActividad actividadId="origami-conejo" totalPasos={PASOS_EJEMPLO.length} />
        </Card>
      )}

      <p className="text-center text-[13px] text-tierra mt-4">Tip del profe: marca cada paso solo cuando tu doblez quede bien definido.</p>
    </Layout>
  )
}
