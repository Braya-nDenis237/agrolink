import Checkbox from "@/Components/Checkbox";
import InputError from "@/Components/InputError";

import GuestLayout from "@/Layouts/GuestLayout";

import { Head, Link, useForm } from "@inertiajs/react";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Connexion" />

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900">
                    Bon retour 👋
                </h1>

                <p className="text-gray-500 mt-3">
                    Connectez-vous à votre compte AgroLink.
                </p>
            </div>

            {status && (
                <div className="mb-6 rounded-2xl bg-green-100 text-green-700 px-4 py-3">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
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

                {/* REMEMBER */}

                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-3">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData("remember", e.target.checked)
                            }
                        />

                        <span className="text-sm text-gray-600">
                            Se souvenir de moi
                        </span>
                    </label>

                    {canResetPassword && (
                        <Link
                            href={route("password.request")}
                            className="text-sm text-green-700 hover:text-green-800"
                        >
                            Mot de passe oublié ?
                        </Link>
                    )}
                </div>

                {/* ACTIONS */}

                <div className="flex items-center justify-between pt-4">
                    <Link
                        href={route("register")}
                        className="text-sm text-gray-500 hover:text-green-700"
                    >
                        Créer un compte
                    </Link>

                    <button
                        disabled={processing}
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-2xl shadow-lg shadow-green-500/30 transition"
                    >
                        Connexion
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
