import assert from 'node:assert/strict'
import { test } from 'node:test'
import { escaparHtml } from '../../src/lib/html.ts'

test('un nombre con etiquetas no se convierte en HTML del reporte', () => {
  assert.equal(
    escaparHtml(`<img src=x onerror="alert('x')">`),
    '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;'
  )
  assert.equal(escaparHtml('Ana & Luis'), 'Ana &amp; Luis')
  assert.equal(escaparHtml(undefined), '')
  assert.equal(escaparHtml(3), '3')
})
