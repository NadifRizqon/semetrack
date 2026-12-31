import { useEffect, useMemo, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Download, Plus, AlertCircle, X, User, LogOut } from 'lucide-react';
import SmoothScrollProvider from '../Components/SmoothScrollProvider';
import KpiBento from '../Components/KpiBento';
import AttendanceMatrix from '../Components/AttendanceMatrix';
import ScheduleList from '../Components/ScheduleList';
import CourseModal from '../Components/CourseModal';


export default function Dashboard({ courses: initialCourses = [] }) {
    const { auth } = usePage().props;
    const [courses, setCourses] = useState(initialCourses);
    const [pendingCells, setPendingCells] = useState(() => new Set());
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [errorBanner, setErrorBanner] = useState('');

    useEffect(() => {
        setCourses(initialCourses);
    }, [initialCourses]);

    const stats = useMemo(() => {
        const totalCourses = courses.length;
        const totalSessions = courses.reduce((sum, c) => sum + c.total_weeks, 0);

        let totalRecorded = 0;
        let totalPresent = 0;
        let atRiskCount = 0;

        courses.forEach((c) => {
            const logs = c.attendances || [];
            const present = logs.filter((a) => a.status === 'PRESENT').length;
            totalRecorded += logs.length;
            totalPresent += present;

            if (logs.length > 0 && (present / logs.length) * 100 < 75) {
                atRiskCount += 1;
            }
        });

        const avgAttendance =
            totalRecorded > 0 ? Math.round((totalPresent / totalRecorded) * 100) : null;

        return { totalCourses, totalSessions, totalRecorded, avgAttendance, atRiskCount };
    }, [courses]);

    const openAddModal = () => {
        setEditingCourse(null);
        setModalOpen(true);
    };

    const openEditModal = (course) => {
        setEditingCourse(course);
        setModalOpen(true);
    };

    const handleDeleteCourse = (id) => {
        setErrorBanner('');
        router.delete(`/courses/${id}`, {
            preserveScroll: true,
            onError: () =>
                setErrorBanner('Gagal menghapus pelajaran karena gangguan server. Coba klik Hapus lagi.'),
        });
    };

    // Helper murni untuk mengubah status 1 sel spesifik tanpa mengganggu sel lain
    const applyCellStatus = (list, courseId, week, status) =>
        list.map((c) => {
            if (c.id !== courseId) return c;
            const rest = (c.attendances || []).filter((a) => a.week !== week);
            return {
                ...c,
                attendances: status
                    ? [...rest, { week, status }].sort((a, b) => a.week - b.week)
                    : rest,
            };
        });

    // Optimistic update + atomic per-cell rollback jika request gagal
    const handleToggleCell = async (courseId, week, nextStatus) => {
        const cellKey = `${courseId}-${week}`;
        const targetCourse = courses.find((c) => c.id === courseId);
        const prevStatus =
            (targetCourse?.attendances || []).find((a) => a.week === week)?.status ?? null;

        setErrorBanner('');
        setCourses((prev) => applyCellStatus(prev, courseId, week, nextStatus));
        setPendingCells((prev) => {
            const next = new Set(prev);
            next.add(cellKey);
            return next;
        });

        try {
            await window.axios.put('/attendance', {
                course_id: courseId,
                week,
                status: nextStatus,
            });
        } catch {
            setCourses((prev) => applyCellStatus(prev, courseId, week, prevStatus));
            setErrorBanner(
                `Gagal menyimpan absensi ${targetCourse?.name || 'pelajaran'} minggu ke-${week}. Periksa koneksi lalu klik ulang sel tersebut.`
            );
        } finally {
            setPendingCells((prev) => {
                const next = new Set(prev);
                next.delete(cellKey);
                return next;
            });
        }
    };

    const handleExportJson = () => {
        const blob = new Blob([JSON.stringify(courses, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `semetrack-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <SmoothScrollProvider>
            <Head title="Jadwal dan Absensi" />

            <div className="min-h-screen pb-14">
                <a
                    href="#konten-utama"
                    className="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--ink)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
                >
                    Lompat ke konten utama
                </a>

                <header className="sticky top-0 z-30 border-b border-[var(--rule)] bg-[var(--surface)]/95 backdrop-blur-xs">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-6">
                            <div>
                                <h1 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                                    SemeTrack
                                </h1>
                                <p className="hidden text-xs text-[var(--ink-muted)] sm:block">
                                    Buku jadwal dan absensi semester
                                </p>
                            </div>

                            <nav aria-label="Navigasi bagian" className="hidden items-center gap-1 md:flex">
                                <a
                                    href="#absensi"
                                    className="focus-ring rounded-md px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                                >
                                    Matriks absensi
                                </a>
                                <a
                                    href="#jadwal"
                                    className="focus-ring rounded-md px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                                >
                                    Jadwal semester
                                </a>
                            </nav>
                        </div>

                        <div className="flex items-center gap-2">
                            <Link
                                href="/account"
                                className="focus-ring inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                            >
                                <User className="h-3.5 w-3.5" aria-hidden="true" />
                                <span className="hidden max-w-[110px] truncate md:inline">
                                    {auth?.user?.name || 'Akun'}
                                </span>
                                <span className="sr-only md:hidden">Pengaturan akun</span>
                            </Link>

                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                aria-label="Keluar dari akun"
                                className="focus-ring inline-flex min-h-10 cursor-pointer items-center justify-center rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-2.5 py-2 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                            >
                                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={handleExportJson}
                                disabled={courses.length === 0}
                                className="focus-ring inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                                <span className="hidden sm:inline">Ekspor JSON</span>
                                <span className="sr-only sm:hidden">Ekspor JSON</span>
                            </button>

                            <button
                                type="button"
                                onClick={openAddModal}
                                className="focus-ring inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                            >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                                Tambah pelajaran
                            </button>
                        </div>
                    </div>
                </header>

                <main
                    id="konten-utama"
                    className="mx-auto max-w-7xl space-y-5 px-4 pt-5 sm:px-6 lg:px-8"
                >
                    {errorBanner && (
                        <div
                            role="alert"
                            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--absent-border)] bg-[var(--absent-bg)] px-4 py-3 text-xs font-semibold text-[var(--absent-ink)]"
                        >
                            <span className="flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                                {errorBanner}
                            </span>
                            <button
                                type="button"
                                onClick={() => setErrorBanner('')}
                                aria-label="Tutup pesan error"
                                className="focus-ring inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-white/60"
                            >
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </div>
                    )}

                    <KpiBento {...stats} />

                    <AttendanceMatrix
                        courses={courses}
                        pendingCells={pendingCells}
                        onToggleCell={handleToggleCell}
                        onAddCourse={openAddModal}
                    />

                    <ScheduleList
                        courses={courses}
                        onAdd={openAddModal}
                        onEdit={openEditModal}
                        onDelete={handleDeleteCourse}
                    />
                </main>
            </div>

            <CourseModal
                isOpen={modalOpen}
                course={editingCourse}
                onClose={() => setModalOpen(false)}
            />
        </SmoothScrollProvider>
    );
}