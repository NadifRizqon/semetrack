<?php

namespace App\Providers;

use App\Models\User;
use App\Services\DemoAccountService;
use Illuminate\Auth\Events\Login;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        if ($this->app->environment('production')) {
            URL::forceScheme('https');
        }

        // 1. Lazy auto-reset akun demo setiap 1 jam saat ada yang login
        Event::listen(Login::class, function (Login $event) {
            if ($event->user instanceof User) {
                DemoAccountService::resetIfExpired($event->user);
            }
        });

        // 2. Rate limiter khusus form login (maks. 6 kali per menit per IP)
        RateLimiter::for('auth-login', function (Request $request) {
            return Limit::perMinute(6)
                ->by($request->ip())
                ->response(function () {
                    return back()->withErrors([
                        'email' => 'Terlalu banyak percobaan masuk. Tunggu 1 menit lalu coba lagi.',
                    ]);
                });
        });

        // 3. Rate limiter khusus form register (maks. 5 kali per jam per IP)
        RateLimiter::for('auth-register', function (Request $request) {
            return Limit::perHour(5)
                ->by($request->ip())
                ->response(function () {
                    return back()->withErrors([
                        'email' => 'Terlalu banyak pendaftaran dari perangkat ini. Coba lagi nanti.',
                    ]);
                });
        });
    }
}