<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

/**
 * AuthController
 *
 * Servicio web para gestión de autenticación:
 *  - Registro de nuevos usuarios
 *  - Inicio de sesión
 *  - Cierre de sesión
 *
 * GA7-220501096-AA5-EV01
 */
class AuthController extends Controller
{
    // ─────────────────────────────────────────
    //  REGISTRO
    // ─────────────────────────────────────────

    /**
     * Muestra el formulario de registro.
     */
    public function showRegister()
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Procesa el registro de un nuevo usuario.
     *
     * Validaciones aplicadas:
     *   - name     : requerido, máx. 255 caracteres
     *   - email    : requerido, formato válido, único en la tabla users
     *   - password : requerido, mínimo 8 caracteres, confirmación obligatoria
     */
    public function register(Request $request)
    {
        // --- Validación de campos requeridos ---
        $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => ['required', 'confirmed', Password::min(8)],
        ], [
            // Mensajes de error personalizados en español
            'name.required'      => 'El nombre es obligatorio.',
            'email.required'     => 'El correo electrónico es obligatorio.',
            'email.email'        => 'El correo electrónico no tiene un formato válido.',
            'email.unique'       => 'Este correo ya está registrado.',
            'password.required'  => 'La contraseña es obligatoria.',
            'password.confirmed' => 'Las contraseñas no coinciden.',
            'password.min'       => 'La contraseña debe tener al menos 8 caracteres.',
        ]);

        // --- Creación del usuario (contraseña cifrada con bcrypt) ---
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password), // Cifrado seguro
        ]);

        // --- Autenticación automática tras el registro ---
        Auth::login($user);

        // --- Respuesta exitosa ---
        return redirect()->route('dashboard')
            ->with('success', 'Registro exitoso. ¡Bienvenido, ' . $user->name . '!');
    }

    // ─────────────────────────────────────────
    //  INICIO DE SESIÓN
    // ─────────────────────────────────────────

    /**
     * Muestra el formulario de inicio de sesión.
     */
    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    /**
     * Procesa el inicio de sesión.
     *
     * Valida credenciales (email + password).
     * Si son correctas  → mensaje de autenticación satisfactoria.
     * Si son incorrectas → error en la autenticación.
     */
    public function login(Request $request)
    {
        // --- Validación de campos requeridos ---
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ], [
            'email.required'    => 'El correo electrónico es obligatorio.',
            'email.email'       => 'El correo electrónico no tiene un formato válido.',
            'password.required' => 'La contraseña es obligatoria.',
        ]);

        // --- Intento de autenticación ---
        $credentials = $request->only('email', 'password');

        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            // Autenticación satisfactoria
            $request->session()->regenerate(); // Prevenir fijación de sesión

            return redirect()->route('dashboard')
                ->with('success', 'Autenticación satisfactoria. ¡Bienvenido!');
        }

        // --- Error en la autenticación ---
        return back()->withErrors([
            'email' => 'Error en la autenticación: las credenciales no son correctas.',
        ])->onlyInput('email');
    }

    // ─────────────────────────────────────────
    //  CIERRE DE SESIÓN
    // ─────────────────────────────────────────

    /**
     * Cierra la sesión del usuario autenticado.
     */
    public function logout(Request $request)
    {
        Auth::logout();

        // Invalidar sesión y regenerar token CSRF
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login')
            ->with('success', 'Sesión cerrada correctamente.');
    }

    // ─────────────────────────────────────────
    //  DASHBOARD (ruta protegida de ejemplo)
    // ─────────────────────────────────────────

    /**
     * Panel principal accesible solo para usuarios autenticados.
     */
    public function dashboard()
    {
        return Inertia::render('Dashboard', [
            'user' => Auth::user(),
        ]);
    }
}
