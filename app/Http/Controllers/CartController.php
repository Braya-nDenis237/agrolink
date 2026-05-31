<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cart = session()->get('cart', []);

        return Inertia::render('Cart/Index', [
            'cart' => array_values($cart),
        ]);
    }

    public function add(Product $product)
    {
        $cart = session()->get('cart', []);

        if (isset($cart[$product->id])) {

            $cart[$product->id]['quantity']++;
        } else {

            $cart[$product->id] = [
                'id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'image' => $product->image,
                'stock' => $product->stock,
                'quantity' => 1,
            ];
        }

        session()->put('cart', $cart);

        return back();
    }

    public function remove(Product $product)
    {
        $cart = session()->get('cart', []);

        unset($cart[$product->id]);

        session()->put('cart', $cart);

        return back();
    }

    public function update(Request $request, Product $product)
    {
        $productStock = $product->stock;

        $newQuantity = min(
            $productStock,
            max(1, (int)$request->quantity)
        );

        $cart[$product->id]['quantity'] =
            $newQuantity;

        $cart = session()->get('cart', []);

        if (isset($cart[$product->id])) {

            $cart[$product->id]['quantity'] =
                max(1, (int)$request->quantity);

            session()->put('cart', $cart);
        }

        return back();
    }
}
