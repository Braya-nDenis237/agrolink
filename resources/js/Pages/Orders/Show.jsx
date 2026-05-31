import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link } from "@inertiajs/react";

export default function Show({ order }) {
    return (
        <DashboardLayout>
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl p-8">
                    <div className="flex justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold">
                                Commande #{order.id}
                            </h1>

                            <p className="text-gray-500">
                                {new Date(
                                    order.created_at,
                                ).toLocaleDateString()}
                            </p>
                        </div>

                        <div>
                            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full">
                                {order.status}
                            </span>
                        </div>
                        <div className="mt-6">
                            <div className="flex justify-between mb-2 text-sm">
                                <span>Commande</span>
                                <span>Confirmée</span>
                                <span>Livrée</span>
                            </div>

                            <div className="relative flex items-center">
                                <div className="absolute left-0 right-0 h-1 bg-gray-200"></div>

                                <div
                                    className={`absolute left-0 h-1 bg-green-600 ${
                                        getStep(order.status) === 1
                                            ? "w-0"
                                            : getStep(order.status) === 2
                                              ? "w-1/2"
                                              : "w-full"
                                    }`}
                                ></div>

                                {[1, 2, 3].map((step) => (
                                    <div
                                        key={step}
                                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                                            getStep(order.status) >= step
                                                ? "bg-green-600 text-white"
                                                : "bg-gray-300"
                                        }`}
                                    >
                                        {step}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {order.items.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between items-center border-b pb-5"
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src={`/storage/${item.product.image}`}
                                        className="w-20 h-20 rounded-2xl object-cover"
                                    />

                                    <div>
                                        <h3 className="font-bold">
                                            {item.product.name}
                                        </h3>

                                        <p className="text-green-600 text-sm">
                                            {
                                                item.product.farmer_profile
                                                    ?.farm_name
                                            }
                                        </p>

                                        <p className="text-gray-500">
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
                        ))}

                        <div className="mt-6 bg-gray-50 p-5 rounded-2xl">
                            <h2 className="font-bold mb-3">Paiement</h2>

                            <p>
                                <strong>Méthode :</strong>{" "}
                                {order.payment_method}
                            </p>

                            <p>
                                <strong>Statut :</strong> {order.payment_status}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-between items-center">
                        <h2 className="text-2xl font-bold">
                            Total : {Number(order.total_price).toLocaleString()}{" "}
                            FCFA
                        </h2>

                        <Link
                            href={route(
                                "conversation.start",
                                order.items[0]?.product?.farmer_profile?.user
                                    ?.id,
                            )}
                            method="post"
                            as="button"
                            className="bg-green-600 text-white px-6 py-3 rounded-2xl"
                        >
                            Contacter l'agriculteur
                        </Link>
                    </div>
                </div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();

                        router.post(route("reviews.store"), {
                            order_id: order.id,
                            farmer_profile_id:
                                order.items[0]?.product?.farmer_profile_id,

                            rating,
                            comment,
                        });
                    }}
                ></form>
                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            type="button"
                            key={star}
                            onClick={() => setRating(star)}
                        >
                            ⭐
                        </button>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
