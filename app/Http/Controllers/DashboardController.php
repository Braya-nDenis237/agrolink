<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Product;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use App\Models\Review;



class DashboardController extends Controller
{

    public function farmer()
    {
        $farmerProfile = Auth::user()->farmerProfile;

        $productsCount = Product::where(
            'farmer_profile_id',
            $farmerProfile->id
        )->count();

        $orderItems = OrderItem::whereHas('product', function ($query) use ($farmerProfile) {
            $query->where(
                'farmer_profile_id',
                $farmerProfile->id
            );
        });

        $ordersCount = $orderItems->count();

        $revenue = $orderItems
            ->selectRaw('SUM(price * quantity) as total')
            ->value('total') ?? 0;

        $latestOrders = OrderItem::with([
            'order.user',
            'product'
        ])
            ->whereHas('product', function ($query) use ($farmerProfile) {
                $query->where(
                    'farmer_profile_id',
                    $farmerProfile->id
                );
            })
            ->latest()
            ->take(5)
            ->get();

        $averageRating =
            $farmerProfile
            ->reviews()
            ->avg('rating');
        return Inertia::render(
            'Dashboard/FarmerDashboard',
            [
                'productsCount' => $productsCount,
                'ordersCount' => $ordersCount,
                'revenue' => $revenue,
                'latestOrders' => $latestOrders,
                'averageRating' => $averageRating,
            ]
        );
    }


    public function admin()
    {
        $usersCount = User::count();

        $farmersCount = User::where(
            'role',
            'farmer'
        )->count();

        $clientsCount = User::where(
            'role',
            'client'
        )->count();

        $productsCount = Product::count();

        $ordersCount = Order::count();

        $revenue = Order::sum('total_price');

        $reviewsCount = Review::count();

        $conversationsCount = Conversation::count();

        $latestOrders = Order::with('user')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render(
            'Dashboard/AdminDashboard',
            [
                'usersCount' => $usersCount,
                'farmersCount' => $farmersCount,
                'clientsCount' => $clientsCount,
                'productsCount' => $productsCount,
                'ordersCount' => $ordersCount,
                'revenue' => $revenue,
                'reviewsCount' => $reviewsCount,
                'conversationsCount' => $conversationsCount,
                'latestOrders' => $latestOrders,
            ]
        );
    }


    public function client()
    {
        $userId = Auth::id();

        $ordersCount = Order::where(
            'user_id',
            $userId
        )->count();

        $pendingOrders = Order::where(
            'user_id',
            $userId
        )
            ->where('status', 'pending')
            ->count();

        $deliveredOrders = Order::where(
            'user_id',
            $userId
        )
            ->where('status', 'delivered')
            ->count();

        $totalSpent = Order::where(
            'user_id',
            $userId
        )->sum('total_price');

        $conversationsCount = Conversation::where(
            'client_id',
            $userId
        )->count();

        $latestOrders = Order::with([
            'items.product'
        ])
            ->where('user_id', $userId)
            ->latest()
            ->take(5)
            ->get();

        $recommendedProducts = Product::with([
            'farmerProfile.user'
        ])
            ->latest()
            ->take(6)
            ->get();

        return Inertia::render(
            'Dashboard/ClientDashboard',
            [
                'ordersCount' => $ordersCount,
                'pendingOrders' => $pendingOrders,
                'deliveredOrders' => $deliveredOrders,
                'totalSpent' => $totalSpent,
                'conversationsCount' => $conversationsCount,
                'latestOrders' => $latestOrders,
                'recommendedProducts' => $recommendedProducts,
            ]
        );
    }
}
