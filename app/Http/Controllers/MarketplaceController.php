<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\FarmerProfile;
use Illuminate\Support\Facades\Auth;


class MarketplaceController extends Controller
{



    public function landing()
    {
        return Inertia::render('Landing', [
            'products' => Product::with([
                'farmerProfile.user',
                'category'
            ])
                ->inRandomOrder()
                ->take(6)
                ->get(),

            'farmers' => FarmerProfile::with('user')
                ->inRandomOrder()
                ->take(3)
                ->get(),
        ]);
    }
    public function home(Request $request)
    {
        $products = Product::with([
            'category',
            'farmerProfile.user'
        ])

            ->when(
                $request->search,
                fn($q) =>
                $q->where(
                    'name',
                    'like',
                    '%' . $request->search . '%'
                )
            )

            ->when(
                $request->category,
                fn($q) =>
                $q->where(
                    'category_id',
                    $request->category
                )
            )

            ->when(
                $request->city,
                fn($q) =>
                $q->where(
                    'location',
                    'like',
                    '%' . $request->city . '%'
                )
            )

            ->latest()
            ->paginate(12)
            ->withQueryString();
        $favoriteIds = Auth::check()
            ? Auth::user()
            ->favorites()
            ->pluck('product_id')
            ->toArray()
            : [];

        return Inertia::render(
            'Marketplace/Home',
            [
                'products' => $products,
                'filters' => $request->only([
                    'search',
                    'category',
                    'city'
                ]),
                'categories' => Category::all(),
                'favoriteIds' => $favoriteIds,
            ]
        );
    }

    public function show(Product $product)
    {
        $product->load([
            'category',
            'farmerProfile.user',
            'reviews.user'
        ]);
        $averageRating =
            round(
                $product->reviews()
                    ->avg('rating'),
                1
            );
        $favoriteIds = Auth::check()
            ? Auth::user()
            ->favorites()
            ->pluck('product_id')
            ->toArray()
            : [];
        return Inertia::render(
            'Marketplace/Show',
            [
                'product' => $product,
                'averageRating' => $averageRating,
                'favoriteIds' => $favoriteIds,
            ]
        );
    }
}
