<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'user_id',
        'farmer_profile_id',
        'order_id',
        'rating',
        'comment',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function farmerProfile()
    {
        return $this->belongsTo(
            FarmerProfile::class
        );
    }

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    public function product()
    {

        return $this->belongsTo(Product::class);
    }
}
