import { Link } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";

import {
    ArrowRight,
    ShoppingBasket,
    Tractor,
    Users,
    ShieldCheck,
    Star,
} from "lucide-react";

import { motion } from "framer-motion";

export default function Landing({ products, farmers }) {
    const { auth } = usePage().props;
    return (
        <div className="min-h-screen bg-[#f8fafc] overflow-hidden">
            {/* BACKGROUND BLUR */}

            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-300 rounded-full blur-[120px] opacity-30"></div>

            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-400 rounded-full blur-[120px] opacity-20"></div>

            {/* NAVBAR */}

            <nav className="relative z-20 flex items-center justify-between px-6 lg:px-16 py-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2"
                >
                    <div className="w-12 h-12 rounded-xl bg-green-600 text-white flex items-center justify-center font-black text-2xl shadow-lg">
                        A
                    </div>

                    <h1 className="text-3xl font-extrabold text-green-700">
                        groLink
                    </h1>
                </motion.div>

                <div className="hidden md:flex items-center gap-10">
                    <a
                        href="/marketplace"
                        className="text-gray-700 hover:text-green-700 transition"
                    >
                        Marketplace
                    </a>

                    <a
                        href="#farmers"
                        className="text-gray-700 hover:text-green-700 transition"
                    >
                        Agriculteurs
                    </a>

                    <a
                        href="#products"
                        className="text-gray-700 hover:text-green-700 transition"
                    >
                        Produits
                    </a>

                    <a
                        href="#about"
                        className="text-gray-700 hover:text-green-700 transition"
                    >
                        À propos
                    </a>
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
            </nav>

            {/* HERO */}

            <section className="relative z-10 px-6 lg:px-16 pt-10 lg:pt-20 pb-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* LEFT */}

                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium mb-8">
                            <Star size={16} />
                            Plateforme agricole nouvelle génération
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-gray-900">
                            Connectons les{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">
                                agriculteurs
                            </span>{" "}
                            aux clients.
                        </h1>

                        <p className="text-xl text-gray-600 mt-8 leading-relaxed max-w-xl">
                            Achetez des produits agricoles frais directement
                            auprès des producteurs locaux sans intermédiaires.
                        </p>

                        {/* CTA */}

                        <div className="flex flex-wrap gap-4 mt-10">
                            <Link
                                href="/marketplace"
                                className="px-8 py-4 rounded-2xl bg-green-600 text-white font-semibold flex items-center gap-3 shadow-2xl shadow-green-500/30 hover:scale-105 transition"
                            >
                                Explorer le marché
                                <ArrowRight size={20} />
                            </Link>

                            <Link
                                href="/register"
                                className="px-8 py-4 rounded-2xl bg-white border border-gray-200 font-semibold hover:bg-gray-50 transition"
                            >
                                Devenir vendeur
                            </Link>
                        </div>

                        {/* STATS */}

                        <div className="flex flex-wrap gap-10 mt-14">
                            <div>
                                <h2 className="text-4xl font-bold text-gray-900">
                                    500+
                                </h2>

                                <p className="text-gray-500 mt-1">
                                    Agriculteurs
                                </p>
                            </div>

                            <div>
                                <h2 className="text-4xl font-bold text-gray-900">
                                    10K+
                                </h2>

                                <p className="text-gray-500 mt-1">
                                    Produits vendus
                                </p>
                            </div>

                            <div>
                                <h2 className="text-4xl font-bold text-gray-900">
                                    98%
                                </h2>

                                <p className="text-gray-500 mt-1">
                                    Satisfaction
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT */}

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        {/* MAIN IMAGE */}

                        <img
                            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop"
                            className="rounded-[40px] shadow-2xl"
                        />

                        {/* FLOATING CARD */}

                        <div className="absolute -bottom-10 -left-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/50">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
                                    <ShoppingBasket className="text-green-700" />
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg">
                                        Livraison rapide
                                    </h3>

                                    <p className="text-gray-500">
                                        Produits frais en 24h
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* SECOND CARD */}

                        <div className="absolute top-10 -right-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/50">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                                    <ShieldCheck className="text-emerald-700" />
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg">
                                        Paiement sécurisé
                                    </h3>

                                    <p className="text-gray-500">
                                        Mobile Money intégré
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Marketplace */}

            {/* <section id="marketplace"></section> */}

            {/* FEATURES */}

            <section className="px-6 lg:px-16 pb-24">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-100">
                        <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
                            <Tractor className="text-green-700" />
                        </div>

                        <h3 className="text-2xl font-bold mt-6">
                            Vente directe
                        </h3>

                        <p className="text-gray-600 mt-4 leading-relaxed">
                            Les agriculteurs vendent directement aux clients
                            sans intermédiaires.
                        </p>
                    </div>

                    <div className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-100">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center">
                            <ShoppingBasket className="text-emerald-700" />
                        </div>

                        <h3 className="text-2xl font-bold mt-6">
                            Marketplace moderne
                        </h3>

                        <p className="text-gray-600 mt-4 leading-relaxed">
                            Catalogue intelligent avec recherche, commandes et
                            paiement intégré.
                        </p>
                    </div>

                    <div className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-100">
                        <div className="w-16 h-16 rounded-2xl bg-lime-100 flex items-center justify-center">
                            <Users className="text-lime-700" />
                        </div>

                        <h3 className="text-2xl font-bold mt-6">
                            Communauté active
                        </h3>

                        <p className="text-gray-600 mt-4 leading-relaxed">
                            Une plateforme qui connecte producteurs et clients
                            partout au Cameroun.
                        </p>
                    </div>
                </div>
            </section>
            {/* products */}
            <section id="products" className="px-6 lg:px-16 pb-24">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-4xl font-bold">
                            Produits populaires
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Les produits les plus recherchés.
                        </p>
                    </div>

                    <Link
                        href="/marketplace"
                        className="bg-green-600 text-white px-6 py-3 rounded-2xl"
                    >
                        Voir plus
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-[30px] overflow-hidden shadow-xl"
                        >
                            <img
                                src={
                                    product.image
                                        ? `/storage/${product.image}`
                                        : "https://via.placeholder.com/400"
                                }
                                className="h-64 w-full object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-2xl font-bold">
                                    {product.name}
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    {product.location}
                                </p>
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

                                <div className="flex justify-between items-center mt-6">
                                    <h4 className="text-green-700 text-2xl font-bold">
                                        {product.price} FCFA
                                    </h4>

                                    <Link
                                        href={`/products/${product.id}`}
                                        className="bg-green-600 text-white px-5 py-2 rounded-xl"
                                    >
                                        Voir
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Agriculteurs */}
            <section id="farmers" className="px-6 lg:px-16 pb-24">
                <div className="text-center mb-14">
                    <h2 className="text-5xl font-bold">Nos agriculteurs</h2>

                    <p className="text-gray-500 mt-4 text-xl">
                        Des producteurs vérifiés partout au Cameroun.
                    </p>
                </div>

                {farmers.map((farmer) => (
                    <div
                        key={farmer.id}
                        className="bg-white rounded-[32px] p-8 shadow-xl text-center"
                    >
                        {farmer.user?.profile_photo ? (
                            <img
                                src={`/storage/${farmer.user.profile_photo}`}
                                className="w-24 h-24 rounded-full object-cover mx-auto"
                            />
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-3xl mx-auto">
                                {farmer.user?.name?.charAt(0)}
                            </div>
                        )}

                        <h3 className="text-2xl font-bold mt-6">
                            {farmer.farm_name}
                        </h3>

                        <p className="text-gray-500 mt-2">
                            {farmer.user?.name}
                        </p>

                        <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded-2xl">
                            Voir profil
                        </button>
                    </div>
                ))}
            </section>
            {/* about */}
            <section id="about" className="px-6 lg:px-16 pb-32">
                <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-[40px] p-16 text-white">
                    <h2 className="text-5xl font-bold max-w-3xl">
                        AgroLink révolutionne le commerce agricole au Cameroun.
                    </h2>

                    <p className="text-xl mt-8 max-w-2xl text-green-100">
                        Une plateforme moderne permettant aux producteurs locaux
                        de vendre directement à leurs clients.
                    </p>
                </div>
            </section>
        </div>
    );
}
