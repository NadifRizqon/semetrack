import { motion } from 'motion/react';
import { Check, X, AlertTriangle, Plus } from 'lucide-react';

export default function AttendanceMatrix({
    courses,
    pendingCells,
    onToggleCell,
    onAddCourse,
}) {
    if (courses.length === 0) {
        return (
            <section
                id="absensi"
                aria-labelledby="attendance-heading"
                className="rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-6 py-10 text-center"
            >
                <h2 id="attendance-heading" className="text-base font-semibold text-[var(--ink)]">
                    Matriks absensi semester
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    Belum ada mata pelajaran untuk dicatat kehadirannya.
                </p>
                <button
                    type="button"
                    onClick={onAddCourse}
                    className="focus-ring mt-4 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Tambah pelajaran
                </button>
            </section>
        );
    }

    const maxWeeks = Math.max(...courses.map((c) => c.total_weeks));
    const weeks = Array.from({ length: maxWeeks }, (_, i) => i + 1);

    const getNextStatus = (current) => {
        if (!current) return 'PRESENT';
        if (current === 'PRESENT') return 'ABSENT';
        return null;
    };

    const getStatusLabel = (status) => {
        if (status === 'PRESENT') return 'Hadir';
        if (status === 'ABSENT') return 'Tidak hadir';
        return 'Belum diisi';
    };

    return (
        <section
            id="absensi"
            aria-labelledby="attendance-heading"
            className="overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--surface)]"
        >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] px-4 py-3.5 sm:px-5">
                <div>
                    <h2 id="attendance-heading" className="text-base font-semibold text-[var(--ink)]">
                        Matriks absensi semester
                    </h2>
                    <p className="text-xs text-[var(--ink-muted)]">
                        Urutan status sel: kosong (—), hadir (✓), absen (✕)
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-[var(--present-border)] bg-[var(--present-bg)] text-[var(--present-ink)]">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        Hadir
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-[var(--absent-border)] bg-[var(--absent-bg)] text-[var(--absent-ink)]">
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        Absen
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink-muted)]">
                            —
                        </span>
                        Kosong
                    </span>
                </div>
            </div>

            <div className="matrix-scroll overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                    <thead>
                        <tr className="border-b border-[var(--rule)] bg-[var(--surface-muted)] text-xs font-semibold text-[var(--ink-muted)]">
                            <th
                                scope="col"
                                className="sticky left-0 z-20 min-w-[148px] max-w-[168px] border-r border-[var(--rule)] bg-[var(--surface-muted)] px-3.5 py-2.5 sm:min-w-[228px] sm:max-w-[260px] sm:px-5"
                            >
                                Mata pelajaran
                            </th>
                            {weeks.map((w) => (
                                <th
                                    key={w}
                                    scope="col"
                                    className="font-mono-num min-w-[44px] px-1 py-2.5 text-center font-medium"
                                >
                                    M{w}
                                </th>
                            ))}
                            <th
                                scope="col"
                                className="min-w-[126px] border-l border-[var(--rule)] px-3.5 py-2.5 text-right sm:px-4"
                            >
                                Rekap
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[var(--rule)]">
                        {courses.map((course) => {
                            const statusMap = new Map(
                                (course.attendances || []).map((a) => [a.week, a.status])
                            );
                            const presentCount = (course.attendances || []).filter(
                                (a) => a.status === 'PRESENT'
                            ).length;
                            const recordedCount = (course.attendances || []).length;
                            const pct =
                                recordedCount > 0 ? Math.round((presentCount / recordedCount) * 100) : null;
                            const isRisk = pct !== null && pct < 75;

                            return (
                                <tr
                                    key={course.id}
                                    className="group transition-colors hover:bg-[var(--paper)]"
                                >
                                    <th
                                        scope="row"
                                        style={{ borderLeftColor: course.accent_color }}
                                        className="sticky left-0 z-10 min-w-[148px] max-w-[168px] border-r border-l-4 border-r-[var(--rule)] bg-[var(--surface)] px-3 py-2.5 font-normal transition-colors group-hover:bg-[var(--paper)] sm:min-w-[228px] sm:max-w-[260px] sm:px-4"
                                    >
                                        <p className="truncate text-sm font-semibold text-[var(--ink)]">
                                            {course.name}
                                        </p>
                                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-[var(--ink-muted)]">
                                            <span>{course.day}</span>
                                            <span className="font-mono-num">
                                                J{course.period_start}–{course.period_end}
                                            </span>
                                            <span className="font-mono-num hidden sm:inline">
                                                {course.time_start}
                                            </span>
                                        </div>
                                    </th>

                                    {weeks.map((w) => {
                                        const outOfRange = w > course.total_weeks;
                                        const status = statusMap.get(w);
                                        const cellKey = `${course.id}-${w}`;
                                        const isPending = pendingCells.has(cellKey);

                                        if (outOfRange) {
                                            return (
                                                <td
                                                    key={w}
                                                    className="bg-[var(--surface-muted)]/60 px-1 py-2 text-center"
                                                >
                                                    <span
                                                        className="font-mono-num text-xs text-[var(--rule-strong)] select-none"
                                                        aria-label={`Tidak terjadwal pada minggu ${w}`}
                                                    >
                                                        /
                                                    </span>
                                                </td>
                                            );
                                        }

                                        return (
                                            <td key={w} className="px-1 py-2 text-center">
                                                <motion.button
                                                    type="button"
                                                    whileTap={{ scale: 0.88 }}
                                                    transition={{ type: 'spring', stiffness: 520, damping: 28 }}
                                                    disabled={isPending}
                                                    aria-busy={isPending}
                                                    onClick={() =>
                                                        onToggleCell(course.id, w, getNextStatus(status))
                                                    }
                                                    aria-label={`${course.name}, Minggu ${w}: ${getStatusLabel(status)}`}
                                                    className={`focus-ring mx-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border text-xs font-semibold transition-colors disabled:opacity-60 ${
                                                        status === 'PRESENT'
                                                            ? 'border-[var(--present-border)] bg-[var(--present-bg)] text-[var(--present-ink)] hover:brightness-95'
                                                            : status === 'ABSENT'
                                                              ? 'border-[var(--absent-border)] bg-[var(--absent-bg)] text-[var(--absent-ink)] hover:brightness-95'
                                                              : 'border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                                                    }`}
                                                >
                                                    {status === 'PRESENT' ? (
                                                        <Check className="h-4 w-4" aria-hidden="true" />
                                                    ) : status === 'ABSENT' ? (
                                                        <X className="h-4 w-4" aria-hidden="true" />
                                                    ) : (
                                                        <span aria-hidden="true">—</span>
                                                    )}
                                                </motion.button>
                                            </td>
                                        );
                                    })}

                                    <td className="border-l border-[var(--rule)] px-3.5 py-2.5 text-right sm:px-4">
                                        <div className="font-mono-num text-sm font-semibold text-[var(--ink)]">
                                            {presentCount}/{course.total_weeks}
                                        </div>
                                        {pct === null ? (
                                            <p className="text-xs text-[var(--ink-muted)]">—</p>
                                        ) : isRisk ? (
                                            <span className="mt-0.5 inline-flex items-center gap-1 rounded-md border border-[var(--warn-border)] bg-[var(--warn-bg)] px-1.5 py-0.5 text-xs font-semibold text-[var(--warn-ink)]">
                                                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                                                <span className="font-mono-num">{pct}%</span> Rawan
                                            </span>
                                        ) : (
                                            <p className="font-mono-num text-xs text-[var(--present-ink)]">
                                                {pct}% hadir
                                            </p>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );
}