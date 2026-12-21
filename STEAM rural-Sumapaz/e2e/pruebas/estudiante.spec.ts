import { expect, test } from '@playwright/test'

test('la portada ofrece las entradas de estudiante y docente', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Aprender con las manos y el corazón' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Soy estudiante/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Soy docente/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Historia de Pueblo Soleado/ })).toBeVisible()
})

test('el estudiante completa el origami paso a paso', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Soy estudiante/ }).click()
  await page.getByText('Origami Conejo').click()

  await expect(page.getByText('Paso 1 de 11')).toBeVisible()
  const imagen = page.getByRole('img', { name: 'Paso 1' })
  await expect(imagen).toBeVisible()
  expect(await imagen.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  await expect(page.getByRole('button', { name: '← Anterior' })).toBeDisabled()

  for (let paso = 2; paso <= 11; paso++) {
    await page.getByRole('button', { name: 'Siguiente →' }).click()
    await expect(page.getByText(`Paso ${paso} de 11`)).toBeVisible()
  }
  await expect(page.getByText('100%')).toBeVisible()
  await expect(page.getByRole('heading', { name: '¡Muy bien!' })).toBeVisible()

  await page.getByRole('button', { name: 'Completar', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Completado', exact: true })).toBeVisible()
})

test('el botón atrás del navegador vuelve a las actividades', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Soy estudiante/ }).click()
  await page.getByText('Creación de molino + casa').click()
  await expect(page).toHaveURL(/#molino$/)

  await page.goBack()
  await expect(page).toHaveURL(/#estudiante$/)
  await expect(page.getByText('Origami Conejo')).toBeVisible()

  await page.getByRole('button', { name: 'Volver' }).click()
  await expect(page.getByRole('heading', { name: 'Aprender con las manos y el corazón' })).toBeVisible()
})
