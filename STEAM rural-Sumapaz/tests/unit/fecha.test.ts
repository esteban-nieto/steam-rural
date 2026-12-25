import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fechaLocal, leerFecha } from '../../src/lib/fecha.ts'

process.env.TZ = 'America/Bogota'

test('después de las 7 p. m. sigue siendo el mismo día', () => {
  const nocheEnBogota = new Date('2026-12-26T01:30:00Z')
  assert.equal(nocheEnBogota.toISOString().slice(0, 10), '2026-12-26')
  assert.equal(fechaLocal(nocheEnBogota), '2026-12-25')
})

test('una fecha sin hora no retrocede un día', () => {
  assert.equal(leerFecha('2026-12-25').getDate(), 25)
  assert.equal(fechaLocal(leerFecha('2026-03-01')), '2026-03-01')
  assert.equal(leerFecha('2026-12-25T15:00:00.000Z').toISOString(), '2026-12-25T15:00:00.000Z')
})
