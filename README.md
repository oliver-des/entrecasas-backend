# EntreCasas · Backend

API de una plataforma de intercambios temporales y gratuitos de viviendas.

## Tecnologías
Node.js, Express, PostgreSQL, pnpm

## Instalación
1. `pnpm install`
2. Crear la base de datos y ejecutar `bbdd/tablas.sql`
3. Copiar `.env.example` como `.env` y completar los campos con tus datos.
4. `pnpm dev`

## Endpoints

| Método | URL | Qué hace |
|---|---|---|
| GET | /roles | Listar roles |
| GET | /usuarios | Listar usuarios (`?activo=true` o `false`) |
| GET | /usuarios/:id | Ver un usuario |
| POST | /usuarios | Crear usuario |
| PATCH | /usuarios/:id | Actualizar usuario |
| PATCH | /usuarios/:id/password | Cambiar contraseña |
| PATCH | /usuarios/:id/activo | Activar o desactivar |
| DELETE | /usuarios/:id | Eliminar |

## Pendiente
- Login con Firebase
- Proteger las rutas de admin