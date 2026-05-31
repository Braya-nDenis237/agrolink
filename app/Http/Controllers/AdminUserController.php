<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;

class AdminUserController extends Controller
{
    public function index()
    {
        $users = User::latest()->get();

        return Inertia::render(
            'Admin/Users/Index',
            [
                'users' => $users
            ]
        );
    }

    public function destroy(User $user)
    {
        if (
            $user->role === 'admin' &&
            User::where('role', 'admin')->count() <= 1
        ) {
            return back();
        }
        
        if ($user->id === auth()->id()) {
            return back();
        }
        $user->delete();

        return back()
            ->with(
                'success',
                'Utilisateur supprimé'
            );
    }
}
