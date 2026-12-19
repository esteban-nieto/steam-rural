# STEAM Rural — Sumapaz

Aplicación de escritorio educativa para talleres de robótica creativa con material reciclado en colegios rurales de la Provincia del Sumapaz (Cundinamarca). Funciona sin internet: los datos se guardan en cada equipo y se comparten por red local o con respaldos cifrados.

Desarrollado por Esteban Nieto, estudiante de Ingeniería de Sistemas de la Universidad de Cundinamarca.

## Funciones

- Roles de profesor y estudiante con inicio de sesión.
- Registro de asistencia y de cada actividad del taller.
- Registro de emociones de los estudiantes.
- Sincronización entre equipos en la red local, sin servidor.
- Sección de historia del pueblo.

## Tecnologías

Tauri (Rust), React 19, TypeScript, Vite y Tailwind CSS.

## Código y ejecución

El código está en [`STEAM rural-Sumapaz/`](STEAM%20rural-Sumapaz/). Allí está la guía para desarrollo y para generar el instalador:

```powershell
cd "STEAM rural-Sumapaz"
npm install
npm run tauri:dev
```
