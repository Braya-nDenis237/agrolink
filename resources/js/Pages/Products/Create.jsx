import DashboardLayout from "@/Layouts/DashboardLayout";
import { useForm } from "@inertiajs/react";
import { ImagePlus, PackagePlus } from "lucide-react";

export default function Create({ categories }) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: "",
        name: "",
        description: "",
        price: "",
        stock: "",
        location: "",
        image: null,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("products.store"));
    };

    return (
        <DashboardLayout>
            <div className="p-6">
                {/* HEADER */}

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Ajouter un produit
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Publiez un nouveau produit agricole sur AgroLink.
                    </p>
                </div>

                {/* FORM CARD */}

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 max-w-4xl">
                    <form onSubmit={submit} className="space-y-6">
                        {/* NAME */}

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Nom du produit
                            </label>

                            <input
                                type="text"
                                placeholder="Ex: Maïs jaune"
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
                                placeholder="Décrivez votre produit..."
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
                            {/* PRICE */}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Prix (FCFA)
                                </label>

                                <input
                                    type="number"
                                    placeholder="15000"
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
                                    placeholder="50"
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

                        {/* LOCATION + CATEGORY */}

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* LOCATION */}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Localisation
                                </label>

                                <input
                                    type="text"
                                    placeholder="Douala"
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
                                    <option value="">
                                        Choisir une catégorie
                                    </option>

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
                                Image du produit
                            </label>

                            <label className="border-2 border-dashed border-gray-300 rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-green-500 transition">
                                <ImagePlus
                                    size={42}
                                    className="text-green-600 mb-4"
                                />

                                <span className="font-medium text-gray-700">
                                    Cliquez pour choisir une image
                                </span>

                                <span className="text-sm text-gray-500 mt-1">
                                    PNG, JPG, WEBP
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

                        {/* BUTTON */}

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-2xl font-semibold transition shadow-lg shadow-green-600/20 disabled:opacity-50"
                            >
                                <PackagePlus size={20} />

                                {processing
                                    ? "Publication..."
                                    : "Ajouter le produit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
}
