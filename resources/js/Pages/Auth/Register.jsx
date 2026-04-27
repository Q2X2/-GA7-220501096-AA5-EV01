/**
 * Página de Registro
 *
 * Componente React para registrar nuevos usuarios.
 * Envía al endpoint POST /register mediante Inertia.
 *
 * Validaciones: email único, contraseña mínimo 8 chars, confirmación.
 * GA7-220501096-AA5-EV01
 */

import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';

export default function Register() {
    // Estado del formulario manejado por Inertia
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    /**
     * Envía el formulario al endpoint /register (POST).
     * Inertia redirige automáticamente si el servidor responde con redirect().
     */
    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Registro de Usuario" />

            <div style={styles.container}>
                <div style={styles.card}>
                    <h1 style={styles.title}>Crear Cuenta</h1>
                    <p style={styles.subtitle}>Servicio Web — Registro de Usuario</p>

                    <form onSubmit={handleSubmit} style={styles.form}>

                        {/* Campo Nombre */}
                        <div style={styles.field}>
                            <label style={styles.label}>Nombre Completo</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                style={styles.input}
                                placeholder="Tu nombre"
                                required
                            />
                            {errors.name && <span style={styles.error}>❌ {errors.name}</span>}
                        </div>

                        {/* Campo Email — se valida unicidad en el servidor */}
                        <div style={styles.field}>
                            <label style={styles.label}>Correo Electrónico</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                style={styles.input}
                                placeholder="usuario@correo.com"
                                required
                            />
                            {errors.email && <span style={styles.error}>❌ {errors.email}</span>}
                        </div>

                        {/* Campo Contraseña — mínimo 8 caracteres */}
                        <div style={styles.field}>
                            <label style={styles.label}>Contraseña</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                style={styles.input}
                                placeholder="Mínimo 8 caracteres"
                                required
                            />
                            {errors.password && <span style={styles.error}>❌ {errors.password}</span>}
                        </div>

                        {/* Confirmación de Contraseña */}
                        <div style={styles.field}>
                            <label style={styles.label}>Confirmar Contraseña</label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={e => setData('password_confirmation', e.target.value)}
                                style={styles.input}
                                placeholder="Repite tu contraseña"
                                required
                            />
                        </div>

                        {/* Botón de envío */}
                        <button
                            type="submit"
                            disabled={processing}
                            style={styles.button}
                        >
                            {processing ? 'Registrando...' : 'Registrarse'}
                        </button>
                    </form>

                    {/* Enlace a login */}
                    <p style={styles.linkText}>
                        ¿Ya tienes cuenta?{' '}
                        <Link href="/login" style={styles.link}>
                            Inicia sesión
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}

// ─── Estilos ──────────────────────────────────────────────────────────────────
const styles = {
    container: {
        minHeight: '100vh', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#f3f4f6', fontFamily: 'sans-serif',
    },
    card: {
        background: '#fff', borderRadius: 12, padding: '40px 48px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.1)', width: '100%', maxWidth: 420,
    },
    title:    { margin: 0, fontSize: 26, color: '#1e293b' },
    subtitle: { margin: '4px 0 24px', color: '#64748b', fontSize: 14 },
    form:     { display: 'flex', flexDirection: 'column', gap: 16 },
    field:    { display: 'flex', flexDirection: 'column', gap: 4 },
    label:    { fontWeight: 600, fontSize: 14, color: '#374151' },
    input: {
        padding: '10px 12px', borderRadius: 8, fontSize: 14,
        border: '1.5px solid #d1d5db', outline: 'none',
    },
    error:  { color: '#dc2626', fontSize: 13 },
    button: {
        marginTop: 8, padding: '12px', borderRadius: 8, border: 'none',
        background: '#16a34a', color: '#fff', fontWeight: 700,
        fontSize: 15, cursor: 'pointer',
    },
    linkText: { textAlign: 'center', marginTop: 20, fontSize: 14, color: '#64748b' },
    link:     { color: '#2563eb', textDecoration: 'none', fontWeight: 600 },
};
