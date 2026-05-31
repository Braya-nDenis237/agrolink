<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Conversation;
use Illuminate\Support\Facades\Auth;

class ConversationController extends Controller
{
    public function start(Product $product)
    {
        if (
            Auth::id() ===
            $product->farmerProfile->user_id
        ) {
            abort(403);
        }
        $farmerUserId =
            $product->farmerProfile->user_id;

        $conversation = Conversation::firstOrCreate(
            [
                'client_id' => Auth::id(),
                'farmer_id' => $farmerUserId,
            ]
        );

        return redirect()->route(
            'chat.show',
            $conversation
        );
    }
}
