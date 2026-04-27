/**
 * Dashboard — Página protegida
 *
 * Solo accesible para usuarios autenticados (middleware 'auth').
 * Muestra el mensaje de autenticación satisfactoria y los datos del usuario.
 *
 * GA7-220501096-AA5-EV01
 */

import React from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Dashboard({ user, flash }) {
    // useForm para el logout (necesita CSRF de Inertia)
    const { post, processing } = useForm();

    const handleLogout = () => {
        post('/logout');
    };

    return (
        <>
            <Head title="Dashboard" />

            <div style={styles.container}>
                <div style={styles.card}>

                    {/* Mensaje de autenticación satisfactoria */}
                    <div style={styles.successBanner}>
                        ✅ Autenticación satisfactoria
                    </div>

                    <h1 style={styles.title}>¡Bienvenido, {user?.name}!</h1>

                    {/* Datos del usuario autenticado */}
                    <div style={styles.infoBox}>
                        <p><strong>Nombre:</strong> {user?.name}</p>
                        <p><strong>Email:</strong>  {user?.email}</p>
                        <p><strong>Registrado:</strong> {user?.created_at?.slice(0, 10)}</p>
                    </div>

                    <p style={styles.desc}>
                        Accediste correctamente al servicio web de autenticación.
                        Este panel está protegido por el middleware <code>auth</code> de Laravel.
                    </p>

                    {/* Botón de cerrar sesión */}
                    <button
                        onClick={handleLogout}
                        disabled={processing}
                        style={styles.logoutBtn}
                    >
                        {processing ? 'Cerrando sesión...' : 'Cerrar Sesión'}
                    </button>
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
        backgroundColor: '#f0fdf4', fontFamily: 'sans-serif',
    },
    card: {
        background: '#fff', borderRadius: 12, padding: '40px 48px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.1)', width: '100%', maxWidth: 480,
    },
    successBanner: {
        background: '#dcfce7', color: '#166534', borderRadius: 8,
        padding: '12px 16px', marginBottom: 24, fontWeight: 700, fontSize: 16,
    },
    title:   { margin: '0 0 16px', fontSize: 24, color: '#1e293b' },
    infoBox: {
        background: '#f8fafc', borderRadius: 8, padding: '16px',
        marginBottom: 20, lineHeight: 1.8, fontSize: 14, color: '#374151',
    },
    desc: { fontSize: 14, color: '#64748b', marginBottom: 24 },
    logoutBtn: {
        padding: '12px 24px', borderRadius: 8, border: 'none',
        background: '#dc2626', color: '#fff', fontWeight: 700,
        fontSize: 14, cursor: 'pointer',
    },
};
