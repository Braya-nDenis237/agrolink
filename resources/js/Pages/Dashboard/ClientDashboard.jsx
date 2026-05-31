import DashboardLayout from "@/Layouts/DashboardLayout";
import StatCard from "@/Components/StatCard";
import { ShoppingCart, Truck, CheckCircle, MessageCircle } from "lucide-react";
import { Link } from "@inertiajs/react";
import { Wallet } from "lucide-react";

export default function ClientDashboard({
    ordersCount,
    pendingOrders,
    deliveredOrders,
    totalSpent,
    conversationsCount,
    conversations,
    latestOrders,
    recommendedProducts,
}) {
    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-8">Dashboard Client</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Commandes"
                    value={ordersCount}
                    icon={<ShoppingCart />}
                />

                <StatCard
                    title="En attente"
                    value={pendingOrders}
                    icon={<Truck />}
                />

                <StatCard
                    title="Livrées"
                    value={deliveredOrders}
                    icon={<CheckCircle />}
                />

                <StatCard
                    title="Messages"
                    value={conversationsCount}
                    icon={<MessageCircle />}
                />
                <StatCard
                    title="Montant dépensé"
                    value={`${Number(totalSpent).toLocaleString()} FCFA`}
                    icon={<Wallet />}
                />
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
                <Link
                    href="/marketplace"
                    className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition"
                >
                    <h3 className="font-bold text-xl">Marketplace</h3>

                    <p className="text-gray-500 mt-2">Découvrir les produits</p>
                </Link>

                <Link
                    href="/orders"
                    className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition"
                >
                    <h3 className="font-bold text-xl">Mes commandes</h3>

                    <p className="text-gray-500 mt-2">Suivre mes achats</p>
                </Link>

                <Link
                    href="/chat"
                    className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition"
                >
                    <h3 className="font-bold text-xl">Messages</h3>

                    <p className="text-gray-500 mt-2">
                        Contacter les agriculteurs
                    </p>
                </Link>
            </div>

            {/* <div className="mt-10 bg-white rounded-3xl p-6 shadow">
                <h2 className="text-2xl font-bold mb-5">Dernières commandes</h2>

                {latestOrders.map((order) => (
                    <Link
                        key={order.id}
                        href={route("orders.show", order.id)}
                        className="flex justify-between py-4 border-b"
                    >
                        <div>
                            <h3 className="font-semibold">
                                Commande #{order.id}
                            </h3>

                            <p className="text-sm text-gray-500">
                                {order.items.length} produit(s)
                            </p>
                        </div>

                        <div className="text-right">
                            <p className="font-bold">
                                {Number(order.total_price).toLocaleString()}{" "}
                                FCFA
                            </p>

                            <p className="text-sm text-gray-500">
                                {order.status}
                            </p>
                        </div>
                    </Link>
                ))}
            </div> */}

            {/* Dernières commandes */}

            <div className="mt-10 bg-white rounded-3xl p-6 shadow">
                <h2 className="text-xl font-bold mb-4">
                    Mes dernières commandes
                </h2>

                {latestOrders.length === 0 ? (
                    <p className="text-gray-500">Aucune commande.</p>
                ) : (
                    latestOrders.map((order) => (
                        <div key={order.id} className="border-b py-4">
                            <div className="flex justify-between">
                                <span>Commande #{order.id}</span>

                                <span
                                    className={`font-semibold ${
                                        order.status === "delivered"
                                            ? "text-green-600"
                                            : "text-orange-500"
                                    }`}
                                >
                                    {order.status}
                                </span>
                            </div>

                            <p className="text-gray-500">
                                {Number(order.total_price).toLocaleString()}{" "}
                                FCFA
                            </p>
                        </div>
                    ))
                )}
            </div>

            {/* Produits recommandés */}

            <div className="mt-10">
                <h2 className="text-2xl font-bold mb-6">
                    Produits recommandés
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {recommendedProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-3xl overflow-hidden shadow"
                        >
                            {product.image && (
                                <img
                                    src={`/storage/${product.image}`}
                                    className="h-56 w-full object-cover"
                                />
                            )}

                            <div className="p-5">
                                <h3 className="font-bold text-lg">
                                    {product.name}
                                </h3>

                                <p className="text-gray-500">
                                    {product.farmer_profile?.user?.name}
                                </p>

                                <p className="text-green-600 font-bold mt-2">
                                    {Number(product.price).toLocaleString()}{" "}
                                    FCFA
                                </p>

                                <Link
                                    href={`/products/${product.id}`}
                                    className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded-xl"
                                >
                                    Voir
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
