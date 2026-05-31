import {
    LayoutDashboard,
    ShoppingBasket,
    Package,
    LogOut
} from 'lucide-react';

import { Link } from '@inertiajs/react';

export default function Sidebar() {

    return (
        <div className="w-64 bg-green-700 text-white min-h-screen p-6">

            <h1 className="text-3xl font-bold mb-10">
                AgroLink
            </h1>

            <div className="space-y-4">

                <Link
                    href="/farmer/dashboard"
                    className="flex items-center gap-3"
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </Link>

                <Link
                    href="/products"
                    className="flex items-center gap-3"
                >
                    <Package size={20} />
                    Produits
                </Link>

                <Link
                    href="/orders"
                    className="flex items-center gap-3"
                >
                    <ShoppingBasket size={20} />
                    Commandes
                </Link>

                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="flex items-center gap-3 mt-10"
                >
                    <LogOut size={20} />
                    Déconnexion
                </Link>

            </div>

        </div>
    );
}