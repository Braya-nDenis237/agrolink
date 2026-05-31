import DashboardLayout from "@/Layouts/DashboardLayout";
import { router } from "@inertiajs/react";

export default function Index({ products }) {
    const deleteProduct = (id) => {
        if (confirm("Supprimer ce produit ?")) {
            router.delete(route("admin.products.destroy", id));
        }
    };

    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-8">Produits</h1>

            <div className="bg-white rounded-3xl shadow overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="p-4">Produit</th>

                            <th className="p-4">Vendeur</th>

                            <th className="p-4">Catégorie</th>

                            <th className="p-4">Prix</th>

                            <th className="p-4">Stock</th>

                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id} className="border-b">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        {product.image && (
                                            <img
                                                src={`/storage/${product.image}`}
                                                className="w-12 h-12 rounded-xl object-cover"
                                            />
                                        )}

                                        <span>{product.name}</span>
                                    </div>
                                </td>

                                <td className="p-4">
                                    {product.farmer_profile?.user?.name}
                                </td>

                                <td className="p-4">
                                    {product.category?.name}
                                </td>

                                <td className="p-4">
                                    {Number(product.price).toLocaleString()}{" "}
                                    FCFA
                                </td>

                                <td className="p-4">{product.stock}</td>

                                <td className="p-4">
                                    <button
                                        onClick={() =>
                                            deleteProduct(product.id)
                                        }
                                        className="bg-red-500 text-white px-4 py-2 rounded-xl"
                                    >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    );
}
