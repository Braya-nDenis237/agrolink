import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link } from "@inertiajs/react";

export default function Index({ conversations, authUserId }) {
    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-6">Messages</h1>

            <div className="bg-white rounded-3xl shadow overflow-hidden">
                {conversations.map((conversation) => {
                    const otherUser =
                        conversation.client_id === authUserId
                            ? conversation.farmer
                            : conversation.client;

                    const lastMessage =
                        conversation.messages[conversation.messages.length - 1];

                    return (
                        <Link
                            key={conversation.id}
                            href={route("chat.show", conversation.id)}
                            className="flex items-center gap-4 p-4 border-b hover:bg-gray-50"
                        >
                            {otherUser?.profile_photo ? (
                                <img
                                    src={`/storage/${otherUser.profile_photo}`}
                                    className="w-14 h-14 rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                                    {otherUser?.name?.charAt(0)}
                                </div>
                            )}

                            <div className="flex-1">
                                <h3 className="font-semibold">
                                    {otherUser?.name}
                                </h3>

                                {otherUser?.farmer_profile?.farm_name && (
                                    <p className="text-xs text-green-600">
                                        {otherUser.farmer_profile.farm_name}
                                    </p>
                                )}

                                <p className="text-sm text-gray-500 truncate">
                                    {lastMessage?.message ?? "Aucun message"}
                                </p>
                            </div>

                            <div>
                                {conversation.unread_count > 0 && (
                                    <div className="bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                                        {conversation.unread_count}
                                    </div>
                                )}
                            </div>
                        </Link>
                    );
                })}
            </div>
        </DashboardLayout>
    );
}
