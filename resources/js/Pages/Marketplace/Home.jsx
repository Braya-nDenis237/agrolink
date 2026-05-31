import { Link, router, usePage } from "@inertiajs/react";
import ProductCard from "@/Components/ProductCard";

import { Search, ShoppingBasket, SlidersHorizontal } from "lucide-react";

import { motion } from "framer-motion";

export default function Home({ categories, filters, products, favoriteIds = [] }) {
    const { auth } = usePage().props;
    // const handleSearch = (e) => {
    //     router.get(
    //         "/marketplace",
    //         {
    //             search: e.target.value,
    //             category: filters.category,
    //         },
    //         {
    //             preserveState: true,
    //             replace: true,
    //         },
    //     );
    // };

    // const handleCategory = (e) => {
    //     router.get(
    //         "/marketplace",
    //         {
    //             search: filters.search,
    //             category: e.target.value,
    //         },
    //         {
    //             preserveState: true,
    //             replace: true,
    //         },
    //     );
    // };

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            {/* BACKGROUND EFFECT */}

            <div className="fixed top-0 left-0 w-[400px] h-[400px] bg-green-300 opacity-20 blur-[120px] rounded-full"></div>

            <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-emerald-300 opacity-20 blur-[120px] rounded-full"></div>

            {/* NAVBAR */}

            <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-white/40">
                <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
                    <Link
                        href="/"
                        className="text-3xl font-extrabold text-green-700"
                    >
                        AgroLink
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link
                            href="/"
                            className="text-gray-700 hover:text-green-700 transition"
                        >
                            Accueil
                        </Link>

                        <Link
                            href="/marketplace"
                            className="text-green-700 font-semibold"
                        >
                            Marketplace
                        </Link>

                        {auth?.user?.role === "client" && (
                            <Link
                                href="/cart"
                                className="flex items-center gap-2 text-gray-700 hover:text-green-700"
                            >
                                <ShoppingBasket size={20} />
                                Panier
                            </Link>
                        )}
                    </div>

                    <div className="flex gap-3">
                        {auth?.user ? (
                            <>
                                <Link
                                    href={
                                        auth.user.role === "admin"
                                            ? "/admin/dashboard"
                                            : auth.user.role === "farmer"
                                              ? "/farmer/dashboard"
                                              : "/client/dashboard"
                                    }
                                    className="px-5 py-2.5 rounded-xl bg-green-600 text-white"
                                >
                                    Dashboard
                                </Link>

                                <Link
                                    href={route("logout")}
                                    method="post"
                                    as="button"
                                    className="px-5 py-2.5 rounded-xl border"
                                >
                                    Déconnexion
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={route("login")}
                                    className="px-5 py-2.5 rounded-xl border"
                                >
                                    Connexion
                                </Link>

                                <Link
                                    href={route("register")}
                                    className="px-5 py-2.5 rounded-xl bg-green-600 text-white"
                                >
                                    Inscription
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* HERO */}

            <section className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium mb-8">
                            <ShoppingBasket size={16} />
                            Marketplace agricole moderne
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-gray-900 max-w-5xl">
                            Découvrez des{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">
                                produits agricoles
                            </span>{" "}
                            frais partout au Cameroun.
                        </h1>

                        <p className="text-xl text-gray-600 mt-8 max-w-3xl">
                            Achetez directement auprès des producteurs locaux
                            sans intermédiaires.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* FILTERS */}

            <section className="relative z-20">
                <div className="max-w-7xl mx-auto px-6">
                    {/* SEARCH */}

                    <div className="bg-white p-6 rounded-3xl shadow mb-8">
                        <div className="grid md:grid-cols-3 gap-4">
                            <input
                                type="text"
                                placeholder="Rechercher un produit..."
                                value={filters.search ?? ""}
                                onChange={(e) =>
                                    router.get(
                                        "/marketplace",
                                        {
                                            ...filters,
                                            search: e.target.value,
                                        },
                                        {
                                            preserveState: true,
                                            replace: true,
                                        },
                                    )
                                }
                                className="border rounded-xl p-3"
                            />

                            <select
                                value={filters.category ?? ""}
                                onChange={(e) =>
                                    router.get(
                                        "/marketplace",
                                        {
                                            ...filters,
                                            category: e.target.value,
                                        },
                                        {
                                            preserveState: true,
                                            replace: true,
                                        },
                                    )
                                }
                                className="border rounded-xl p-3"
                            >
                                <option value="">Toutes catégories</option>

                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="text"
                                placeholder="Ville"
                                value={filters.city ?? ""}
                                onChange={(e) =>
                                    router.get(
                                        "/marketplace",
                                        {
                                            ...filters,
                                            city: e.target.value,
                                        },
                                        {
                                            preserveState: true,
                                            replace: true,
                                        },
                                    )
                                }
                                className="border rounded-xl p-3"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCTS */}

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h2 className="text-4xl font-bold">
                                Produits disponibles
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Produits frais disponibles actuellement.
                            </p>
                        </div>

                        <div className="text-gray-500">
                            {products.data.length} produits
                        </div>
                    </div>

                    {/* PRODUCTS GRID */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
                        {products.data.map((product) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>

                    {/* EMPTY */}

                    {products.data.length === 0 && (
                        <div className="text-center py-24">
                            <h3 className="text-3xl font-bold text-gray-700">
                                Aucun produit trouvé
                            </h3>

                            <p className="text-gray-500 mt-4">
                                Essayez une autre recherche.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
