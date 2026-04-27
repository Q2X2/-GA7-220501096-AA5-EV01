<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Migración: Creación de la tabla 'users'
 *
 * Esta tabla almacena los usuarios del servicio de autenticación.
 * Campos: id, name, email (único), password (cifrada), timestamps.
 */
return new class extends Migration
{
    /**
     * Ejecuta la migración (crea la tabla).
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();                               // Clave primaria autoincremental
            $table->string('name');                     // Nombre del usuario
            $table->string('email')->unique();          // Correo único (se usa para login)
            $table->timestamp('email_verified_at')
                  ->nullable();                         // Verificación de correo (opcional)
            $table->string('password');                 // Contraseña cifrada con bcrypt
            $table->rememberToken();                    // Token para "recuérdame"
            $table->timestamps();                       // created_at y updated_at
        });
    }

    /**
     * Revierte la migración (elimina la tabla).
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
