<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Favorite;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    public function toggle(Product $product)
    {
        $favorite = Favorite::where(
            'user_id',
            Auth::id()
        )
            ->where(
                'product_id',
                $product->id
            )
            ->first();

        if ($favorite) {

            $favorite->delete();
        } else {

            Favorite::create([
                'user_id' => Auth::id(),
                'product_id' => $product->id,
            ]);
        }

        return back();
    }

    public function index()
    {
        $favorites = Favorite::with([
            'product.category',
            'product.farmerProfile.user'
        ])
            ->where(
                'user_id',
                Auth::id()
            )
            ->latest()
            ->get();

        return Inertia::render(
            'Favorites/Index',
            [
                'favorites' => $favorites
            ]
        );
    }
}
