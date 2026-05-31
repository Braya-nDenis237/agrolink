import DashboardLayout from "@/Layouts/DashboardLayout";

export default function Show({ order }) {
    return (
        <DashboardLayout>
            <h1 className="text-3xl font-bold mb-6">Commande #{order.id}</h1>

            <div className="bg-white rounded-3xl p-6 shadow">
                <h2 className="font-bold text-xl">Client</h2>

                <p>{order.user.name}</p>
                <p>{order.user.email}</p>

                <div className="mt-6">
                    <h2 className="font-bold text-xl mb-4">Produits</h2>

                    {order.items.map((item) => (
                        <div key={item.id} className="border-b py-3">
                            <div>{item.product?.name}</div>

                            <div>Quantité : {item.quantity}</div>

                            <div>Prix : {item.price} FCFA</div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 text-xl font-bold">
                    Total : {order.total_price} FCFA
                </div>
                <div className="bg-gray-50 p-5 rounded-2xl mb-6">
                    <h2 className="font-bold mb-3">
                        Informations de livraison
                    </h2>

                    <p>
                        <strong>Téléphone :</strong> {order.phone}
                    </p>

                    <p>
                        <strong>Ville :</strong> {order.city}
                    </p>

                    <p>
                        <strong>Adresse :</strong> {order.address}
                    </p>

                    {order.delivery_note && (
                        <p>
                            <strong>Note :</strong> {order.delivery_note}
                        </p>
                    )}
                </div>

                <div className="mt-2">Statut : {order.status}</div>
            </div>
        </DashboardLayout>
    );
}
