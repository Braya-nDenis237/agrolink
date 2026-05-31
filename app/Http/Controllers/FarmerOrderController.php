<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class FarmerOrderController extends Controller
{
    public function index()
    {
        $farmerProfile = Auth::user()->farmerProfile;

        $orders = Order::with([
            'user',
            'items.product'
        ])
            ->whereHas('items.product', function ($query) use ($farmerProfile) {
                $query->where(
                    'farmer_profile_id',
                    $farmerProfile->id
                );
            })
            ->latest()
            ->get();

        return Inertia::render(
            'FarmerOrders/Index',
            [
                'orders' => $orders
            ]
        );
    }

    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,delivered'
        ]);

        $order->update([
            'status' => $request->status
        ]);

        return back();
    }

    public function show(Order $order)
    {
        $order->load([
            'user',
            'items.product'
        ]);

        return Inertia::render(
            'FarmerOrders/Show',
            [
                'order' => $order
            ]
        );
    }
}
