import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link } from "@inertiajs/react";

export default function Index({ orders }) {
    const getStatusColor = (status) => {
        switch (status) {
            case "delivered":
                return "bg-green-100 text-green-700";

            case "confirmed":
                return "bg-blue-100 text-blue-700";

            default:
                return "bg-orange-100 text-orange-700";
        }
    };

    const getStep = (status) => {
        switch (status) {
            case "pending":
                return 1;

            case "confirmed":
                return 2;

            case "delivered":
                return 3;

            default:
                return 1;
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Mes Commandes</h1>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-3xl p-10 text-center shadow">
                        <h2 className="text-xl font-semibold mb-2">
                            Aucune commande
                        </h2>

                        <p className="text-gray-500">
                            Vous n'avez encore effectué aucune commande.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <Link
                                href={route("orders.show", order.id)}
                                key={order.id}
                                className="block border rounded-3xl p-6 mb-6 hover:shadow-lg transition"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div>
                                        <h2 className="font-bold text-xl">
                                            Commande #{order.id}
                                        </h2>

                                        <p className="text-gray-500 text-sm">
                                            {new Date(
                                                order.created_at,
                                            ).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <span
                                        className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                                            order.status,
                                        )}`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div className="mt-5 mb-6">
                                    <div className="flex items-center justify-between text-sm">
                                        <span
                                            className={
                                                order.status === "pending"
                                                    ? "font-bold text-orange-500"
                                                    : "text-green-600"
                                            }
                                        >
                                            En attente
                                        </span>

                                        <span
                                            className={
                                                order.status === "confirmed"
                                                    ? "font-bold text-blue-500"
                                                    : order.status ===
                                                        "delivered"
                                                      ? "text-green-600"
                                                      : "text-gray-400"
                                            }
                                        >
                                            Confirmée
                                        </span>

                                        <span
                                            className={
                                                order.status === "delivered"
                                                    ? "font-bold text-green-600"
                                                    : "text-gray-400"
                                            }
                                        >
                                            Livrée
                                        </span>
                                    </div>

                                    <div className="h-2 bg-gray-200 rounded-full mt-2">
                                        <div
                                            className={`h-2 rounded-full ${
                                                order.status === "pending"
                                                    ? "w-1/3 bg-orange-500"
                                                    : order.status ===
                                                        "confirmed"
                                                      ? "w-2/3 bg-blue-500"
                                                      : "w-full bg-green-600"
                                            }`}
                                        />
                                    </div>
                                </div>

                                <div
                                    key={item.id}
                                    className="flex items-center justify-between border-b pb-4"
                                >
                                    <div className="flex items-center gap-4">
                                        {item.product?.image ? (
                                            <img
                                                src={`/storage/${item.product.image}`}
                                                className="w-16 h-16 rounded-xl object-cover"
                                            />
                                        ) : (
                                            <div className="w-16 h-16 rounded-xl bg-gray-200" />
                                        )}

                                        <div>
                                            <p className="font-semibold">
                                                {item.product?.name}
                                            </p>
                                            <p className="text-xs text-green-600">
                                                {
                                                    item.product?.farmer_profile
                                                        ?.farm_name
                                                }
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                Quantité : {item.quantity}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="font-bold">
                                        {(
                                            item.price * item.quantity
                                        ).toLocaleString()}{" "}
                                        FCFA
                                    </div>
                                </div>

                                <div className="mt-6 flex justify-between items-center">
                                    <span className="text-gray-500">
                                        {order.items.length} produit(s)
                                    </span>

                                    <span className="text-xl font-bold text-green-600">
                                        {Number(
                                            order.total_price,
                                        ).toLocaleString()}{" "}
                                        FCFA
                                    </span>
                                </div>
                                <Link
                                    href={route(
                                        "conversation.start",
                                        order.items[0]?.product?.farmer_profile
                                            ?.user?.id,
                                    )}
                                    method="post"
                                    as="button"
                                    className="bg-green-600 text-white px-4 py-2 rounded-xl"
                                >
                                    Contacter l'agriculteur
                                </Link>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
