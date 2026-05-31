<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use App\Models\User;
use App\Models\FarmerProfile;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
        User::created(function ($user) {
            if ($user->role === 'farmer') {
                FarmerProfile::create([
                    'user_id' => $user->id,
                    'farm_name' => $user->name . "'s Farm",
                    'city' => 'Douala',
                ]);
            }
        });
    }
}
