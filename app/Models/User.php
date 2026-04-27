<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

/**
 * Modelo User
 *
 * Representa la entidad "usuario" en la base de datos.
 * Extiende Authenticatable para usar el sistema de auth de Laravel.
 */
class User extends Authenticatable
{
    use HasFactory, Notifiable;

    /**
     * Atributos que se pueden asignar de forma masiva.
     * Solo estos campos son aceptados al hacer User::create([...])
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * Atributos ocultos en la serialización (nunca se exponen en JSON).
     * Protege datos sensibles del usuario.
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Casting de atributos: convierte automáticamente los tipos.
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password'          => 'hashed', // Laravel 10+ hashea automáticamente
    ];
}
