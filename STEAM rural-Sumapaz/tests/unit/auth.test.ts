import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  crearCredencial,
  generarCodigoSincronizacion,
  pinQueCoincide,
  sinCredenciales,
  verificarPin,
} from '../../src/services/auth.ts'

const perfil = { id: 'p1', nombre: 'Profe', created_at: '2026-01-01T00:00:00.000Z' }

test('guarda solo el hash y verifica el PIN', async () => {
  const credencial = await crearCredencial('123456')
  assert.match(credencial.pinHash, /^[0-9a-f]{64}$/)
  assert.ok(!JSON.stringify(credencial).includes('123456'))
  assert.ok(await verificarPin({ ...perfil, ...credencial }, '123456'))
  assert.ok(!(await verificarPin({ ...perfil, ...credencial }, '1234567')))
})

test('un PIN registrado con espacios sigue sirviendo para ingresar', async () => {
  const conEspacio = { ...perfil, ...(await crearCredencial('clave12 ')) }
  assert.equal(await pinQueCoincide(conEspacio, 'clave12 '), 'clave12 ')
  assert.equal(await pinQueCoincide(conEspacio, 'clave12'), null)

  const sinEspacio = { ...perfil, ...(await crearCredencial('clave12')) }
  assert.equal(await pinQueCoincide(sinEspacio, ' clave12 '), 'clave12')
  assert.equal(await pinQueCoincide(sinEspacio, 'otra'), null)
})

test('perfiles antiguos con PIN en texto plano', async () => {
  assert.equal(await pinQueCoincide({ ...perfil, pin: '654321' }, '654321'), '654321')
  assert.equal(await pinQueCoincide({ ...perfil, pin: '654321' }, '111111'), null)
})

test('la sesión no guarda datos de acceso', async () => {
  const completo = { ...perfil, pin: 'x', ...(await crearCredencial('123456')) }
  assert.deepEqual(Object.keys(sinCredenciales(completo)).sort(), ['created_at', 'id', 'nombre'])
})

test('el código de sincronización usa el alfabeto sin caracteres confusos', () => {
  const codigos = Array.from({ length: 200 }, generarCodigoSincronizacion)
  for (const c of codigos) assert.match(c, /^[A-HJ-NP-Z2-9]{12}$/)
  assert.equal(new Set(codigos).size, codigos.length)
})
