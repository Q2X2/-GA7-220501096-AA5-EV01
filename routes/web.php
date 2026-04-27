<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas Web — Servicio de Autenticación
| GA7-220501096-AA5-EV01
|--------------------------------------------------------------------------
|
| Aquí se definen las rutas del servicio web para:
|   1. Registro de nuevos usuarios
|   2. Inicio de sesión
|   3. Cierre de sesión
|   4. Panel protegido (requiere autenticación)
|
*/

// ─── Ruta raíz: redirige al login ───────────────────────────────────────────
Route::get('/', fn () => redirect()->route('login'));

// ─── Rutas de REGISTRO ────────────────────────────────────────────────────────
Route::middleware('guest')->group(function () {
    // Mostrar formulario de registro
    Route::get('/register', [AuthController::class, 'showRegister'])
        ->name('register');

    // Procesar datos del formulario de registro (POST)
    Route::post('/register', [AuthController::class, 'register']);

    // Mostrar formulario de inicio de sesión
    Route::get('/login', [AuthController::class, 'showLogin'])
        ->name('login');

    // Procesar inicio de sesión (POST)
    Route::post('/login', [AuthController::class, 'login']);
});

// ─── Rutas protegidas (requieren estar autenticado) ──────────────────────────
Route::middleware('auth')->group(function () {
    // Panel principal
    Route::get('/dashboard', [AuthController::class, 'dashboard'])
        ->name('dashboard');

    // Cerrar sesión (POST por seguridad)
    Route::post('/logout', [AuthController::class, 'logout'])
        ->name('logout');
});
