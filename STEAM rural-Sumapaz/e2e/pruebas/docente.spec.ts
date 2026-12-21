import { expect, test, type Page } from '@playwright/test'

const DOCENTE = 'Profe Marina'
const PIN = 'pin-de-prueba-123'

async function crearCuenta(page: Page) {
  await page.goto('/#registro')
  await page.getByLabel('Nombre del docente').fill(DOCENTE)
  await page.getByLabel('PIN o contraseña').fill(PIN)
  await page.getByLabel('Repite el PIN').fill(PIN)
  await page.getByRole('button', { name: 'Crear cuenta e ingresar' }).click()
  await expect(page.getByRole('button', { name: 'Cerrar sesión' })).toBeVisible()
}

async function ingresar(page: Page, pin: string) {
  await page.getByPlaceholder('Ej. Profe María').fill(DOCENTE)
  await page.getByPlaceholder('Ingresa tu clave o PIN').fill(pin)
  await page.getByRole('button', { name: 'Ingresar al Panel' }).click()
}

test('el registro valida el PIN', async ({ page }) => {
  await page.goto('/#registro')
  await page.getByLabel('Nombre del docente').fill(DOCENTE)
  await page.getByLabel('PIN o contraseña').fill(PIN)
  await page.getByLabel('Repite el PIN').fill('otro-pin-distinto')
  await page.getByRole('button', { name: 'Crear cuenta e ingresar' }).click()
  await expect(page.getByText('Los PIN no coinciden.')).toBeVisible()
})

test('sin cuentas, el acceso docente invita a crear una', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Soy docente/ }).click()
  await ingresar(page, PIN)
  await expect(page.getByText('Aún no hay cuentas en este equipo.')).toBeVisible()
})

test('el docente crea un curso, agrega un estudiante y lo encuentra al volver a entrar', async ({ page }) => {
  await crearCuenta(page)

  await expect(page.getByText('Aún no tienes cursos')).toBeVisible()
  await page.getByPlaceholder('Nuevo curso').fill('Grado 5')
  await page.getByRole('button', { name: '+ Curso' }).click()
  await expect(page.getByText('Sin estudiantes en Grado 5')).toBeVisible()

  await page.getByPlaceholder('Ej. Ana María').fill('Ana María')
  await page.getByRole('button', { name: 'Agregar', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Ver detalle de Ana María' })).toBeVisible()
  await expect(page.getByText('1 estudiante', { exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'Cerrar sesión' }).click()
  await expect(page.getByRole('heading', { name: 'Aprender con las manos y el corazón' })).toBeVisible()

  await page.getByRole('button', { name: /Soy docente/ }).click()
  await ingresar(page, 'pin-equivocado')
  await expect(page.getByText('La contraseña o PIN ingresado es incorrecto.')).toBeVisible()

  await ingresar(page, PIN)
  await expect(page.getByRole('button', { name: 'Ver detalle de Ana María' })).toBeVisible()
})

test('la sesión docente no sobrevive a recargar la página', async ({ page }) => {
  await crearCuenta(page)
  await page.reload()
  await expect(page.getByRole('heading', { name: /Acceso docente/i })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Cerrar sesión' })).toHaveCount(0)
})
