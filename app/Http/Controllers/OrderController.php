<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        // $request->validate([
        //     'phone' => ['required'],
        //     'city' => ['required'],
        //     'address' => ['required'],
        //     'delivery_note' => ['nullable'],
        // ]);

        $cart = session()->get('cart', []);

        if (empty($cart)) {
            return back();
        }

        DB::transaction(function () use ($cart, $request) {

            $request->validate([
                'phone' => ['required'],
                'city' => ['required'],
                'address' => ['required'],
                'delivery_note' => ['nullable'],

                'payment_method' => [
                    'required',
                    'in:cash_on_delivery,orange_money,mtn_momo'
                ],
            ]);


            $total = collect($cart)
                ->sum(
                    fn($item) =>
                    $item['price'] * $item['quantity']
                );

            $order = Order::create([
                'user_id' => Auth::id(),
                'total_price' => $total,
                'status' => 'pending',

                'phone' => $request->phone,
                'city' => $request->city,
                'address' => $request->address,

                // 'delivery_note' => $request->delivery_note,
                'payment_method' => $request->payment_method,
                'payment_status' =>
                $request->payment_method ===
                    'cash_on_delivery'
                    ? 'pending'
                    : 'paid',
            ]);

            foreach ($cart as $item) {

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);

                $product = Product::find($item['id']);

                if ($product) {
                    $product->decrement(
                        'stock',
                        $item['quantity']
                    );
                }
                if ($product->stock < $item['quantity']) {
                    throw new \Exception(
                        "Stock insuffisant pour {$product->name}"
                    );
                }
            }
        });

        session()->forget('cart');

        return redirect()
            ->route('orders.index')
            ->with('success', 'Commande validée');
    }

    public function index()
    {
        $orders = Order::with([
            'items.product.farmerProfile.user'
        ])
            ->where('user_id', Auth::id())
            ->latest()
            ->get();

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    public function show(Order $order)
    {
        abort_if(
            $order->user_id !== Auth::id(),
            403
        );

        $order->load([
            'items.product.farmerProfile.user',
            'user'
        ]);

        return Inertia::render(
            'Orders/Show',
            [
                'order' => $order
            ]
        );
    }
}
