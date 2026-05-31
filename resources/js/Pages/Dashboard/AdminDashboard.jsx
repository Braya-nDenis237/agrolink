import DashboardLayout from "@/Layouts/DashboardLayout";
import StatCard from "@/Components/StatCard";

import { Users, Tractor, ShoppingBag, Package, DollarSign } from "lucide-react";

export default function AdminDashboard({
    usersCount,
    farmersCount,
    clientsCount,
    productsCount,
    ordersCount,
    revenue,
    latestOrders,
}) {
    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-8">
                Dashboard Administrateur
            </h1>

            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
                <StatCard
                    title="Utilisateurs"
                    value={usersCount}
                    icon={<Users />}
                />

                <StatCard
                    title="Agriculteurs"
                    value={farmersCount}
                    icon={<Tractor />}
                />

                <StatCard
                    title="Clients"
                    value={clientsCount}
                    icon={<Users />}
                />

                <StatCard
                    title="Produits"
                    value={productsCount}
                    icon={<Package />}
                />

                <StatCard
                    title="Commandes"
                    value={ordersCount}
                    icon={<ShoppingBag />}
                />

                <StatCard
                    title="Revenus"
                    value={`${Number(revenue).toLocaleString()} FCFA`}
                    icon={<DollarSign />}
                />
            </div>

            <div className="mt-10 bg-white rounded-3xl shadow p-6">
                <h2 className="text-xl font-bold mb-5">Dernières commandes</h2>

                {latestOrders.map((order) => (
                    <div
                        key={order.id}
                        className="flex justify-between py-4 border-b"
                    >
                        <div>
                            <h3 className="font-semibold">
                                Commande #{order.id}
                            </h3>

                            <p className="text-gray-500">{order.user?.name}</p>
                        </div>

                        <div className="text-right">
                            <p>
                                {Number(order.total_price).toLocaleString()}{" "}
                                FCFA
                            </p>

                            <p className="text-sm text-gray-500">
                                {order.status}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
}
