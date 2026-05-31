import InputError from "@/Components/InputError";
import GuestLayout from "@/Layouts/GuestLayout";

import { Head, Link, useForm } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        role: "client",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Inscription" />

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900">
                    Créer un compte
                </h1>

                <p className="text-gray-500 mt-3">
                    Rejoignez AgroLink aujourd’hui.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                {/* NAME */}

                <div>
                    <label className="text-sm font-medium text-gray-700">
                        Nom complet
                    </label>

                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        className="mt-2 w-full rounded-2xl border-gray-200 focus:border-green-500 focus:ring-green-500"
                        placeholder="Votre nom"
                    />

                    <InputError message={errors.name} className="mt-2" />
                </div>

                {/* EMAIL */}

                <div>
                    <label className="text-sm font-medium text-gray-700">
                        Adresse email
                    </label>

                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        className="mt-2 w-full rounded-2xl border-gray-200 focus:border-green-500 focus:ring-green-500"
                        placeholder="email@example.com"
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                {/* ROLE */}

                <div>
                    <label className="text-sm font-medium text-gray-700">
                        Je suis :
                    </label>

                    <div className="grid grid-cols-2 gap-4 mt-3">
                        <button
                            type="button"
                            onClick={() => setData("role", "client")}
                            className={`rounded-2xl border p-5 text-left transition ${
                                data.role === "client"
                                    ? "border-green-600 bg-green-50"
                                    : "border-gray-200"
                            }`}
                        >
                            <h3 className="font-bold text-lg">Acheteur</h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Acheter des produits agricoles
                            </p>
                        </button>

                        <button
                            type="button"
                            onClick={() => setData("role", "farmer")}
                            className={`rounded-2xl border p-5 text-left transition ${
                                data.role === "farmer"
                                    ? "border-green-600 bg-green-50"
                                    : "border-gray-200"
                            }`}
                        >
                            <h3 className="font-bold text-lg">Agriculteur</h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Vendre vos produits
                            </p>
                        </button>
                    </div>

                    <InputError message={errors.role} className="mt-2" />
                </div>

                {/* PASSWORD */}

                <div>
                    <label className="text-sm font-medium text-gray-700">
                        Mot de passe
                    </label>

                    <input
                        type="password"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        className="mt-2 w-full rounded-2xl border-gray-200 focus:border-green-500 focus:ring-green-500"
                        placeholder="********"
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                {/* CONFIRM */}

                <div>
                    <label className="text-sm font-medium text-gray-700">
                        Confirmation mot de passe
                    </label>

                    <input
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                        className="mt-2 w-full rounded-2xl border-gray-200 focus:border-green-500 focus:ring-green-500"
                        placeholder="********"
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                {/* ACTIONS */}

                <div className="flex items-center justify-between pt-4">
                    <Link
                        href={route("login")}
                        className="text-sm text-gray-500 hover:text-green-700"
                    >
                        Déjà un compte ?
                    </Link>

                    <button
                        disabled={processing}
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-2xl shadow-lg shadow-green-500/30 transition"
                    >
                        S’inscrire
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
