import { useEffect, useRef } from 'react';
import { useForm } from '@inertiajs/react';
import { X, AlertTriangle } from 'lucide-react';

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const COLORS = [
    { hex: '#1d4ed8', label: 'Biru kobalt' },
    { hex: '#6d28d9', label: 'Ungu tua' },
    { hex: '#047857', label: 'Hijau hutan' },
    { hex: '#c2410c', label: 'Oranye bata' },
    { hex: '#0e7490', label: 'Biru laut' },
    { hex: '#be185d', label: 'Merah marun' },
    { hex: '#4338ca', label: 'Nila' },
    { hex: '#b45309', label: 'Kuning oker' },
];

export default function CourseModal({ isOpen, course, onClose }) {
    const isEdit = Boolean(course);
    const dialogRef = useRef(null);
    const triggerRef = useRef(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors, transform } = useForm({
        name: '',
        day: 'Senin',
        period_start: '1',
        period_end: '3',
        time_start: '06:30',
        time_end: '09:00',
        room: '',
        lecturer: '',
        total_weeks: '14',
        accent_color: '#1d4ed8',
    });

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            triggerRef.current = document.activeElement;
            clearErrors();

            if (course) {
                setData({
                    name: course.name,
                    day: course.day,
                    period_start: String(course.period_start),
                    period_end: String(course.period_end),
                    time_start: course.time_start,
                    time_end: course.time_end,
                    room: course.room || '',
                    lecturer: course.lecturer || '',
                    total_weeks: String(course.total_weeks),
                    accent_color: course.accent_color || '#1d4ed8',
                });
            } else {
                reset();
            }

            if (!dialog.open) {
                dialog.showModal();
            }
        } else if (dialog.open) {
            dialog.close();
            if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
                triggerRef.current.focus();
            }
        }
    }, [isOpen, course]);

    const parsedWeeks = Number.parseInt(data.total_weeks, 10);
    const affectedAttendanceCount =
        isEdit && Number.isFinite(parsedWeeks) && parsedWeeks < course.total_weeks
            ? (course.attendances || []).filter((a) => a.week > parsedWeeks).length
            : 0;

    const handleSubmit = (e) => {
        e.preventDefault();

        transform((form) => ({
            ...form,
            period_start: Number.parseInt(form.period_start, 10),
            period_end: Number.parseInt(form.period_end, 10),
            total_weeks: Number.parseInt(form.total_weeks, 10),
        }));

        const options = {
            preserveScroll: true,
            onSuccess: () => onClose(),
        };

        if (isEdit) {
            put(`/courses/${course.id}`, options);
        } else {
            post('/courses', options);
        }
    };

    const handleBackdropClick = (e) => {
        if (e.target === dialogRef.current) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClick={handleBackdropClick}
            aria-labelledby="course-modal-title"
            className="course-dialog m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] p-0 text-[var(--ink)] shadow-lg"
        >
            <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--rule)] pb-4">
                    <h3 id="course-modal-title" className="text-base font-semibold text-[var(--ink)]">
                        {isEdit ? 'Edit jadwal pelajaran' : 'Tambah pelajaran baru'}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup form pelajaran"
                        className="focus-ring inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                    >
                        <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div>
                        <label
                            htmlFor="course-name"
                            className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                        >
                            Nama mata pelajaran
                        </label>
                        <input
                            id="course-name"
                            type="text"
                            required
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'course-name-error' : undefined}
                            placeholder="Contoh: Pemrograman Web Lanjut"
                            className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                        />
                        {errors.name && (
                            <p id="course-name-error" className="mt-1 text-xs text-[var(--absent-ink)]">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="course-day"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Hari
                            </label>
                            <select
                                id="course-day"
                                value={data.day}
                                onChange={(e) => setData('day', e.target.value)}
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            >
                                {DAYS.map((d) => (
                                    <option key={d} value={d}>
                                        {d}
                                    </option>
                                ))}
                            </select>
                            {errors.day && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">{errors.day}</p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="course-weeks"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Durasi pertemuan (minggu)
                            </label>
                            <input
                                id="course-weeks"
                                type="number"
                                inputMode="numeric"
                                min="1"
                                max="24"
                                required
                                value={data.total_weeks}
                                onChange={(e) => setData('total_weeks', e.target.value)}
                                aria-invalid={Boolean(errors.total_weeks)}
                                className="focus-ring font-mono-num w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.total_weeks && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {errors.total_weeks}
                                </p>
                            )}
                        </div>
                    </div>

                    {affectedAttendanceCount > 0 && (
                        <div
                            role="alert"
                            className="flex items-start gap-2 rounded-md border border-[var(--warn-border)] bg-[var(--warn-bg)] px-3 py-2 text-xs text-[var(--warn-ink)]"
                        >
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>
                                Memperkecil durasi menjadi {parsedWeeks} minggu akan menghapus{' '}
                                {affectedAttendanceCount} catatan absensi setelah minggu ke-{parsedWeeks}.
                            </span>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label
                                htmlFor="course-period-start"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Jam ke-mulai
                            </label>
                            <input
                                id="course-period-start"
                                type="number"
                                inputMode="numeric"
                                min="1"
                                max="16"
                                required
                                value={data.period_start}
                                onChange={(e) => setData('period_start', e.target.value)}
                                aria-invalid={Boolean(errors.period_start)}
                                className="focus-ring font-mono-num w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.period_start && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {errors.period_start}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="course-period-end"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Jam ke-selesai
                            </label>
                            <input
                                id="course-period-end"
                                type="number"
                                inputMode="numeric"
                                min="1"
                                max="16"
                                required
                                value={data.period_end}
                                onChange={(e) => setData('period_end', e.target.value)}
                                aria-invalid={Boolean(errors.period_end)}
                                className="focus-ring font-mono-num w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.period_end && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {errors.period_end}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label
                                htmlFor="course-time-start"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Waktu mulai
                            </label>
                            <input
                                id="course-time-start"
                                type="time"
                                required
                                value={data.time_start}
                                onChange={(e) => setData('time_start', e.target.value)}
                                aria-invalid={Boolean(errors.time_start)}
                                className="focus-ring font-mono-num w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.time_start && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {errors.time_start}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="course-time-end"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Waktu selesai
                            </label>
                            <input
                                id="course-time-end"
                                type="time"
                                required
                                value={data.time_end}
                                onChange={(e) => setData('time_end', e.target.value)}
                                aria-invalid={Boolean(errors.time_end)}
                                className="focus-ring font-mono-num w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                            {errors.time_end && (
                                <p className="mt-1 text-xs text-[var(--absent-ink)]">
                                    {errors.time_end}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="course-room"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Ruangan (opsional)
                            </label>
                            <input
                                id="course-room"
                                type="text"
                                value={data.room}
                                onChange={(e) => setData('room', e.target.value)}
                                placeholder="Lab Komputer 2"
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="course-lecturer"
                                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
                            >
                                Dosen atau guru (opsional)
                            </label>
                            <input
                                id="course-lecturer"
                                type="text"
                                value={data.lecturer}
                                onChange={(e) => setData('lecturer', e.target.value)}
                                placeholder="Dr. Andi Pratama"
                                className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--ink)] sm:text-sm"
                            />
                        </div>
                    </div>

                    <fieldset>
                        <legend className="mb-1.5 text-xs font-semibold text-[var(--ink)]">
                            Penanda warna baris
                        </legend>
                        <div className="flex flex-wrap gap-2">
                            {COLORS.map((c) => {
                                const selected = data.accent_color === c.hex;
                                return (
                                    <button
                                        key={c.hex}
                                        type="button"
                                        onClick={() => setData('accent_color', c.hex)}
                                        aria-label={c.label}
                                        aria-pressed={selected}
                                        className={`focus-ring h-8 w-8 cursor-pointer rounded-md border transition-transform ${
                                            selected
                                                ? 'border-[var(--ink)] ring-2 ring-[var(--ink)] ring-offset-2'
                                                : 'border-transparent hover:scale-105'
                                        }`}
                                        style={{ backgroundColor: c.hex }}
                                    />
                                );
                            })}
                        </div>
                    </fieldset>

                    <div className="rounded-md border border-[var(--rule)] bg-[var(--paper)] px-3 py-2 text-xs text-[var(--ink-muted)]">
                        Ringkasan:{' '}
                        <span className="font-semibold text-[var(--ink)]">
                            {data.day}, Jam {data.period_start || '?'}–{data.period_end || '?'}
                        </span>{' '}
                        <span className="font-mono-num">
                            ({data.time_start}–{data.time_end}, {data.total_weeks || '?'} minggu)
                        </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 border-t border-[var(--rule)] pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="focus-ring min-h-10 cursor-pointer rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="focus-ring min-h-10 cursor-pointer rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                        >
                            {processing
                                ? 'Menyimpan...'
                                : isEdit
                                  ? 'Simpan perubahan'
                                  : 'Simpan pelajaran'}
                        </button>
                    </div>
                </form>
            </div>
        </dialog>
    );
}