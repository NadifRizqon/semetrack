<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index(Request $request)
    {
        $dayOrder = [
            'Senin' => 1,
            'Selasa' => 2,
            'Rabu' => 3,
            'Kamis' => 4,
            'Jumat' => 5,
            'Sabtu' => 6,
        ];

        $courses = $request->user()
            ->courses()
            ->with('attendances')
            ->get()
            ->sortBy(fn (Course $c) => [
                $dayOrder[$c->day] ?? 99,
                $c->period_start,
                $c->time_start,
            ])
            ->values();

        return Inertia::render('Dashboard', [
            'courses' => $courses,
        ]);
    }

    public function store(Request $request)
    {
        $request->user()->courses()->create($this->validateCourse($request));

        return back();
    }

    public function update(Request $request, Course $course)
    {
        abort_if($course->user_id !== $request->user()->id, 403);

        $data = $this->validateCourse($request);

        DB::transaction(function () use ($course, $data) {
            $course->attendances()
                ->where('week', '>', $data['total_weeks'])
                ->delete();

            $course->update($data);
        });

        return back();
    }

    public function destroy(Request $request, Course $course)
    {
        abort_if($course->user_id !== $request->user()->id, 403);

        $course->delete();

        return back();
    }

    private function validateCourse(Request $request): array
    {
        return $request->validate(
            [
                'name' => ['required', 'string', 'min:2', 'max:80'],
                'day' => ['required', Rule::in(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'])],
                'period_start' => ['required', 'integer', 'min:1', 'max:16'],
                'period_end' => ['required', 'integer', 'min:1', 'max:16', 'gte:period_start'],
                'time_start' => ['required', 'date_format:H:i'],
                'time_end' => ['required', 'date_format:H:i', 'after:time_start'],
                'room' => ['nullable', 'string', 'max:60'],
                'lecturer' => ['nullable', 'string', 'max:80'],
                'total_weeks' => ['required', 'integer', 'min:1', 'max:24'],
                'accent_color' => ['required', 'regex:/^#[0-9a-fA-F]{6}$/'],
            ],
            [
                'name.required' => 'Nama pelajaran wajib diisi.',
                'name.min' => 'Nama pelajaran minimal 2 karakter.',
                'name.max' => 'Nama pelajaran maksimal 80 karakter.',
                'day.in' => 'Pilih hari antara Senin sampai Sabtu.',
                'period_start.min' => 'Jam mulai minimal jam ke-1.',
                'period_start.max' => 'Jam mulai maksimal jam ke-16.',
                'period_end.gte' => 'Jam selesai tidak boleh lebih kecil dari jam mulai.',
                'period_end.max' => 'Jam selesai maksimal jam ke-16.',
                'time_start.date_format' => 'Gunakan format waktu JJ:MM (contoh: 06:30).',
                'time_end.date_format' => 'Gunakan format waktu JJ:MM (contoh: 09:00).',
                'time_end.after' => 'Waktu selesai harus lebih lambat dari waktu mulai.',
                'total_weeks.min' => 'Durasi minimal 1 minggu.',
                'total_weeks.max' => 'Durasi maksimal 24 minggu.',
                'accent_color.regex' => 'Format warna tidak valid.',
            ]
        );
    }
}