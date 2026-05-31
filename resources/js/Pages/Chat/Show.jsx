import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";

export default function Show({ conversation }) {
    const [messages, setMessages] = useState(conversation.messages);

    const [text, setText] = useState("");

    useEffect(() => {
        window.Echo.channel(`conversation.${conversation.id}`).listen(
            "MessageSent",
            (e) => {
                setMessages((prev) => [...prev, e.message]);
            },
        );
    }, []);

    const sendMessage = () => {
        router.post(route("chat.store", conversation.id), {
            message: text,
        });

        setText("");
    };

    const authUserId = usePage().props.auth.user.id;

    return (
        <DashboardLayout>
            <div className="p-6 h-screen flex flex-col">
                <div className="flex-1 overflow-y-auto">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`mb-3 flex ${
                                message.sender_id === authUserId
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >
                            <div
                                className={`px-4 py-2 rounded-2xl max-w-md ${
                                    message.sender_id === authUserId
                                        ? "bg-green-600 text-white"
                                        : "bg-gray-200"
                                }`}
                            >
                                {message.message}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-2 mt-4">
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="flex-1 border rounded px-4"
                    />

                    <button
                        onClick={sendMessage}
                        className="bg-green-600 text-white px-6 rounded"
                    >
                        Envoyer
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
}
