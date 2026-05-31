import { router, usePage } from "@inertiajs/react";
import { Heart } from "lucide-react";

export default function Show({ product, favoriteIds = [], averageRating }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    const isOwner = user && product.farmer_profile?.user_id === user.id;

    const canContact =
        user &&
        (user.role === "client" ||
            (user.role === "farmer" &&
                product.farmer_profile?.user_id !== user.id));
    const canBuy =
        auth?.user &&
        (auth.user.role === "client" ||
            (auth.user.role === "farmer" &&
                product.farmer_profile?.user_id !== auth.user.id));
    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-8">
                    {/* IMAGE */}

                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                        {product.image ? (
                            <img
                                src={`/storage/${product.image}`}
                                className="w-full h-[500px] object-cover"
                            />
                        ) : (
                            <div className="h-[500px] bg-gray-200 flex items-center justify-center">
                                Aucune image
                            </div>
                        )}
                    </div>

                    {/* DETAILS */}

                    <div className="bg-white rounded-3xl shadow-xl p-8">
                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                            {product.category?.name}
                        </span>

                        <h1 className="text-4xl font-bold mt-4">
                            {product.name}
                        </h1>

                        <p className="text-4xl font-bold text-green-600 mt-6">
                            {Number(product.price).toLocaleString()} FCFA
                        </p>
                        <div className="mt-4">
                            <span className="text-yellow-500 text-xl">⭐</span>

                            <span className="font-bold ml-2">
                                {averageRating ?? 0}/5
                            </span>
                        </div>

                        <div className="mt-6 space-y-3 text-gray-700">
                            <p>
                                📍 <strong>Ville :</strong> {product.location}
                            </p>

                            <p>
                                📦 <strong>Stock :</strong> {product.stock}
                            </p>

                            <p>
                                🚜 <strong>Agriculteur :</strong>{" "}
                                {product.farmer_profile?.user?.name}
                            </p>
                        </div>

                        <div className="mt-8">
                            <h2 className="font-bold text-xl mb-3">
                                Description
                            </h2>

                            <p className="text-gray-600 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* BOUTONS */}

                        <div className="mt-10 flex flex-wrap gap-4">
                            {!user ? (
                                <button
                                    onClick={() => router.visit(route("login"))}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl"
                                >
                                    Se connecter
                                </button>
                            ) : canContact ? (
                                <button
                                    onClick={() =>
                                        router.post(
                                            route(
                                                "conversation.start",
                                                product.id,
                                            ),
                                        )
                                    }
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl"
                                >
                                    Contacter le vendeur
                                </button>
                            ) : null}

                            {canBuy && (
                                <button
                                    onClick={() =>
                                        router.post(
                                            route("cart.add", product.id),
                                        )
                                    }
                                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl"
                                >
                                    Ajouter au panier
                                </button>
                            )}
                            <button
                                onClick={() =>
                                    router.post(
                                        route("favorites.toggle", product.id),
                                    )
                                }
                                className="bg-white border px-4 py-3 rounded-2xl"
                            >
                                <Heart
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
                        </div>
                    </div>
                </div>

                {/* CARTE VENDEUR */}

                <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">
                    <h2 className="text-2xl font-bold mb-6">
                        Informations vendeur
                    </h2>

                    <div className="flex items-center gap-5">
                        {product.farmer_profile?.user?.profile_photo ? (
                            <img
                                src={`/storage/${product.farmer_profile.user.profile_photo}`}
                                className="w-20 h-20 rounded-full object-cover"
                            />
                        ) : (
                            <div className="w-20 h-20 rounded-full bg-green-600 text-white flex items-center justify-center text-3xl font-bold">
                                {product.farmer_profile?.user?.name?.charAt(0)}
                            </div>
                        )}

                        <div>
                            <h3 className="text-xl font-bold">
                                {product.farmer_profile?.farm_name ??
                                    product.farmer_profile?.user?.name}
                            </h3>

                            <p className="text-gray-500">
                                {product.farmer_profile?.city}
                            </p>

                            <p className="mt-2 text-gray-600">
                                {product.farmer_profile?.description}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">
                    <h2 className="text-2xl font-bold mb-6">Laisser un avis</h2>

                    <select
                        onChange={(e) => setRating(e.target.value)}
                        className="border p-3 rounded-xl w-full"
                    >
                        <option value="">Note</option>

                        <option value="5">⭐⭐⭐⭐⭐</option>
                        <option value="4">⭐⭐⭐⭐</option>
                        <option value="3">⭐⭐⭐</option>
                        <option value="2">⭐⭐</option>
                        <option value="1">⭐</option>
                    </select>

                    <textarea
                        rows="4"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full border rounded-xl p-3 mt-4"
                        placeholder="Votre avis..."
                    />

                    <button
                        onClick={() =>
                            router.post(route("reviews.store", product.id), {
                                rating,
                                comment,
                            })
                        }
                        className="mt-4 bg-green-600 text-white px-6 py-3 rounded-2xl"
                    >
                        Envoyer
                    </button>
                </div>
            </div>
        </div>
    );
}
