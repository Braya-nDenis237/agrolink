<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;

class AdminProductController extends Controller
{
    public function index()
    {
        $products = Product::with([
            'category',
            'farmerProfile.user'
        ])
        ->latest()
        ->get();

        return Inertia::render(
            'Admin/Products/Index',
            [
                'products' => $products
            ]
        );
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return back()->with(
            'success',
            'Produit supprimé'
        );
    }
}