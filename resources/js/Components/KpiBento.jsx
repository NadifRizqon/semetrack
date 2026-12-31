export default function KpiBento({
    totalCourses,
    totalSessions,
    totalRecorded,
    avgAttendance,
    atRiskCount,
}) {
    const hasRecords = totalRecorded > 0;

    return (
        <section
            aria-label="Ringkasan semester"
            className="grid grid-cols-2 divide-y divide-[var(--rule)] border-y border-[var(--rule)] bg-[var(--surface)] sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
            <div className="px-4 py-3.5 sm:px-5">
                <p className="text-xs text-[var(--ink-muted)]">Pelajaran aktif</p>
                <p className="font-mono-num mt-1 text-2xl font-semibold text-[var(--ink)]">
                    {totalCourses}
                </p>
            </div>

            <div className="border-l border-[var(--rule)] px-4 py-3.5 sm:border-l-0 sm:px-5">
                <p className="text-xs text-[var(--ink-muted)]">Total pertemuan</p>
                <p className="font-mono-num mt-1 text-2xl font-semibold text-[var(--ink)]">
                    {totalSessions}
                </p>
            </div>

            <div className="px-4 py-3.5 sm:px-5">
                <p className="text-xs text-[var(--ink-muted)]">Rata-rata hadir</p>
                <div className="mt-1 flex items-baseline gap-2">
                    <p
                        className={`font-mono-num text-2xl font-semibold ${
                            !hasRecords
                                ? 'text-[var(--ink)]'
                                : avgAttendance >= 75
                                  ? 'text-[var(--present-ink)]'
                                  : 'text-[var(--absent-ink)]'
                        }`}
                    >
                        {hasRecords ? `${avgAttendance}%` : '—'}
                    </p>
                    <span className="text-xs text-[var(--ink-muted)]">
                        {hasRecords ? 'batas aman 75%' : 'belum ada catatan'}
                    </span>
                </div>
            </div>

            <div className="border-l border-[var(--rule)] px-4 py-3.5 sm:border-l-0 sm:px-5">
                <p className="text-xs text-[var(--ink-muted)]">Di bawah 75%</p>
                <div className="mt-1 flex items-baseline gap-2">
                    <p
                        className={`font-mono-num text-2xl font-semibold ${
                            atRiskCount > 0 ? 'text-[var(--absent-ink)]' : 'text-[var(--ink)]'
                        }`}
                    >
                        {atRiskCount}
                    </p>
                    <span className="text-xs text-[var(--ink-muted)]">
                        {atRiskCount > 0 ? 'perlu dijaga' : 'tidak ada'}
                    </span>
                </div>
            </div>
        </section>
    );
}