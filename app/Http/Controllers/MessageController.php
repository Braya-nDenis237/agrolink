<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Events\MessageSent;
use App\Models\Conversation;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function show(Conversation $conversation)
    {
        $conversation->load([
            'messages.sender'
        ]);

        return Inertia::render('Chat/Show', [
            'conversation' => $conversation,
        ]);
    }

    public function store(
        Request $request,
        Conversation $conversation
    ) {
        $request->validate([
            'message' => ['required'],
        ]);

        $message = Message::create([
            'conversation_id' => $conversation->id,
            'sender_id' => Auth::id(),
            'message' => $request->message,
        ]);

        broadcast(new MessageSent($message))->toOthers();

        return back();
    }
    public function index()
    {
        $conversations = Conversation::with([
            'client',
            'farmer.farmerProfile',
            'messages'
        ])
            ->where('client_id', Auth::id())
            ->orWhere('farmer_id', Auth::id())
            ->latest()
            ->get()
            ->map(function ($conversation) {

                $conversation->unread_count =
                    $conversation->messages()
                    ->where('sender_id', '!=', Auth::id())
                    ->where('is_read', false)
                    ->count();

                return $conversation;
            });
        $conversations->each(function ($conversation) {
            $conversation->messages()
                ->where('sender_id', '!=', Auth::id())
                ->where('is_read', false)
                ->update([
                    'is_read' => true
                ]);
        });
        

        return Inertia::render('Chat/Index', [
            'conversations' => $conversations,
            'authUserId' => Auth::id(),
        ]);
    }
}
