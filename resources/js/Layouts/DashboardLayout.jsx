import { Link, usePage } from "@inertiajs/react";
import { Heart } from "lucide-react";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    MessageCircle,
    Users,
    LogOut,
    Menu,
    X,
} from "lucide-react";

import { useState } from "react";

export default function DashboardLayout({ children }) {
    const { auth, unreadMessages, cartCount, favoritesCount } = usePage().props;

    const user = auth?.user;

    if (!user) {
        return null;
    }

    const [open, setOpen] = useState(false);

    const links = [
        {
            name: "Dashboard",
            href:
                user.role === "admin"
                    ? "/admin/dashboard"
                    : user.role === "farmer"
                      ? "/farmer/dashboard"
                      : "/client/dashboard",

            icon: LayoutDashboard,
        },

        ...(user.role === "farmer"
            ? [
                  {
                      name: "Produits",
                      href: "/products",
                      icon: Package,
                  },
                  {
                      name: "Commandes",
                      href: "/farmer/orders",
                      icon: ShoppingCart,
                  },
              ]
            : []),

        ...(user.role === "client"
            ? [
                  {
                      name: "Panier",
                      href: "/cart",
                      icon: ShoppingCart,
                      badge: cartCount,
                  },
                  {
                      name: "Commandes",
                      href: "/orders",
                      icon: ShoppingCart,
                  },
              ]
            : []),

        {
            name: "Messages",
            href: "/chat",
            icon: MessageCircle,
            unreadCount: unreadMessages,
        },

        ...(user.role === "admin"
            ? [
                  {
                      name: "Utilisateurs",
                      href: "/admin/users",
                      icon: Users,
                  },
                  {
                      name: "Produits",
                      href: "/admin/products",
                      icon: Package,
                  },
              ]
            : []),
        {
            name: "Favoris",
            href: "/favorites",
            icon: Heart,
            badge: favoritesCount,
        },
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* SIDEBAR */}

            <aside className="hidden lg:flex w-72 bg-[#0f172a] text-white flex-col justify-between p-6">
                <div>
                    {/* LOGO */}

                    <Link href="/" className="text-3xl font-extrabold">
                        AgroLink
                    </Link>

                    {/* USER */}

                    <div className="mt-10 bg-white/10 rounded-3xl p-5">
                        <div className="flex items-center gap-4">
                            {user.profile_photo ? (
                                <img
                                    src={`/storage/${user.profile_photo}`}
                                    alt={user.name}
                                    className="w-14 h-14 rounded-2xl object-cover"
                                />
                            ) : (
                                <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center text-xl font-bold">
                                    {user.name.charAt(0)}
                                </div>
                            )}
                            {user.role === "farmer" &&
                            user.farmer_profile?.farm_name ? (
                                <p className="text-sm text-green-300">
                                    {user.farmer_profile.farm_name}
                                </p>
                            ) : (
                                <p className="text-sm text-gray-300 capitalize">
                                    {user.name}' {user.role}
                                </p>
                            )}{" "}
                        </div>
                    </div>

                    {/* LINKS */}

                    <nav className="mt-10 space-y-3">
                        {links.map((link) => {
                            const Icon = link.icon;

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition ${
                                        window.location.pathname === link.href
                                            ? "bg-green-500 text-white shadow-lg"
                                            : "hover:bg-white/10 text-gray-200"
                                    }`}
                                >
                                    <Icon size={22} />

                                    <div className="flex items-center justify-between w-full">
                                        <span className="font-medium">
                                            {link.name}
                                        </span>

                                        {link.badge > 0 && (
                                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                {link.badge}
                                            </span>
                                        )}

                                        {link.unreadCount > 0 && (
                                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                {link.unreadCount}
                                            </span>
                                        )}

                                        {link.favoritesCount > 0 && (
                                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                {link.favoritesCount}
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* LOGOUT */}

                <Link
                    href={route("logout")}
                    method="post"
                    as="button"
                    className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-red-500/20 text-red-300 transition"
                >
                    <LogOut size={22} />
                    Déconnexion
                </Link>
            </aside>

            {/* MOBILE SIDEBAR */}

            {open && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setOpen(false)}
                    ></div>

                    <div className="absolute left-0 top-0 h-full w-72 bg-[#0f172a] text-white p-6">
                        <div className="flex items-center justify-between">
                            <h1 className="text-3xl font-bold">AgroLink</h1>

                            <button onClick={() => setOpen(false)}>
                                <X />
                            </button>
                        </div>

                        <nav className="mt-10 space-y-3">
                            {links.map((link) => {
                                const Icon = link.icon;

                                return (
                                    // <Link
                                    //     key={link.name}
                                    //     href={link.href}
                                    //     className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition"
                                    // >
                                    //     <Icon size={22} />

                                    //     {link.name}
                                    // </Link>
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition ${
                                            window.location.pathname ===
                                            link.href
                                                ? "bg-green-500 text-white shadow-lg"
                                                : "hover:bg-white/10 text-gray-200"
                                        }`}
                                    >
                                        <Icon size={22} />

                                        <div className="flex items-center justify-between w-full">
                                            <span className="font-medium">
                                                {link.name}
                                            </span>

                                            {link.badge > 0 && (
                                                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                    {link.badge}
                                                </span>
                                            )}
                                            
                                            {link.favoritesCount > 0 && (
                                                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                    {link.favoritesCount}
                                                </span>
                                            )}

                                            {link.unreadCount > 0 && (
                                                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                    {link.unreadCount}
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </div>
            )}

            {/* CONTENT */}

            <div className="flex-1">
                {/* TOPBAR */}

                <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-gray-200">
                    <div className="flex items-center justify-between px-6 py-5">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setOpen(true)}
                                className="lg:hidden"
                            >
                                <Menu />
                            </button>

                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">
                                    Bonjour, {user.name}
                                </h1>

                                <p className="text-gray-500 capitalize">
                                    {user.role} dashboard
                                </p>
                            </div>
                        </div>

                        <Link
                            href={route("profile.edit")}
                            className="flex items-center gap-4 hover:bg-gray-100 px-3 py-2 rounded-2xl transition"
                        >
                            <div className="hidden md:block text-right">
                                <h3 className="font-semibold">{user.name}</h3>

                                <p className="text-sm text-gray-500">
                                    {user.email}
                                </p>
                            </div>
                            {user.profile_photo ? (
                                <img
                                    src={`/storage/${user.profile_photo}`}
                                    alt={user.name}
                                    className="w-12 h-12 rounded-2xl object-cover"
                                />
                            ) : (
                                <div className="w-12 h-12 rounded-2xl bg-green-600 text-white flex items-center justify-center text-lg font-bold">
                                    {user.name.charAt(0)}
                                </div>
                            )}
                        </Link>
                    </div>
                </header>

                {/* PAGE */}

                <main className="p-6">{children}</main>
            </div>
        </div>
    );
}
