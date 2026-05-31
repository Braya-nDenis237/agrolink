import { Link, router, usePage } from "@inertiajs/react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function ProductCard({ product }) {
    const { auth } = usePage().props;
    const canBuy =
        auth?.user &&
        (auth.user.role === "client" ||
            (auth.user.role === "farmer" &&
                product.farmer_profile?.user_id !== auth.user.id));
    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-xl shadow overflow-hidden"
        >
            <img src={product.image_url} className="w-full h-52 object-cover" />

            <div className="p-4">
                <h2 className="font-bold text-xl">{product.name}</h2>

                <p className="text-green-700 font-bold mt-2">
                    {product.price} FCFA
                </p>

                <p className="text-gray-500 mt-1">{product.location}</p>
                <div className="flex items-center gap-3 mt-3">
                    {product.farmer_profile?.user?.profile_photo ? (
                        <img
                            src={`/storage/${product.farmer_profile.user.profile_photo}`}
                            className="w-10 h-10 rounded-full object-cover"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                            {product.farmer_profile?.user?.name?.charAt(0)}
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

                <Link
                    href={route("marketplace.products.show", product.id)}
                    className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded"
                >
                    Voir
                </Link>
                {canBuy && (
                    <button
                        onClick={() =>
                            router.post(route("cart.add", product.id))
                        }
                        className="bg-green-600 text-white px-4 py-2 rounded-xl"
                    >
                        Ajouter au panier
                    </button>
                )}
                <div className="absolute top-3 right-3">
                    {auth?.user?.role === "client" && (
                        <button
                            onClick={(e) => {
                                e.preventDefault();

                                router.post(
                                    route("favorites.toggle", product.id),
                                );
                            }}
                            className="bg-white p-2 rounded-full shadow"
                        >
                            <Heart
                                size={22}
                                fill={
                                    favoriteIds.includes(product.id)
                                        ? "red"
                                        : "none"
                                }
                                className={
                                    favoriteIds.includes(product.id)
                                        ? "text-red-500"
                                        : "text-gray-500"
                                }
                            />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
