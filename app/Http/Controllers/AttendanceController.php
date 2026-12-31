<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Course;
use Illuminate\Http\Request;

class AttendanceController extends Controller
{
    public function toggle(Request $request)
    {
        $data =$request->validate(
            [
                'course_id' => ['required', 'exists:courses,id'],
                'week' => ['required', 'integer', 'min:1', 'max:24'],
                'status' => ['nullable', 'in:PRESENT,ABSENT'],
            ],
            [
                'course_id.exists' => 'Mata pelajaran tidak ditemukan.',
                'week.min' => 'Minggu minimal 1.',
                'week.max' => 'Minggu maksimal 24.',
                'status.in' => 'Status kehadiran harus hadir, absen, atau kosong.',
            ]
        );

        $course = $request->user()->courses()->findOrFail($data['course_id']);
        abort_if($data['week'] >$course->total_weeks, 422, 'Minggu melebihi durasi pelajaran.');

        if ($data['status'] === null) {
            Attendance::where('course_id', $course->id)
                ->where('week', $data['week'])
                ->delete();

            return response()->json(['status' => null]);
        }

        $record = Attendance::updateOrCreate(
            ['course_id' => $course->id, 'week' =>$data['week']],
            ['status' => $data['status']]
        );

        return response()->json($record);
    }
}