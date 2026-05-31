<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Review;
use Illuminate\Support\Facades\Auth;
use App\Models\Product;

class ReviewController extends Controller
{
    public function store(Request $request, Product $product)
    {
        $request->validate([
            'order_id' => ['required'],
            'farmer_profile_id' => ['required|min:1|max:5'],
            'rating' => ['required'],
            'comment' => ['nullable'],
        ]);

        Review::create([
            'user_id' => Auth::id(),
            'order_id' => $request->order_id,
            'product_id' => $product->id,
            'farmer_profile_id' =>
            $request->farmer_profile_id,
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        return back();
    }
}
