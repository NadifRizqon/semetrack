import { useEffect, useRef, useState } from 'react';
import { Pencil, Trash2, Search, Plus } from 'lucide-react';

const FILTER_DAYS = ['Semua', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function getTodayIndonesian() {
    const names = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return names[new Date().getDay()];
}

function readInitialFilters() {
    if (typeof window === 'undefined') return { day: 'Semua', q: '' };
    const params = new URLSearchParams(window.location.search);
    const dayParam = params.get('hari');
    const qParam = params.get('q') || '';
    return {
        day: FILTER_DAYS.includes(dayParam) ? dayParam : 'Semua',
        q: qParam,
    };
}

export default function ScheduleList({ courses, onAdd, onEdit, onDelete }) {
    const initial = readInitialFilters();
    const [activeDay, setActiveDay] = useState(initial.day);
    const [query, setQuery] = useState(initial.q);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const deleteTimerRef = useRef(null);
    const todayName = getTodayIndonesian();

    // Sinkronkan filter hari & pencarian ke URL agar bisa di-refresh atau dibagikan
    useEffect(() => {
        const url = new URL(window.location.href);
        if (activeDay && activeDay !== 'Semua') {
            url.searchParams.set('hari', activeDay);
        } else {
            url.searchParams.delete('hari');
        }

        if (query.trim()) {
            url.searchParams.set('q', query.trim());
        } else {
            url.searchParams.delete('q');
        }

        window.history.replaceState({}, '', url.toString());
    }, [activeDay, query]);

    // Bersihkan timer konfirmasi hapus saat unmount
    useEffect(() => {
        return () => {
            if (deleteTimerRef.current) clearTimeout(deleteTimerRef.current);
        };
    }, []);

    const filtered = courses.filter((c) => {
        const matchDay = activeDay === 'Semua' || c.day === activeDay;
        const q = query.trim().toLowerCase();
        const matchQuery =
            !q ||
            c.name.toLowerCase().includes(q) ||
            (c.room && c.room.toLowerCase().includes(q)) ||
            (c.lecturer && c.lecturer.toLowerCase().includes(q));
        return matchDay && matchQuery;
    });

    const handleDeleteClick = (id) => {
        if (confirmDeleteId === id) {
            if (deleteTimerRef.current) clearTimeout(deleteTimerRef.current);
            setConfirmDeleteId(null);
            onDelete(id);
            return;
        }

        setConfirmDeleteId(id);
        if (deleteTimerRef.current) clearTimeout(deleteTimerRef.current);
        deleteTimerRef.current = setTimeout(() => {
            setConfirmDeleteId((curr) => (curr === id ? null : curr));
        }, 4500);
    };

    return (
        <section
            id="jadwal"
            aria-labelledby="schedule-heading"
            className="overflow-hidden rounded-lg border border-[var(--rule)] bg-[var(--surface)]"
        >
            <div className="flex flex-col gap-3 border-b border-[var(--rule)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="flex items-baseline gap-2.5">
                    <h2 id="schedule-heading" className="text-base font-semibold text-[var(--ink)]">
                        Jadwal semester
                    </h2>
                    <span className="font-mono-num text-xs text-[var(--ink-muted)]">
                        {filtered.length}/{courses.length}
                    </span>
                </div>

                <div className="relative w-full sm:w-72">
                    <label htmlFor="schedule-search" className="sr-only">
                        Cari pelajaran, ruangan, atau dosen
                    </label>
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                        aria-hidden="true"
                    />
                    <input
                        id="schedule-search"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari pelajaran, ruang, dosen"
                        className="focus-ring w-full rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] py-2 pr-3 pl-9 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] sm:text-sm"
                    />
                </div>
            </div>

            {/* Filter Hari */}
            <div
                role="tablist"
                aria-label="Filter jadwal per hari"
                className="flex items-center gap-1 overflow-x-auto border-b border-[var(--rule)] bg-[var(--surface-muted)]/60 px-4 py-2 sm:px-5"
            >
                {FILTER_DAYS.map((day) => {
                    const isActive = activeDay === day;
                    const isToday = day === todayName;
                    return (
                        <button
                            key={day}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveDay(day)}
                            className={`focus-ring inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                                isActive
                                    ? 'bg-[var(--ink)] text-white'
                                    : 'text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]'
                            }`}
                        >
                            <span>{day}</span>
                            {isToday && (
                                <span
                                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-normal ${
                                        isActive
                                            ? 'bg-white/20 text-white'
                                            : 'bg-[var(--warn-bg)] text-[var(--warn-ink)]'
                                    }`}
                                >
                                    Hari ini
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {filtered.length === 0 ? (
                <div className="px-6 py-10 text-center">
                    <p className="text-sm font-semibold text-[var(--ink)]">
                        {courses.length === 0
                            ? 'Belum ada jadwal semester ini'
                            : 'Tidak ada jadwal yang cocok'}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {courses.length === 0
                            ? 'Tambahkan mata pelajaran pertama untuk mengisi daftar jadwal.'
                            : 'Ubah hari yang dipilih atau kosongkan kata kunci pencarian.'}
                    </p>
                    {courses.length === 0 ? (
                        <button
                            type="button"
                            onClick={onAdd}
                            className="focus-ring mt-4 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                        >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            Tambah pelajaran
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => {
                                setActiveDay('Semua');
                                setQuery('');
                            }}
                            className="focus-ring mt-3 inline-flex min-h-9 cursor-pointer items-center rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                        >
                            Tampilkan semua hari
                        </button>
                    )}
                </div>
            ) : (
                <div className="divide-y divide-[var(--rule)]">
                    {/* Header Kolom Desktop */}
                    <div className="hidden grid-cols-12 gap-4 bg-[var(--surface-muted)]/40 px-5 py-2 text-xs font-semibold text-[var(--ink-muted)] md:grid">
                        <div className="col-span-3">Hari dan waktu</div>
                        <div className="col-span-4">Mata pelajaran</div>
                        <div className="col-span-3">Ruang dan pengajar</div>
                        <div className="col-span-2 text-right">Aksi</div>
                    </div>

                    {filtered.map((course) => {
                        const isConfirming = confirmDeleteId === course.id;
                        const isToday = course.day === todayName;

                        return (
                            <div
                                key={course.id}
                                style={{ borderLeftColor: course.accent_color }}
                                className="grid grid-cols-1 gap-2.5 border-l-4 px-4 py-3.5 transition-colors hover:bg-[var(--paper)] md:grid-cols-12 md:items-center md:gap-4 md:px-5"
                            >
                                {/* Hari, Jam ke-sekian, Rentang waktu */}
                                <div className="md:col-span-3">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-sm font-semibold text-[var(--ink)]">
                                            {course.day}
                                        </span>
                                        {isToday && (
                                            <span className="rounded-md border border-[var(--warn-border)] bg-[var(--warn-bg)] px-1.5 py-0.5 text-xs font-semibold text-[var(--warn-ink)]">
                                                Hari ini
                                            </span>
                                        )}
                                        <span className="font-mono-num rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-xs text-[var(--ink)]">
                                            Jam {course.period_start}–{course.period_end}
                                        </span>
                                    </div>
                                    <p className="font-mono-num mt-1 text-xs text-[var(--ink-muted)]">
                                        {course.time_start}–{course.time_end} WIB
                                    </p>
                                </div>

                                {/* Nama pelajaran + durasi */}
                                <div className="min-w-0 md:col-span-4">
                                    <p className="truncate text-sm font-semibold text-[var(--ink)]">
                                        {course.name}
                                    </p>
                                    <p className="font-mono-num mt-0.5 text-xs text-[var(--ink-muted)]">
                                        Durasi {course.total_weeks} minggu
                                    </p>
                                </div>

                                {/* Ruang & Dosen */}
                                <div className="min-w-0 text-xs text-[var(--ink-muted)] md:col-span-3">
                                    <p className="truncate text-[var(--ink)]">
                                        {course.room || 'Ruang belum diisi'}
                                    </p>
                                    <p className="mt-0.5 truncate">
                                        {course.lecturer || 'Pengajar belum diisi'}
                                    </p>
                                </div>

                                {/* Aksi */}
                                <div className="flex items-center justify-end gap-1.5 pt-1 md:col-span-2 md:pt-0">
                                    <button
                                        type="button"
                                        onClick={() => onEdit(course)}
                                        aria-label={`Edit ${course.name}`}
                                        className="focus-ring inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                                    >
                                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleDeleteClick(course.id)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Escape' && isConfirming) {
                                                setConfirmDeleteId(null);
                                            }
                                        }}
                                        aria-label={
                                            isConfirming
                                                ? `Konfirmasi hapus ${course.name}`
                                                : `Hapus ${course.name}`
                                        }
                                        className={`focus-ring inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                            isConfirming
                                                ? 'bg-[var(--absent-ink)] text-white hover:brightness-110'
                                                : 'border border-[var(--absent-border)] bg-[var(--surface)] text-[var(--absent-ink)] hover:bg-[var(--absent-bg)]'
                                        }`}
                                    >
                                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        {isConfirming ? 'Konfirmasi' : 'Hapus'}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}