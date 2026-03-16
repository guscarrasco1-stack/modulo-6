# Backend - Gestión de Usuarios con Node.js y Express

## Descripción

Este proyecto corresponde al desarrollo de una aplicación backend utilizando **Node.js y Express** para la gestión de usuarios y datos.
La aplicación permite autenticar usuarios, proteger rutas mediante **JWT**, registrar logs en archivos planos y exponer una **API RESTful**.

El objetivo del proyecto es aplicar los conocimientos adquiridos en los módulos **Node.js, Express, bases de datos y seguridad en APIs**, desarrollando una arquitectura modular y escalable.

---

## Tecnologías Utilizadas

* Node.js (v18 o superior)
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* Bcrypt
* Multer
* Dotenv
* Nodemon

---

## Estructura del Proyecto

backend-proyecto

config/
  db.js

controllers/
  authController.js
  userController.js
  mainController.js

middlewares/
  authMiddleware.js
  logger.js
  uploadMiddleware.js

models/
  User.js

routes/
  authRoutes.js
  userRoutes.js
  mainRoutes.js

public/
  index.html

logs/
  log.txt

uploads/

index.js
package.json
README.md

La estructura modular permite separar responsabilidades en **rutas, controladores, middlewares y modelos**, facilitando el mantenimiento y la escalabilidad del proyecto.

---

## Instalación

### 1. Clonar el repositorio

git clone https://github.com/tu-usuario/backend-proyecto.git

### 2. Entrar al directorio del proyecto

cd backend-proyecto

### 3. Instalar dependencias

npm install

---

## Variables de Entorno

Crear un archivo **.env** en la raíz del proyecto:

PORT=3000
MONGO_URI=mongodb://localhost:27017/backendDB
JWT_SECRET=secretkey

---

## Ejecución del Proyecto

### Modo desarrollo

npm run dev

### Modo producción

npm start

El servidor se ejecutará en:

http://localhost:3000

---

## Rutas Públicas

GET /

Devuelve la página principal del servidor.

GET /status

Devuelve el estado del servidor.

Ejemplo de respuesta:

{
"status": "ok",
"message": "Servidor funcionando correctamente"
}

---

## Autenticación

POST /api/auth/register
Permite registrar un nuevo usuario.

POST /api/auth/login
Permite iniciar sesión y obtener un **token JWT**.

---

## Gestión de Usuarios

GET /api/users
Obtiene todos los usuarios.

GET /api/users/:id
Obtiene un usuario por ID.

PUT /api/users/:id
Actualiza los datos de un usuario.

DELETE /api/users/:id
Elimina un usuario.

Estas rutas se encuentran **protegidas mediante autenticación JWT**.

---

## Subida de Archivos

El sistema permite subir archivos (por ejemplo imágenes de usuario) utilizando **Multer**.

Los archivos se almacenan en la carpeta:

uploads/

Se validan:

* tipo de archivo
* tamaño máximo permitido

---

## Registro de Logs

La aplicación registra accesos a rutas en un archivo plano:

logs/log.txt

Ejemplo:

2026-03-16T14:32:10 - GET /
2026-03-16T14:32:12 - GET /status

Esto permite mantener un historial básico de actividad del servidor.

---

## Scripts Disponibles

npm start
Ejecuta el servidor con Node.js.

npm run dev
Ejecuta el servidor con **nodemon** para desarrollo.

---

## Justificación Técnica

El archivo principal del proyecto se nombró **index.js**, siguiendo la convención más utilizada en aplicaciones Node.js para indicar el punto de entrada del servidor.

Se implementó una arquitectura modular basada en **routes, controllers, middlewares y models**, lo que permite separar responsabilidades y facilitar el mantenimiento del código.

Se eligió **MongoDB con Mongoose** por su flexibilidad para trabajar con estructuras de datos dinámicas y su integración eficiente con Node.js.

---


Proyecto desarrollado por:
Gustavo Carrasco

Programa:
Desarrollo de Aplicaciones Full Stack JavaScript Trainee
