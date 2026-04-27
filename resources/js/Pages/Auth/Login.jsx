/**
 * Página de Inicio de Sesión
 *
 * Componente React para el servicio web de autenticación.
 * Envía las credenciales al endpoint POST /login mediante Inertia.
 *
 * GA7-220501096-AA5-EV01
 */

import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';

export default function Login({ flash }) {
    // useForm maneja el estado del formulario y el envío con Inertia
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    /**
     * Maneja el envío del formulario.
     * Inertia hace POST /login con los datos y gestiona la respuesta.
     */
    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'), // Limpiar contraseña al terminar
        });
    };

    return (
        <>
            <Head title="Iniciar Sesión" />

            <div style={styles.container}>
                <div style={styles.card}>
                    <h1 style={styles.title}>Iniciar Sesión</h1>
                    <p style={styles.subtitle}>Servicio Web de Autenticación</p>

                    {/* Mensaje de éxito (autenticación satisfactoria) */}
                    {flash?.success && (
                        <div style={styles.alertSuccess}>
                            ✅ {flash.success}
                        </div>
                    )}

                    {/* Formulario de login */}
                    <form onSubmit={handleSubmit} style={styles.form}>

                        {/* Campo Email */}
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
                            {/* Error de validación o de autenticación */}
                            {errors.email && (
                                <span style={styles.error}>❌ {errors.email}</span>
                            )}
                        </div>

                        {/* Campo Contraseña */}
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
                            {errors.password && (
                                <span style={styles.error}>❌ {errors.password}</span>
                            )}
                        </div>

                        {/* Recuérdame */}
                        <div style={styles.checkRow}>
                            <input
                                type="checkbox"
                                id="remember"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked)}
                            />
                            <label htmlFor="remember" style={{ marginLeft: 8 }}>
                                Recordarme
                            </label>
                        </div>

                        {/* Botón de envío */}
                        <button
                            type="submit"
                            disabled={processing}
                            style={styles.button}
                        >
                            {processing ? 'Verificando...' : 'Iniciar Sesión'}
                        </button>
                    </form>

                    {/* Enlace al registro */}
                    <p style={styles.linkText}>
                        ¿No tienes cuenta?{' '}
                        <Link href="/register" style={styles.link}>
                            Regístrate aquí
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}

// ─── Estilos en línea ─────────────────────────────────────────────────────────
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
    title:     { margin: 0, fontSize: 26, color: '#1e293b' },
    subtitle:  { margin: '4px 0 24px', color: '#64748b', fontSize: 14 },
    form:      { display: 'flex', flexDirection: 'column', gap: 16 },
    field:     { display: 'flex', flexDirection: 'column', gap: 4 },
    label:     { fontWeight: 600, fontSize: 14, color: '#374151' },
    input: {
        padding: '10px 12px', borderRadius: 8, fontSize: 14,
        border: '1.5px solid #d1d5db', outline: 'none',
    },
    error:     { color: '#dc2626', fontSize: 13 },
    checkRow:  { display: 'flex', alignItems: 'center', fontSize: 14 },
    button: {
        marginTop: 8, padding: '12px', borderRadius: 8, border: 'none',
        background: '#2563eb', color: '#fff', fontWeight: 700,
        fontSize: 15, cursor: 'pointer',
    },
    alertSuccess: {
        background: '#dcfce7', color: '#166534', borderRadius: 8,
        padding: '10px 14px', marginBottom: 16, fontSize: 14,
    },
    linkText:  { textAlign: 'center', marginTop: 20, fontSize: 14, color: '#64748b' },
    link:      { color: '#2563eb', textDecoration: 'none', fontWeight: 600 },
};
