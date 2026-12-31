<?php

namespace Database\Seeders;

use App\Models\User;
use App\Services\DemoAccountService;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (User::where('email', DemoAccountService::DEMO_EMAIL)->exists()) {
            return;
        }

        $demoUser = User::create([
            'name' => 'Akun Demo SemeTrack',
            'email' => DemoAccountService::DEMO_EMAIL,
            'password' => 'password123',
        ]);

        DemoAccountService::seedDefaultData($demoUser);
    }
}