<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AccountController extends Controller
{
    public function edit(Request $request)
    {
        $user = $request->user();

        return Inertia::render('Account', [
            'stats' => [
                'courses_count' => $user->courses()->count(),
                'joined_at' => $user->created_at?->translatedFormat('d M Y'),
            ],
        ]);
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();

        if ($this->isDemoUser($user)) {
            return back()->withErrors([
                'email' => 'Profil akun demo dikunci agar tetap bisa digunakan pengunjung lain.',
            ]);
        }

        $data = $request->validate(
            [
                'name' => ['required', 'string', 'min:2', 'max:80'],
                'email' => [
                    'required',
                    'string',
                    'lowercase',
                    'email',
                    'max:120',
                    Rule::unique('users', 'email')->ignore($user->id),
                ],
            ],
            [
                'name.required' => 'Nama wajib diisi.',
                'name.min' => 'Nama minimal 2 karakter.',
                'email.required' => 'Email wajib diisi.',
                'email.email' => 'Format email tidak valid.',
                'email.unique' => 'Email sudah digunakan akun lain.',
            ]
        );

        $user->update($data);

        return back()->with('status', 'Informasi akun berhasil diperbarui.');
    }

    public function updatePassword(Request $request)
    {
        if ($this->isDemoUser($request->user())) {
            return back()->withErrors([
                'current_password' => 'Kata sandi akun demo tidak dapat diubah.',
            ]);
        }

        $data = $request->validate(
            [
                'current_password' => ['required', 'current_password'],
                'password' => ['required', 'string', 'min:8', 'confirmed'],
            ],
            [
                'current_password.required' => 'Kata sandi saat ini wajib diisi.',
                'current_password.current_password' => 'Kata sandi saat ini tidak sesuai.',
                'password.required' => 'Kata sandi baru wajib diisi.',
                'password.min' => 'Kata sandi baru minimal 8 karakter.',
                'password.confirmed' => 'Konfirmasi kata sandi baru tidak cocok.',
            ]
        );

        $request->user()->update([
            'password' => $data['password'],
        ]);

        return back()->with('status', 'Kata sandi berhasil diperbarui.');
    }

    public function destroy(Request $request)
    {
        if ($this->isDemoUser($request->user())) {
            return back()->withErrors([
                'password' => 'Akun demo tidak dapat dihapus.',
            ]);
        }

        $request->validate(
            ['password' => ['required', 'current_password']],
            [
                'password.required' => 'Masukkan kata sandi untuk menghapus akun.',
                'password.current_password' => 'Kata sandi tidak sesuai.',
            ]
        );

        $user = $request->user();

        Auth::logout();
        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    private function isDemoUser(User $user): bool
    {
        return $user->email === 'demo@semetrack.test';
    }
}