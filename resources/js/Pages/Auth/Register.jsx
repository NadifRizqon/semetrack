import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <div className="flex min-h-screen flex-col justify-center bg-[var(--paper)] px-4 py-10">
            <Head title="Daftar" />

            <main className="mx-auto w-full max-w-md">
                <div className="mb-6">
                    <p className="font-mono-num text-xs font-medium text-[var(--ink-muted)]">
                        SemeTrack
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)]">
                        Buat akun baru
                    </h1>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                        Jadwal dan riwayat absensi tersimpan terpisah untuk akunmu sendiri.
                    </p>
                </div>

                <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label
                                htmlFor="reg-name"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Nama lengkap
                            </label>
                            <input
                                id="reg-name"
                                type="text"
                                autoComplete="name"
                                required
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                aria-invalid={Boolean(errors.name)}
                                placeholder="Contoh: Nadif Pratama"
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="reg-email"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Email
                            </label>
                            <input
                                id="reg-email"
                                type="email"
                                autoComplete="email"
                                required
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                aria-invalid={Boolean(errors.email)}
                                placeholder="nama@email.com"
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="reg-password"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Kata sandi (minimal 8 karakter)
                            </label>
                            <input
                                id="reg-password"
                                type="password"
                                autoComplete="new-password"
                                required
                                minLength={8}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                aria-invalid={Boolean(errors.password)}
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">{errors.password}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="reg-password-confirm"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Ulangi kata sandi
                            </label>
                            <input
                                id="reg-password-confirm"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="focus-ring min-h-10 w-full cursor-pointer rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                        >
                            {processing ? 'Mendaftarkan...' : 'Daftar dan masuk'}
                        </button>
                    </form>

                    <div className="mt-5 border-t border-[var(--rule)] pt-4 text-center text-xs text-[var(--ink-muted)]">
                        Sudah punya akun?{' '}
                        <Link
                            href="/login"
                            className="focus-ring rounded font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
                        >
                            Masuk di sini
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}