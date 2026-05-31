import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link } from "@inertiajs/react";

export default function Index({ favorites }) {
    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-8">Mes Favoris</h1>

            <div className="grid md:grid-cols-3 gap-6">
                {favorites.map((favorite) => (
                    <Link
                        key={favorite.id}
                        href={route(
                            "marketplace.products.show",
                            favorite.product.id,
                        )}
                        className="bg-white rounded-3xl shadow overflow-hidden"
                    >
                        {favorite.product.image && (
                            <img
                                src={`/storage/${favorite.product.image}`}
                                className="w-full h-56 object-cover"
                            />
                        )}

                        <div className="p-5">
                            <h3 className="font-bold text-xl">
                                {favorite.product.name}
                            </h3>

                            <p className="text-green-600 mt-2">
                                {Number(
                                    favorite.product.price,
                                ).toLocaleString()}{" "}
                                FCFA
                            </p>
                        </div>
                    </Link>
                ))}
                {favorites.length === 0 && (
                    <DashboardLayout>
                        <div className="bg-white rounded-3xl p-12 text-center shadow">
                            <h2 className="text-3xl font-bold">Aucun favori</h2>

                            <p className="text-gray-500 mt-3">
                                Ajoutez des produits à vos favoris.
                            </p>
                        </div>
                    </DashboardLayout>
                )}
            </div>
        </DashboardLayout>
    );
}
