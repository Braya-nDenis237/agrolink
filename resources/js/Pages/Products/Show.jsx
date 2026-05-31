import DashboardLayout from "@/Layouts/DashboardLayout";

export default function Show({ product }) {
    return (
        <DashboardLayout>
            <div className="p-6">
                <img
                    src={`/storage/${product.image}`}
                    className="w-80 rounded"
                />

                <h1 className="text-3xl font-bold mt-4">
                    {product.name}
                </h1>

                <p className="mt-2">
                    {product.description}
                </p>

                <p className="text-green-600 font-bold mt-4">
                    {product.price} FCFA
                </p>
            </div>
        </DashboardLayout>
    );
}