import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, LogOut } from 'lucide-react';

export default function Account({ stats }) {
    const { auth, flash } = usePage().props;
    const user = auth.user;

    const profileForm = useForm({
        name: user.name,
        email: user.email,
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const deleteForm = useForm({
        password: '',
    });

    const submitProfile = (e) => {
        e.preventDefault();
        profileForm.put('/account/profile', { preserveScroll: true });
    };

    const submitPassword = (e) => {
        e.preventDefault();
        passwordForm.put('/account/password', {
            preserveScroll: true,
            onSuccess: () => passwordForm.reset(),
        });
    };

    const submitDelete = (e) => {
        e.preventDefault();
        deleteForm.delete('/account', { preserveScroll: true });
    };

    return (
        <div className="min-h-screen bg-[var(--paper)] pb-14">
            <Head title="Pengaturan Akun" />

            <header className="sticky top-0 z-30 border-b border-[var(--rule)] bg-[var(--surface)]/95 backdrop-blur-xs">
                <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <Link
                        href="/"
                        className="focus-ring inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Kembali ke jadwal
                    </Link>

                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="focus-ring inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                    >
                        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        Keluar
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-3xl space-y-5 px-4 pt-6 sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                        <h1 className="text-xl font-semibold text-[var(--ink)]">Pengaturan akun</h1>
                        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                            {stats.courses_count} pelajaran tersimpan
                            {stats.joined_at ? ` · Bergabung ${stats.joined_at}` : ''}
                        </p>
                    </div>
                </div>

                {flash?.status && (
                    <div
                        role="status"
                        className="flex items-center gap-2 rounded-lg border border-[var(--present-border)] bg-[var(--present-bg)] px-4 py-3 text-xs font-semibold text-[var(--present-ink)]"
                    >
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {flash.status}
                    </div>
                )}

                {/* 1. Profil */}
                <section
                    aria-labelledby="profile-heading"
                    className="rounded-lg border border-[var(--rule)] bg-[var(--surface)] p-5"
                >
                    <h2 id="profile-heading" className="text-base font-semibold text-[var(--ink)]">
                        Informasi profil
                    </h2>
                    <form onSubmit={submitProfile} className="mt-4 space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="acc-name"
                                    className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                                >
                                    Nama lengkap
                                </label>
                                <input
                                    id="acc-name"
                                    type="text"
                                    required
                                    value={profileForm.data.name}
                                    onChange={(e) => profileForm.setData('name', e.target.value)}
                                    className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                                />
                                {profileForm.errors.name && (
                                    <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                        {profileForm.errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="acc-email"
                                    className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                                >
                                    Email
                                </label>
                                <input
                                    id="acc-email"
                                    type="email"
                                    required
                                    value={profileForm.data.email}
                                    onChange={(e) => profileForm.setData('email', e.target.value)}
                                    className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                                />
                                {profileForm.errors.email && (
                                    <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                        {profileForm.errors.email}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={profileForm.processing}
                                className="focus-ring min-h-10 cursor-pointer rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
                            >
                                {profileForm.processing ? 'Menyimpan...' : 'Simpan profil'}
                            </button>
                        </div>
                    </form>
                </section>

                {/* 2. Kata sandi */}
                <section
                    aria-labelledby="password-heading"
                    className="rounded-lg border border-[var(--rule)] bg-[var(--surface)] p-5"
                >
                    <h2 id="password-heading" className="text-base font-semibold text-[var(--ink)]">
                        Ubah kata sandi
                    </h2>
                    <form onSubmit={submitPassword} className="mt-4 space-y-4">
                        <div>
                            <label
                                htmlFor="acc-curr-pass"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Kata sandi saat ini
                            </label>
                            <input
                                id="acc-curr-pass"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={passwordForm.data.current_password}
                                onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:max-w-sm sm:text-sm"
                            />
                            {passwordForm.errors.current_password && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {passwordForm.errors.current_password}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="acc-new-pass"
                                    className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                                >
                                    Kata sandi baru
                                </label>
                                <input
                                    id="acc-new-pass"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    minLength={8}
                                    value={passwordForm.data.password}
                                    onChange={(e) => passwordForm.setData('password', e.target.value)}
                                    className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                                />
                                {passwordForm.errors.password && (
                                    <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                        {passwordForm.errors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="acc-confirm-pass"
                                    className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                                >
                                    Ulangi kata sandi baru
                                </label>
                                <input
                                    id="acc-confirm-pass"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    value={passwordForm.data.password_confirmation}
                                    onChange={(e) =>
                                        passwordForm.setData('password_confirmation', e.target.value)
                                    }
                                    className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={passwordForm.processing}
                                className="focus-ring min-h-10 cursor-pointer rounded-md bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-60"
                            >
                                {passwordForm.processing ? 'Memperbarui...' : 'Perbarui kata sandi'}
                            </button>
                        </div>
                    </form>
                </section>

                {/* 3. Hapus akun */}
                <section
                    aria-labelledby="danger-heading"
                    className="rounded-lg border border-[var(--absent-border)] bg-[var(--surface)] p-5"
                >
                    <h2 id="danger-heading" className="text-base font-semibold text-[var(--absent-ink)]">
                        Hapus akun permanen
                    </h2>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        Seluruh jadwal pelajaran dan riwayat absensi milik akun ini akan dihapus permanen
                        dan tidak bisa dikembalikan.
                    </p>

                    <form onSubmit={submitDelete} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                        <div className="flex-1">
                            <label
                                htmlFor="acc-delete-pass"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Konfirmasi kata sandi
                            </label>
                            <input
                                id="acc-delete-pass"
                                type="password"
                                required
                                value={deleteForm.data.password}
                                onChange={(e) => deleteForm.setData('password', e.target.value)}
                                placeholder="Masukkan kata sandi saat ini"
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {deleteForm.errors.password && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {deleteForm.errors.password}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={deleteForm.processing}
                            className="focus-ring min-h-10 shrink-0 cursor-pointer rounded-md bg-[var(--absent-ink)] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-60"
                        >
                            {deleteForm.processing ? 'Menghapus...' : 'Hapus akun'}
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}