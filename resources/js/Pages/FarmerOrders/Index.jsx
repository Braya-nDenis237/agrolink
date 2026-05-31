import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link, router } from "@inertiajs/react";

export default function Index({ orders }) {
    const changeStatus = (orderId, status) => {
        router.patch(route("farmer.orders.status", orderId), { status });
    };

    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-6">Commandes reçues</h1>

            <div className="space-y-4">
                {orders.map((order) => (
                    <div
                        key={order.id}
                        className="bg-white rounded-3xl p-6 shadow"
                    >
                        <div className="flex justify-between">
                            <div>
                                <h2 className="font-bold">{order.user.name}</h2>

                                <p>{order.total_price} FCFA</p>
                            </div>

                            <select
                                value={order.status}
                                onChange={(e) =>
                                    changeStatus(order.id, e.target.value)
                                }
                                className="border rounded px-3 py-2"
                            >
                                <option value="pending">En attente</option>

                                <option value="confirmed">Confirmée</option>

                                <option value="delivered">Livrée</option>
                            </select>
                            <Link
                                href={route("farmer.orders.show", order.id)}
                                className="bg-green-600 text-white px-4 py-2 rounded-xl"
                            >
                                Voir
                            </Link>
                        </div>

                        <div className="mt-4">
                            {order.items.map((item) => (
                                <div
                                    key={item.id}
                                    className="text-sm text-gray-600"
                                >
                                    {item.product?.name}
                                    {" × "}
                                    {item.quantity}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
}
