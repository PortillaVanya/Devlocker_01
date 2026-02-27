# DevLocker v1 - API Segura para Snippets de Código

API REST segura para almacenar fragmentos de código con sistema de autenticación JWT y protección de datos a nivel de usuario.

## Características

- 🔐 Autenticación JWT
- 👥 Sistema de usuarios
- 📝 CRUD de snippets
- 🛡️ Muro de privacidad (usuarios solo ven sus snippets)
- ✅ Validación de datos con express-validator
- 🔄 Manejo de errores asíncronos
- 🎯 Middleware global de errores

## Requisitos Previos

- Node.js (v14 o superior)
- MongoDB (local o Atlas)
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/tu-usuario/devlocker.git
cd devlocker
 
## Cómo Levantar el Proyecto

### Desarrollo (sin Docker)
```bash
npm install
npm run dev
```
- API: http://localhost:3000/
- Docs: http://localhost:3000/api-docs/

Variables requeridas en `.env`:
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/devlocker
JWT_SECRET=tu_secreto_seguro
JWT_EXPIRE=7d
```

### Con Docker Compose
- Archivos: [Dockerfile](file:///c:/Users/Usuario/Desktop/Devlocker/Dockerfile) y [docker-compose.yml](file:///c:/Users/Usuario/Desktop/Devlocker/docker-compose.yml)
```bash
docker compose build
docker compose up -d
docker compose ps
```
- API: http://localhost:3000/
- Mongo: `mongodb://mongo:27017/devlocker`

Para bajar y limpiar:
```bash
docker compose down -v
```

### Troubleshooting en Windows
- Asegura que Docker Desktop está iniciado y con permisos.
- Si ves errores de `//./pipe/docker_engine` o “Acceso denegado” en logs:
  - Revisa permisos de `C:\Users\Usuario\AppData\Local\Docker\log\host`
  - Reinicia Docker Desktop como Administrador
  - Verifica con `docker info` y `docker compose ps`

## Documentación API
- Swagger UI: http://localhost:3000/api-docs/
- Especificaciones OpenAPI en YAML:
  - [src/docs/auth.yaml](file:///c:/Users/Usuario/Desktop/Devlocker/src/docs/auth.yaml)
  - [src/docs/snippets.yaml](file:///c:/Users/Usuario/Desktop/Devlocker/src/docs/snippets.yaml)
- Loader/merge de YAML:
  - [src/swagger.js](file:///c:/Users/Usuario/Desktop/Devlocker/src/swagger.js)

## Salud y Rutas Base
- GET / → devuelve `{"message":"DevLocker API v1","status":"active"}`
- Rutas principales:
  - /api/v1/auth (register, login, me)
  - /api/v1/snippets (crear, listar, obtener, actualizar, borrar)
- App:
  - [src/app.js](file:///c:/Users/Usuario/Desktop/Devlocker/src/app.js)

## Postman
- Importa la colección y el entorno:
  - Colección: [docs/DevLocker.postman_collection.json](file:///c:/Users/Usuario/Desktop/Devlocker/docs/DevLocker.postman_collection.json)
  - Entorno: [docs/DevLocker.postman_environment.json](file:///c:/Users/Usuario/Desktop/Devlocker/docs/DevLocker.postman_environment.json)
- Selecciona el entorno “DevLocker Local”.
- Flujo sugerido:
  - Auth/Register → Auth/Login (guarda token automáticamente)
  - Auth/Me → verifica sesión
  - Snippets/Create → captura `snippetId`
  - Snippets/List/Get/Update/Delete

## Prueba de Fuego (QA)
- Script automático: [scripts/qa.js](file:///c:/Users/Usuario/Desktop/Devlocker/scripts/qa.js)
- Ejecutar:
```bash
npm run dev
node scripts/qa.js
```
- Valida:
  - Registro y login de dos usuarios (A y B)
  - Creación de snippet con token de A
  - Intento de borrado con token de B → esperado 401/404 (muro de privacidad)

## Nota sobre Base de Datos
- Entorno local: `MONGODB_URI=mongodb://127.0.0.1:27017/devlocker`
- Docker Compose: la API usa `mongodb://mongo:27017/devlocker`
- Si no hay Mongo disponible, el proyecto intenta usar Mongo en memoria para desarrollo:
  - Paquete: `mongodb-memory-server`
  - Configuración: [config/db.js](file:///c:/Users/Usuario/Desktop/Devlocker/config/db.js)
Taller Elaborado Por: Vanya Catalina Portilla Y Andres Burbano 
