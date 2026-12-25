import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cifrarTexto, descifrarSobre, esSobreCifrado, normalizarCodigo, tokenDeAcceso } from '../../src/services/cifrado.ts'

test('cifra y descifra con la misma clave', async () => {
  const sobre = JSON.parse(await cifrarTexto('{"estudiantes":[]}', 'K7PM2XQ9R4TW'))
  assert.ok(esSobreCifrado(sobre))
  assert.ok(!sobre.datos.includes('estudiantes'))
  assert.equal(await descifrarSobre(sobre, 'K7PM2XQ9R4TW'), '{"estudiantes":[]}')
})

test('rechaza una clave incorrecta o datos alterados', async () => {
  const sobre = JSON.parse(await cifrarTexto('hola', 'clave-correcta'))
  await assert.rejects(descifrarSobre(sobre, 'otra-clave'), /incorrecta o los datos/)
  const alterado = { ...sobre, datos: sobre.datos.slice(0, -4) + 'AAAA' }
  await assert.rejects(descifrarSobre(alterado, 'clave-correcta'), /incorrecta o los datos/)
})

test('no acepta iteraciones fuera de rango', async () => {
  const sobre = JSON.parse(await cifrarTexto('hola', 'clave'))
  for (const iteraciones of [1, 99_999, 50_000_000, 1.5, '210000']) {
    await assert.rejects(descifrarSobre({ ...sobre, iteraciones }, 'clave'), /incorrecta o los datos/)
  }
})

test('el token de acceso no revela el código', async () => {
  const token = await tokenDeAcceso('K7PM2XQ9R4TW')
  assert.match(token, /^[0-9a-f]{64}$/)
  assert.equal(token, await tokenDeAcceso('K7PM2XQ9R4TW'))
  assert.notEqual(token, await tokenDeAcceso('K7PM2XQ9R4TX'))
  assert.ok(!token.includes('K7PM'))
})

test('normaliza el código dictado', () => {
  assert.equal(normalizarCodigo(' k7pm-2xq9 r4tw '), 'K7PM2XQ9R4TW')
})
