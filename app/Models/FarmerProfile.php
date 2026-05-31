<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FarmerProfile extends Model
{
    protected $fillable = [
        'user_id',
        'farm_name',
        'description',
        'city',
        'verified',
        'phone',
        'years_experience',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function products()
    {
        return $this->hasMany(Product::class);
    }

    public function reviews()
    {
        return $this->hasMany(
            Review::class
        );
    }

    public function averageRating()
    {
        return round(
            $this->reviews()->avg('rating'),
            1
        );
    }
}
