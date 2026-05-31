import DashboardLayout from "@/Layouts/DashboardLayout";
import { useForm } from "@inertiajs/react";
import { ImagePlus, Save } from "lucide-react";

export default function Edit({ product, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: "PUT",
        category_id: product.category_id || "",
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        stock: product.stock || "",
        location: product.location || "",
        image: null,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("products.update", product.id));
    };

    return (
        <DashboardLayout>
            <div className="p-6">
                {/* HEADER */}

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Modifier le produit
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Mettez à jour les informations du produit.
                    </p>
                </div>

                {/* FORM */}

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 max-w-4xl">
                    <form onSubmit={submit} className="space-y-6">
                        {/* NOM */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nom du produit
                            </label>

                            <input
                                type="text"
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-green-500 focus:ring-green-500"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                            />

                            {errors.name && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* DESCRIPTION */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Description
                            </label>

                            <textarea
                                rows="5"
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-green-500 focus:ring-green-500"
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                            />

                            {errors.description && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* GRID */}

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* PRIX */}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Prix
                                </label>

                                <input
                                    type="number"
                                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-green-500 focus:ring-green-500"
                                    value={data.price}
                                    onChange={(e) =>
                                        setData("price", e.target.value)
                                    }
                                />

                                {errors.price && (
                                    <p className="text-red-500 text-sm mt-2">
                                        {errors.price}
                                    </p>
                                )}
                            </div>

                            {/* STOCK */}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Stock
                                </label>

                                <input
                                    type="number"
                                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-green-500 focus:ring-green-500"
                                    value={data.stock}
                                    onChange={(e) =>
                                        setData("stock", e.target.value)
                                    }
                                />

                                {errors.stock && (
                                    <p className="text-red-500 text-sm mt-2">
                                        {errors.stock}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* LOCALISATION + CATÉGORIE */}

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* LOCATION */}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Localisation
                                </label>

                                <input
                                    type="text"
                                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-green-500 focus:ring-green-500"
                                    value={data.location}
                                    onChange={(e) =>
                                        setData("location", e.target.value)
                                    }
                                />

                                {errors.location && (
                                    <p className="text-red-500 text-sm mt-2">
                                        {errors.location}
                                    </p>
                                )}
                            </div>

                            {/* CATEGORY */}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Catégorie
                                </label>

                                <select
                                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-green-500 focus:ring-green-500"
                                    value={data.category_id}
                                    onChange={(e) =>
                                        setData("category_id", e.target.value)
                                    }
                                >
                                    <option value="">Choisir catégorie</option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.category_id && (
                                    <p className="text-red-500 text-sm mt-2">
                                        {errors.category_id}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* IMAGE */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nouvelle image
                            </label>

                            {product.image && (
                                <img
                                    src={`/storage/${product.image}`}
                                    className="w-40 h-40 object-cover rounded-2xl mb-4"
                                />
                            )}

                            <label className="border-2 border-dashed border-gray-300 rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-green-500 transition">
                                <ImagePlus
                                    size={42}
                                    className="text-green-600 mb-4"
                                />

                                <span className="font-medium text-gray-700">
                                    Choisir une nouvelle image
                                </span>

                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) =>
                                        setData("image", e.target.files[0])
                                    }
                                />
                            </label>

                            {errors.image && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        {/* BTN */}

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-2xl font-semibold transition shadow-lg shadow-green-600/20 disabled:opacity-50"
                            >
                                <Save size={20} />

                                {processing
                                    ? "Modification..."
                                    : "Mettre à jour"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
}
