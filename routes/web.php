<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\MarketplaceController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\ConversationController;
use App\Http\Controllers\FarmerOrderController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\AdminProductController;
use App\Http\Controllers\FavoriteController;

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

Route::get('/', [MarketplaceController::class, 'landing']);


// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});


Route::middleware(['auth', 'role:admin'])
    ->get('/admin/dashboard', [DashboardController::class, 'admin'])
    ->name('admin.dashboard');

Route::middleware(['auth', 'role:farmer'])
    ->get('/farmer/dashboard', [DashboardController::class, 'farmer'])
    ->name('farmer.dashboard');

Route::middleware(['auth', 'role:client'])
    ->get('/client/dashboard', [DashboardController::class, 'client'])
    ->name('client.dashboard');


Route::middleware(['auth', 'role:farmer'])
    ->group(function () {

        Route::resource('products', ProductController::class)->names('products');
    });



Route::get('/marketplace', [
    MarketplaceController::class,
    'home'
])->name('marketplace');

Route::get('/products/{product}', [MarketplaceController::class, 'show'])
    ->name('marketplace.products.show');


Route::middleware('auth')->group(function () {

    Route::get('/cart', [
        CartController::class,
        'index'
    ])->name('cart.index');

    Route::post('/cart/add/{product}', [
        CartController::class,
        'add'
    ])->name('cart.add');

    Route::delete('/cart/remove/{product}', [
        CartController::class,
        'remove'
    ])->name('cart.remove');

    Route::post('/orders', [
        OrderController::class,
        'store'
    ])->name('orders.store');

    Route::get('/orders', [
        OrderController::class,
        'index'
    ])->name('orders.index');
});


Route::middleware('auth')->group(function () {

    Route::get(
        '/chat/{conversation}',
        [MessageController::class, 'show']
    )->name('chat.show');

    Route::post(
        '/chat/{conversation}',
        [MessageController::class, 'store']
    )->name('chat.store');
});

Route::patch(
    '/farmer/profile',
    [ProfileController::class, 'updateFarmerProfile']
)->name('farmer.profile.update');

// Route::middleware(['auth', 'role:farmer'])
//     ->get('/farmer/orders', [
//         OrderController::class,
//         'farmerOrders'
//     ])
//     ->name('farmer.orders');


Route::middleware(['auth', 'role:farmer'])->group(function () {

    Route::get('/farmer/orders', [FarmerOrderController::class, 'index'])
        ->name('farmer.orders');

    Route::patch('/farmer/orders/{order}/status', [FarmerOrderController::class, 'updateStatus'])
        ->name('farmer.orders.status');
});

Route::get(
    '/farmer/orders/{order}',
    [FarmerOrderController::class, 'show']
)->name('farmer.orders.show');

Route::get(
    '/orders/{order}',
    [OrderController::class, 'show']
)->name('orders.show');

Route::patch(
    '/cart/update/{product}',
    [CartController::class, 'update']
)->name('cart.update');


Route::middleware('auth')->group(function () {

    Route::post(
        '/conversation/{product}',
        [ConversationController::class, 'start']
    )->name('conversation.start');
});

Route::get(
    '/chat',
    [MessageController::class, 'index']
)->name('chat.index');

Route::post(
    '/reviews',
    [ReviewController::class, 'store']
)->name('reviews.store');

Route::post(
    '/products/{product}/review',
    [ReviewController::class, 'store']
)->middleware('auth')
    ->name('reviews.store');

Route::middleware([
    'auth',
    'role:admin'
])->group(function () {

    Route::get(
        '/admin/users',
        [AdminUserController::class, 'index']
    )->name('admin.users');

    Route::delete(
        '/admin/users/{user}',
        [AdminUserController::class, 'destroy']
    )->name('admin.users.destroy');
});

Route::get(
    '/admin/products',
    [AdminProductController::class, 'index']
)->name('admin.products');

Route::delete(
    '/admin/products/{product}',
    [AdminProductController::class, 'destroy']
)->name('admin.products.destroy');

Route::middleware([
    'auth',
    'role:client'
])->group(function () {

    Route::post(
        '/favorites/{product}',
        [FavoriteController::class, 'toggle']
    )->name('favorites.toggle');

    Route::get(
        '/favorites',
        [FavoriteController::class, 'index']
    )->name('favorites.index');
});

require __DIR__ . '/auth.php';
