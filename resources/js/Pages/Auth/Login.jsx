import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: true,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    const fillDemoAccount = () => {
        setData({
            email: 'demo@semetrack.test',
            password: 'password123',
            remember: true,
        });
    };

    return (
        <div className="flex min-h-screen flex-col justify-center bg-[var(--paper)] px-4 py-10">
            <Head title="Masuk" />

            <main className="mx-auto w-full max-w-md">
                <div className="mb-6">
                    <p className="font-mono-num text-xs font-medium text-[var(--ink-muted)]">
                        SemeTrack
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)]">
                        Masuk ke buku jadwalmu
                    </h1>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                        Lanjutkan pencatatan jadwal semester dan matriks absensi.
                    </p>
                </div>

                <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label
                                htmlFor="login-email"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Email
                            </label>
                            <input
                                id="login-email"
                                type="email"
                                autoComplete="email"
                                required
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? 'login-email-error' : undefined}
                                placeholder="nama@email.com"
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.email && (
                                <p id="login-email-error" className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="login-password"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Kata sandi
                            </label>
                            <div className="relative">
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? 'login-password-error' : undefined}
                                    className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] py-2 pr-10 pl-3 text-base text-[var(--ink)] sm:text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                                    className="focus-ring absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                                    ) : (
                                        <Eye className="h-4 w-4" aria-hidden="true" />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p
                                    id="login-password-error"
                                    className="mt-1 text-xs text-[var(--absent-ink)]"
                                >
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center justify-between pt-1">
                            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--ink-muted)]">
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="focus-ring h-4 w-4 rounded border-[var(--rule-strong)]"
                                />
                                Ingat sesi saya
                            </label>

                            <button
                                type="button"
                                onClick={fillDemoAccount}
                                className="focus-ring cursor-pointer rounded-md px-2 py-1 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]"
                            >
                                Isi akun demo
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="focus-ring min-h-10 w-full cursor-pointer rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                        >
                            {processing ? 'Memproses...' : 'Masuk'}
                        </button>
                    </form>

                    <div className="mt-5 border-t border-[var(--rule)] pt-4 text-center text-xs text-[var(--ink-muted)]">
                        Belum punya akun?{' '}
                        <Link
                            href="/register"
                            className="focus-ring rounded font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
                        >
                            Buat akun baru
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}