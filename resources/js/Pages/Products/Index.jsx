import DashboardLayout from "@/Layouts/DashboardLayout";
import { Link } from "@inertiajs/react";
import { MapPin, Plus, Package } from "lucide-react";

export default function Index({ products }) {
    return (
        <DashboardLayout>
            <div className="p-6">
                {/* HEADER */}

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Produits
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Gérez vos produits agricoles
                        </p>
                    </div>

                    <Link
                        href={route("products.create")}
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-2xl font-medium transition shadow-lg shadow-green-600/20"
                    >
                        <Plus size={18} />
                        Ajouter un produit
                    </Link>
                </div>

                {/* EMPTY STATE */}

                {products.length === 0 && (
                    <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center">
                        <div className="w-20 h-20 rounded-3xl bg-green-100 flex items-center justify-center mx-auto mb-6">
                            <Package size={40} className="text-green-600" />
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900">
                            Aucun produit
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Commencez par ajouter votre premier produit.
                        </p>
                    </div>
                )}

                {/* PRODUCTS */}

                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300"
                        >
                            {/* IMAGE */}

                            <div className="h-56 overflow-hidden">
                                {product.image ? (
                                    <img
                                        src={`/storage/${product.image}`}
                                        alt={product.name}
                                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                                        <Package
                                            size={40}
                                            className="text-gray-400"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* CONTENT */}

                            <div className="p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">
                                            {product.name}
                                        </h2>

                                        <div className="flex items-center gap-2 text-gray-500 mt-2">
                                            <MapPin size={16} />

                                            <span className="text-sm">
                                                {product.location}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="bg-green-100 text-green-700 px-3 py-1 rounded-xl text-sm font-semibold">
                                        {product.price} FCFA
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 mt-3">
                                    {product.farmer_profile?.user
                                        ?.profile_photo ? (
                                        <img
                                            src={`/storage/${product.farmer_profile.user.profile_photo}`}
                                            className="w-10 h-10 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                                            {product.farmer_profile?.user?.name?.charAt(
                                                0,
                                            )}
                                        </div>
                                    )}

                                    <div>
                                        <p className="font-medium">
                                            {product.farmer_profile?.user?.name}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            Agriculteur vérifié
                                        </p>
                                    </div>
                                </div>

                                {/* ACTIONS */}

                                <div className="flex-1 mt-6">
                                    <div className="mt-4 gap-3 flex justify-between">
                                        <Link
                                            href={`/products/${product.id}/edit`}
                                            className="flex-1 text-center text-gray-700 py-3 rounded-2xl font-medium transition"
                                        >
                                            Modifier
                                        </Link>

                                        <Link
                                            href={route(
                                                "products.destroy",
                                                product.id,
                                            )}
                                            method="delete"
                                            as="button"
                                            onBefore={() =>
                                                confirm(
                                                    "Voulez-vous supprimer ce produit ?",
                                                )
                                            }
                                            className="text-red-600 font-medium"
                                        >
                                            Supprimer
                                        </Link>
                                        <Link
                                            href={`/products/${product.id}`}
                                            className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl font-medium transition"
                                        >
                                            Voir
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
