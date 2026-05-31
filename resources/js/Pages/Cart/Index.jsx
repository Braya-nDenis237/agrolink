import DashboardLayout from "@/Layouts/DashboardLayout";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";

export default function Index({ cart }) {
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    const [phone, setPhone] = useState("");
    const [city, setCity] = useState("");
    const [address, setAddress] = useState("");
    const [deliveryNote, setDeliveryNote] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Mon Panier</h1>

                {cart.length === 0 ? (
                    <div className="bg-white rounded-3xl shadow p-12 text-center">
                        <ShoppingCart
                            size={70}
                            className="mx-auto text-gray-300"
                        />

                        <h2 className="text-2xl font-bold mt-4">
                            Votre panier est vide
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Ajoutez des produits depuis le marketplace.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="space-y-5">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-3xl shadow p-5 flex flex-col md:flex-row items-center gap-5"
                                >
                                    {item.image ? (
                                        <img
                                            src={`/storage/${item.image}`}
                                            className="w-28 h-28 rounded-2xl object-cover"
                                        />
                                    ) : (
                                        <div className="w-28 h-28 rounded-2xl bg-gray-200" />
                                    )}

                                    <div className="flex-1">
                                        <h2 className="text-xl font-bold">
                                            {item.name}
                                        </h2>

                                        <p className="text-gray-500 mt-1">
                                            Prix unitaire :{" "}
                                            {Number(
                                                item.price,
                                            ).toLocaleString()}{" "}
                                            FCFA
                                        </p>

                                        <div className="flex items-center gap-3 mt-3">
                                            <button
                                                disabled={
                                                    item.quantity >= item.stock
                                                }
                                                onClick={() =>
                                                    router.patch(
                                                        route(
                                                            "cart.update",
                                                            item.id,
                                                        ),
                                                        {
                                                            quantity:
                                                                item.quantity -
                                                                1,
                                                        },
                                                    )
                                                }
                                                className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                                            >
                                                <Minus size={16} />
                                            </button>

                                            <span className="font-bold text-lg">
                                                {item.quantity}
                                            </span>

                                            <button
                                                disabled={
                                                    item.quantity >= item.stock
                                                }
                                                onClick={() =>
                                                    router.patch(
                                                        route(
                                                            "cart.update",
                                                            item.id,
                                                        ),
                                                        {
                                                            quantity:
                                                                item.quantity +
                                                                1,
                                                        },
                                                    )
                                                }
                                                className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <h3 className="text-xl font-bold text-green-600">
                                            {(
                                                item.price * item.quantity
                                            ).toLocaleString()}{" "}
                                            FCFA
                                        </h3>

                                        <button
                                            onClick={() =>
                                                router.delete(
                                                    route(
                                                        "cart.remove",
                                                        item.id,
                                                    ),
                                                )
                                            }
                                            className="mt-4 inline-flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-xl"
                                        >
                                            <Trash2 size={18} />
                                            Supprimer
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8">
                            <h2 className="text-xl font-bold mb-4">
                                Informations de livraison
                            </h2>

                            <input
                                type="text"
                                placeholder="Téléphone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full border rounded-xl p-3 mb-3"
                            />

                            <input
                                type="text"
                                placeholder="Ville"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                className="w-full border rounded-xl p-3 mb-3"
                            />

                            <textarea
                                placeholder="Adresse de livraison"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                className="w-full border rounded-xl p-3 mb-3"
                            />

                            <textarea
                                placeholder="Instructions supplémentaires (optionnel)"
                                value={deliveryNote}
                                onChange={(e) =>
                                    setDeliveryNote(e.target.value)
                                }
                                className="w-full border rounded-xl p-3"
                            />
                        </div>

                        <div className="mt-8">
                            <h2 className="text-xl font-bold mb-4">
                                Mode de paiement
                            </h2>

                            <div className="space-y-3">
                                <label className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        value="cash_on_delivery"
                                        checked={
                                            paymentMethod === "cash_on_delivery"
                                        }
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />
                                    Paiement à la livraison
                                </label>

                                <label className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        value="orange_money"
                                        checked={
                                            paymentMethod === "orange_money"
                                        }
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />
                                    Orange Money
                                </label>

                                <label className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        value="mtn_momo"
                                        checked={paymentMethod === "mtn_momo"}
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />
                                    MTN Mobile Money
                                </label>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl shadow mt-8 p-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-bold">Total</h2>

                                <span className="text-3xl font-bold text-green-600">
                                    {Number(total).toLocaleString()} FCFA
                                </span>
                            </div>

                            <button
                                onClick={() =>
                                    router.post(route("orders.store"), {
                                        phone,
                                        city,
                                        address,
                                        delivery_note: deliveryNote,
                                        payment_method: paymentMethod,
                                        // payment_status: "pending",
                                    })
                                }
                                className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl text-lg font-semibold"
                            >
                                Valider la commande
                            </button>
                        </div>
                    </>
                )}
            </div>
        </DashboardLayout>
    );
}
