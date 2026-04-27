# GA7-220501096-AA5-EV01 — Servicio Web de Autenticación

## Descripción

Servicio web desarrollado con **Laravel 11 + Inertia.js + React** que implementa:

- ✅ **Registro de usuarios** — endpoint `POST /register`
- ✅ **Inicio de sesión** — endpoint `POST /login`
- ✅ **Validaciones** — email, contraseña, campos requeridos
- ✅ **Control de versiones** — repositorio Git con commits descriptivos

## Tecnologías

| Capa       | Tecnología          |
|------------|---------------------|
| Backend    | Laravel 11 (PHP 8.2) |
| Frontend   | React 18 + Inertia.js |
| Base de datos | SQLite (desarrollo) |
| Bundler    | Vite 5              |

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/Q2X2/-GA7-220501096-AA5-EV01.git
cd -GA7-220501096-AA5-EV01

# 2. Instalar dependencias PHP
composer install

# 3. Instalar dependencias JS
npm install

# 4. Configurar entorno
cp .env.example .env
php artisan key:generate

# 5. Crear base de datos y ejecutar migraciones
touch database/database.sqlite
php artisan migrate

# 6. Compilar assets
npm run build

# 7. Iniciar servidor
php artisan serve
```

Abrir navegador en: http://localhost:8000

## Endpoints del Servicio Web

| Método | URL         | Descripción                          |
|--------|-------------|--------------------------------------|
| GET    | /register   | Formulario de registro               |
| POST   | /register   | Crear nuevo usuario                  |
| GET    | /login      | Formulario de inicio de sesión       |
| POST   | /login      | Autenticar usuario                   |
| POST   | /logout     | Cerrar sesión                        |
| GET    | /dashboard  | Panel protegido (requiere auth)      |

## Respuestas del servicio

- **Autenticación satisfactoria** → redirige a `/dashboard` con mensaje de éxito
- **Error en la autenticación** → retorna error `"Las credenciales no son correctas"`

## Estructura del proyecto

```
├── app/Http/Controllers/AuthController.php   ← Lógica principal
├── app/Models/User.php                       ← Modelo de usuario
├── routes/web.php                            ← Definición de rutas
├── database/migrations/                      ← Migración tabla users
└── resources/js/Pages/
    ├── Auth/Login.jsx                        ← Formulario login
    ├── Auth/Register.jsx                     ← Formulario registro
    └── Dashboard.jsx                         ← Panel post-login
```

---
*Evidencia: GA7-220501096-AA5-EV01 | SENA*
