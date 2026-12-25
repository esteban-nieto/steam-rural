import { useState, useEffect } from 'react'
import {
  exportarBaseDatosCompleta,
  importarBaseDatosCompleta,
} from '../services/db'
import {
  isTauriEnvironment,
  startP2pHost,
  stopP2pHost,
  receiveP2pData,
} from '../services/tauriBridge'
import { generarCodigoSincronizacion } from '../services/auth'
import { useAppStore } from '../stores/app.store'
import {
  cifrarTexto,
  descifrarSobre,
  esSobreCifrado,
  normalizarCodigo,
  tokenDeAcceso,
} from '../services/cifrado'
import { Download, FolderOpen, Save, Upload, Wifi, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

function resumenImportacion(r: { aplicados: number; conservados: number; eliminados: number }) {
  return `${r.aplicados} registros actualizados, ${r.conservados} más recientes conservados en este equipo y ${r.eliminados} eliminados.`
}

interface ModalP2PSyncProps {
  isOpen: boolean
  onClose: () => void
  onSyncCompletado?: () => void
}

export function ModalP2PSync({ isOpen, onClose, onSyncCompletado }: ModalP2PSyncProps) {
  const profesorId = useAppStore((s) => s.usuario.profesor?.id) as string
  const [tab, setTab] = useState<'emitir' | 'recibir' | 'archivo'>('emitir')
  const [isDesktop, setIsDesktop] = useState(false)

  const [emitPin, setEmitPin] = useState('')
  const [localIp, setLocalIp] = useState('')
  const [servidorActivo, setServidorActivo] = useState(false)
  const [cargandoEmision, setCargandoEmision] = useState(false)
  const [mensajeEmision, setMensajeEmision] = useState('')

  const [targetIp, setTargetIp] = useState('')
  const [recibirPin, setRecibirPin] = useState('')
  const [cargandoRecepcion, setCargandoRecepcion] = useState(false)
  const [errorRecepcion, setErrorRecepcion] = useState('')
  const [exitoRecepcion, setExitoRecepcion] = useState('')

  const [mensajeArchivo, setMensajeArchivo] = useState('')
  const [claveArchivo, setClaveArchivo] = useState('')

  useEffect(() => {
    setIsDesktop(isTauriEnvironment())
    setEmitPin(generarCodigoSincronizacion())
  }, [isOpen])

  // Al cerrar el modal, si el servidor emisor estaba activo, apagarlo
  const handleCerrar = async () => {
    if (servidorActivo && isDesktop) {
      await stopP2pHost().catch(() => {})
      setServidorActivo(false)
    }
    onClose()
  }

  const handleIniciarEmision = async () => {
    setCargandoEmision(true)
    setMensajeEmision('')
    try {
      const data = await exportarBaseDatosCompleta(profesorId)
      const cifrado = await cifrarTexto(JSON.stringify(data), emitPin)
      const ip = await startP2pHost(await tokenDeAcceso(emitPin), cifrado)
      setLocalIp(ip)
      setServidorActivo(true)
      setMensajeEmision('Listo: Esperando conexión desde el otro computador...')
    } catch (err: any) {
      setMensajeEmision(`Error iniciando emisor: ${err?.message || err}`)
    }
    setCargandoEmision(false)
  }

  const handleDetenerEmision = async () => {
    await stopP2pHost().catch(() => {})
    setServidorActivo(false)
    setMensajeEmision('')
  }

  const handleRecibirDatos = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!targetIp.trim() || !recibirPin.trim()) return

    setCargandoRecepcion(true)
    setErrorRecepcion('')
    setExitoRecepcion('')

    try {
      const codigo = normalizarCodigo(recibirPin)
      const sobre = JSON.parse(await receiveP2pData(targetIp.trim(), await tokenDeAcceso(codigo)))
      if (!esSobreCifrado(sobre)) throw new Error('El otro equipo envió datos sin cifrar. Actualiza la app en ambos equipos.')
      const r = await importarBaseDatosCompleta(JSON.parse(await descifrarSobre(sobre, codigo)), profesorId)
      setExitoRecepcion(`¡Datos recibidos! ${resumenImportacion(r)}`)
      if (onSyncCompletado) onSyncCompletado()
    } catch (err: any) {
      setErrorRecepcion(err?.message || String(err))
    }
    setCargandoRecepcion(false)
  }

  const handleExportarArchivo = async () => {
    try {
      if (claveArchivo.length < 8) {
        setMensajeArchivo('Escribe una clave de al menos 8 caracteres para proteger el respaldo.')
        return
      }
      const data = await exportarBaseDatosCompleta(profesorId)
      const cifrado = await cifrarTexto(JSON.stringify(data), claveArchivo)
      const url = URL.createObjectURL(new Blob([cifrado], { type: 'application/json' }))
      const downloadAnchor = document.createElement('a')
      downloadAnchor.href = url
      const fecha = new Date().toISOString().split('T')[0]
      downloadAnchor.setAttribute('download', `respaldo_steam_rural_${fecha}.json`)
      document.body.appendChild(downloadAnchor)
      downloadAnchor.click()
      downloadAnchor.remove()
      setTimeout(() => URL.revokeObjectURL(url), 2000)
      setMensajeArchivo('Respaldo cifrado generado. Sin esta clave no se podrá abrir.')
    } catch {
      setMensajeArchivo('No pudimos crear el archivo de respaldo. Inténtalo otra vez.')
    }
  }

  const handleImportarArchivo = async (file: File) => {
    setMensajeArchivo('')
    try {
      let contenido = JSON.parse(await file.text())
      if (esSobreCifrado(contenido)) {
        if (!claveArchivo) {
          setMensajeArchivo('Este respaldo está cifrado: escribe su clave y vuelve a seleccionarlo.')
          return
        }
        contenido = JSON.parse(await descifrarSobre(contenido, claveArchivo))
      }
      const r = await importarBaseDatosCompleta(contenido, profesorId)
      setMensajeArchivo(`Respaldo importado. ${resumenImportacion(r)}`)
      if (onSyncCompletado) onSyncCompletado()
    } catch (err: any) {
      setMensajeArchivo(
        err instanceof SyntaxError
          ? 'Ese archivo no es un respaldo válido. Elige un archivo .json.'
          : `Error: ${err?.message || 'no se pudo importar el archivo.'}`
      )
    }
  }

  if (!isOpen) return null

  return (
    <Dialog open onOpenChange={(abierto) => !abierto && handleCerrar()}>
      <DialogContent showCloseButton={false} aria-describedby={undefined} className="p-0 gap-0 block bg-white rounded-paper max-w-lg overflow-hidden paper-texture">
        <DialogTitle className="sr-only">Sincronización en el aula</DialogTitle>
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl"><Wifi className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" /></span>
            <div>
              <h3 className="font-display font-bold text-ink text-base">
                Sincronización en el Aula (P2P)
              </h3>
              <p className="text-[13px] text-tierra">
                Pasa tus cursos, notas y actividades a otro computador sin internet
              </p>
            </div>
          </div>
          <button
            onClick={handleCerrar}
            aria-label="Cerrar"
            className="size-11 shrink-0 rounded-full bg-paper hover:bg-mist text-tierra hover:text-ink flex items-center justify-center font-bold"
          >
            <X className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" />
          </button>
        </div>

        <div className="flex border-b border-border bg-paper/50">
          <button
            onClick={() => setTab('emitir')}
            className={`flex-1 min-h-11 px-2 py-2.5 text-sm font-bold transition border-b-2 ${
              tab === 'emitir'
                ? 'border-paramo text-paramo bg-white'
                : 'border-transparent text-tierra hover:text-ink'
            }`}
          >
            <Upload className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" /> Compartir / Emitir
          </button>
          <button
            onClick={() => setTab('recibir')}
            className={`flex-1 min-h-11 px-2 py-2.5 text-sm font-bold transition border-b-2 ${
              tab === 'recibir'
                ? 'border-terracota text-terracota bg-white'
                : 'border-transparent text-tierra hover:text-ink'
            }`}
          >
            <Download className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" /> Recibir en este equipo
          </button>
          <button
            onClick={() => setTab('archivo')}
            className={`flex-1 min-h-11 px-2 py-2.5 text-sm font-bold transition border-b-2 ${
              tab === 'archivo'
                ? 'border-clay text-clay bg-white'
                : 'border-transparent text-tierra hover:text-ink'
            }`}
          >
            <Save className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" /> Archivo / USB
          </button>
        </div>

        <div className="p-6">
          {tab === 'emitir' && (
            <div className="space-y-4">
              <p className="text-xs text-tierra">
                Usa esta opción en el <b>computador que tiene los datos</b> para transferirlos a otra
                máquina conectada al mismo router o WiFi del aula.
              </p>

              {!servidorActivo ? (
                <div className="bg-paper p-5 rounded-2xl border border-border text-center space-y-3">
                  <div className="w-12 h-12 bg-paramo/10 text-paramo rounded-xl flex items-center justify-center mx-auto text-2xl">
                    <Upload className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" />
                  </div>
                  <h4 className="font-display font-bold text-ink text-sm">
                    Preparar emisión de datos
                  </h4>
                  <p className="text-[13px] text-tierra">
                    Se generará un PIN de seguridad temporal para conectar el otro equipo.
                  </p>
                  <Button
                    size="sm"
                    onClick={handleIniciarEmision}
                    disabled={cargandoEmision}
                  >
                    {cargandoEmision ? 'Iniciando servicio...' : 'Iniciar Transmisión en la Sala'}
                  </Button>
                </div>
              ) : (
                <div className="bg-presente-suave border-2 border-presente/30 p-5 rounded-2xl space-y-4 text-center">
                  <div className="inline-block bg-presente text-white text-[13px] font-bold px-3 py-1 rounded-full animate-pulse">
                    ● Transmitiendo en la red local
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-white p-4 rounded-xl border border-presente/30">
                    <div>
                      <span className="block text-[13px] font-bold text-tierra">
                        Dirección IP Local
                      </span>
                      <span className="font-mono text-base font-bold text-ink">
                        {localIp || '192.168.x.x'}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[13px] font-bold text-tierra">
                        PIN de Seguridad
                      </span>
                      <span className="font-mono text-base font-black text-paramo break-all">
                        {emitPin}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-tierra">
                    En el otro computador, entra a <b>"Recibir"</b>, escribe la IP <b>{localIp}</b> y
                    el código <b>{emitPin}</b>. Los datos viajan cifrados; tras 5 intentos
                    incorrectos la transmisión se detiene.
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDetenerEmision}
                  >
                    Detener Transmisión
                  </Button>
                </div>
              )}

              {mensajeEmision && (
                <p className="text-xs text-center text-tierra bg-mist p-2 rounded-lg">
                  {mensajeEmision}
                </p>
              )}
            </div>
          )}

          {tab === 'recibir' && (
            <form onSubmit={handleRecibirDatos} className="space-y-4">
              <p className="text-xs text-tierra">
                Ingresa la <b>Dirección IP</b> y el <b>PIN</b> que muestra el computador que está
                emitiendo los datos.
              </p>

              <div>
                <label className="block text-[13px] font-bold text-tierra mb-1">
                  Dirección IP del equipo emisor *
                </label>
                <Input
                  type="text"
                  value={targetIp}
                  onChange={(e) => setTargetIp(e.target.value)}
                  placeholder="Ej. 192.168.1.50"
                  className="w-full"
                  required
/>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-tierra mb-1">
                  Código de 12 caracteres *
                </label>
                <Input
                  type="text"
                  value={recibirPin}
                  onChange={(e) => setRecibirPin(e.target.value)}
                  placeholder="Ej. K7PM2XQ9R4TW"
                  className="w-full"
                  required
/>
              </div>

              {errorRecepcion && (
                <div className="bg-ausente-suave border border-ausente/30 text-ausente text-xs p-3 rounded-xl font-medium">
                  {errorRecepcion}
                </div>
              )}

              {exitoRecepcion && (
                <div className="bg-presente-suave border border-presente/30 text-presente text-xs p-3 rounded-xl font-bold">
                  {exitoRecepcion}
                </div>
              )}

              <Button
                variant="accent"
                size="sm"
                type="submit"
                disabled={cargandoRecepcion}
                className="w-full"
              >
                {cargandoRecepcion ? 'Conectando y recibiendo datos...' : 'Descargar e Importar Datos'}
              </Button>
            </form>
          )}

          {tab === 'archivo' && (
            <div className="space-y-4">
              <p className="text-xs text-tierra">
                Ideal si no estás conectado a ninguna red WiFi. Puedes guardar un archivo en tu
                memoria USB para pasarlo manualmente a cualquier computador.
              </p>

              <div>
                <label className="block text-[13px] font-bold text-tierra mb-1">
                  Clave del respaldo *
                </label>
                <Input
                  type="password"
                  value={claveArchivo}
                  onChange={(e) => setClaveArchivo(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  autoComplete="off"
                  className="w-full"
/>
                <p className="text-[13px] text-tierra mt-1">
                  El archivo se guarda cifrado. Si olvidas la clave, no se puede recuperar.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-paper p-4 rounded-xl border border-border flex flex-col justify-between gap-3 text-center">
                  <div>
                    <span className="text-2xl block mb-1"><Save className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" /></span>
                    <h5 className="font-display font-bold text-xs text-ink">Exportar a archivo</h5>
                    <p className="text-[13px] text-tierra mt-1">
                      Crea un archivo .json con tus estudiantes, notas y actividades.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    type="button"
                    onClick={handleExportarArchivo}
                  >
                    Descargar Copia
                  </Button>
                </div>

                <div className="bg-paper p-4 rounded-xl border border-border flex flex-col justify-between gap-3 text-center">
                  <div>
                    <span className="text-2xl block mb-1"><FolderOpen className="inline-block w-[1em] h-[1em] align-[-0.125em]" aria-hidden="true" /></span>
                    <h5 className="font-display font-bold text-xs text-ink">Importar de archivo</h5>
                    <p className="text-[13px] text-tierra mt-1">
                      Carga un archivo .json desde tu memoria USB o disco.
                    </p>
                  </div>
                  <label className="cursor-pointer bg-clay text-white font-bold hover:bg-cobre text-xs py-2 px-3 rounded-full transition shadow-sm block">
                    Seleccionar Archivo
                    <input
                      type="file"
                      accept=".json"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleImportarArchivo(file)
                        e.target.value = ''
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {mensajeArchivo && (
                <div className="bg-mist border border-moss/20 text-paramo text-xs p-3 rounded-xl font-bold text-center">
                  {mensajeArchivo}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-paper p-4 border-t border-border flex items-center justify-between text-[13px] text-tierra">
          <span>Modo {isDesktop ? 'Escritorio (Nativo)' : 'Web (Simulador)'}</span>
          <Button
            variant="link"
            size="sm"
            type="button"
            onClick={handleCerrar}
          >
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
