import DashboardLayout from "@/Layouts/DashboardLayout";
import { router } from "@inertiajs/react";

export default function Index({ users }) {
    const deleteUser = (id) => {
        if (confirm("Supprimer cet utilisateur ?")) {
            router.delete(route("admin.users.destroy", id));
        }
    };

    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-8">Utilisateurs</h1>

            <div className="bg-white rounded-3xl shadow overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="border-b bg-gray-50">
                            <th className="p-4 text-left">Nom</th>

                            <th className="p-4 text-left">Email</th>

                            <th className="p-4 text-left">Rôle</th>

                            <th className="p-4 text-left">Inscription</th>

                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-b">
                                <td className="p-4">{user.name}</td>

                                <td className="p-4">{user.email}</td>

                                <td className="p-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm ${
                                            user.role === "admin"
                                                ? "bg-red-100 text-red-600"
                                                : user.role === "farmer"
                                                  ? "bg-green-100 text-green-600"
                                                  : "bg-blue-100 text-blue-600"
                                        }`}
                                    >
                                        {user.role}
                                    </span>
                                </td>

                                <td className="p-4">
                                    {new Date(
                                        user.created_at,
                                    ).toLocaleDateString()}
                                </td>

                                <td className="p-4 text-center">
                                    <button
                                        onClick={() => deleteUser(user.id)}
                                        className="bg-red-500 text-white px-4 py-2 rounded-xl"
                                    >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
