<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class DemoAccountService
{
    public const DEMO_EMAIL = 'demo@semetrack.test';
    private const COOLDOWN_KEY = 'semetrack:demo_reset_cooldown';
    private const LOCK_KEY = 'semetrack:demo_reset_lock';

    public static function resetIfExpired(User $user): void
    {
        if ($user->email !== self::DEMO_EMAIL) {
            return;
        }

        if (Cache::has(self::COOLDOWN_KEY)) {
            return;
        }

        Cache::lock(self::LOCK_KEY, 10)->get(function () use ($user) {
            if (Cache::has(self::COOLDOWN_KEY)) {
                return;
            }

            self::resetNow($user);
        });
    }

    public static function resetNow(User $user): void
    {
        DB::transaction(function () use ($user) {
            // Hapus dulu semua course & attendance lama (cascade) milik demo user
            $user->courses()->delete();

            // Lalu isi ulang data sampel bersih
            self::seedDefaultData($user);
        });

        Cache::put(self::COOLDOWN_KEY, true, now()->addHour());
    }

    public static function seedDefaultData(User $demoUser): void
    {
        $samples = [
            [
                'name' => 'Pemrograman Web Lanjut',
                'day' => 'Senin',
                'period_start' => 1,
                'period_end' => 3,
                'time_start' => '06:30',
                'time_end' => '09:00',
                'room' => 'Lab Komputer 2',
                'lecturer' => 'Dr. Andi Pratama',
                'total_weeks' => 16,
                'accent_color' => '#1d4ed8',
                'logs' => [1 => 'PRESENT', 2 => 'PRESENT', 3 => 'PRESENT', 4 => 'ABSENT', 5 => 'PRESENT', 6 => 'PRESENT'],
            ],
            [
                'name' => 'Struktur Data & Algoritma',
                'day' => 'Selasa',
                'period_start' => 2,
                'period_end' => 4,
                'time_start' => '07:30',
                'time_end' => '10:00',
                'room' => 'Ruang 304',
                'lecturer' => 'Siti Rahma, M.Kom',
                'total_weeks' => 14,
                'accent_color' => '#6d28d9',
                'logs' => [1 => 'PRESENT', 2 => 'ABSENT', 3 => 'PRESENT', 4 => 'ABSENT', 5 => 'PRESENT'],
            ],
            [
                'name' => 'Basis Data Relasional',
                'day' => 'Rabu',
                'period_start' => 4,
                'period_end' => 6,
                'time_start' => '09:30',
                'time_end' => '12:00',
                'room' => 'Lab Database 1',
                'lecturer' => 'Budi Santoso, M.T',
                'total_weeks' => 14,
                'accent_color' => '#047857',
                'logs' => [1 => 'PRESENT', 2 => 'PRESENT', 3 => 'PRESENT', 4 => 'PRESENT', 5 => 'PRESENT'],
            ],
            [
                'name' => 'Interaksi Manusia & Komputer',
                'day' => 'Kamis',
                'period_start' => 1,
                'period_end' => 2,
                'time_start' => '06:30',
                'time_end' => '08:10',
                'room' => 'Studio Desain',
                'lecturer' => 'Nadia Putri, M.Ds',
                'total_weeks' => 12,
                'accent_color' => '#c2410c',
                'logs' => [1 => 'PRESENT', 2 => 'PRESENT', 3 => 'ABSENT', 4 => 'PRESENT'],
            ],
            [
                'name' => 'Jaringan Komputer',
                'day' => 'Jumat',
                'period_start' => 3,
                'period_end' => 5,
                'time_start' => '08:20',
                'time_end' => '10:50',
                'room' => 'Lab Jaringan',
                'lecturer' => 'Rizal Hidayat, M.Kom',
                'total_weeks' => 14,
                'accent_color' => '#0e7490',
                'logs' => [1 => 'PRESENT', 2 => 'PRESENT', 3 => 'PRESENT', 4 => 'PRESENT'],
            ],
        ];

        foreach ($samples as $item) {
            $logs = $item['logs'];
            unset($item['logs']);

            $course = $demoUser->courses()->create($item);

            foreach ($logs as $week => $status) {
                $course->attendances()->create([
                    'week' => $week,
                    'status' => $status,
                ]);
            }
        }
    }
}