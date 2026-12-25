/** Día actual según el reloj del equipo, en formato YYYY-MM-DD. */
export function fechaLocal(fecha = new Date()): string {
  const dos = (n: number) => String(n).padStart(2, '0')
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`
}

/** Las fechas sin hora (YYYY-MM-DD) se leen como día local, no como medianoche UTC. */
export function leerFecha(valor: string): Date {
  return /^\d{4}-\d{2}-\d{2}$/.test(valor) ? new Date(`${valor}T12:00:00`) : new Date(valor)
}
