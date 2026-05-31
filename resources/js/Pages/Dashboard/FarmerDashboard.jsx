import DashboardLayout from "@/Layouts/DashboardLayout";
import { usePage } from "@inertiajs/react";

import StatCard from "@/Components/StatCard";

import { Package, ShoppingCart, DollarSign } from "lucide-react";

export default function FarmerDashboard({
    productsCount,
    ordersCount,
    revenue,
    latestOrders,
    averageRating,
}) {
    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-8">Dashboard Agriculteur</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Produits"
                    value={productsCount}
                    icon={<Package />}
                />

                <StatCard
                    title="Commandes"
                    value={ordersCount}
                    icon={<ShoppingCart />}
                />

                <StatCard
                    title="Revenus"
                    value={`${Number(revenue).toLocaleString()} FCFA`}
                    icon={<DollarSign />}
                />
                <StatCard
                    title="Note moyenne"
                    value={`${averageRating ?? 0}/5`}
                    icon={<Star />}
                />
            </div>

            <div className="mt-10 bg-white rounded-3xl shadow p-6">
                <h2 className="text-xl font-bold mb-4">Dernières commandes</h2>

                {latestOrders.length === 0 ? (
                    <p className="text-gray-500">
                        Aucune commande pour le moment.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {latestOrders.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between border-b pb-3"
                            >
                                <div>
                                    <h3 className="font-semibold">
                                        {item.product.name}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Client : {item.order.user.name}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p>
                                        {item.quantity} × {item.price} FCFA
                                    </p>

                                    <p className="font-bold text-green-600">
                                        {(
                                            item.quantity * item.price
                                        ).toLocaleString()}{" "}
                                        FCFA
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
