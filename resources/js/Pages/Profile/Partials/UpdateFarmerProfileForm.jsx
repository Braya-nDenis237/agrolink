import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { useForm, usePage } from "@inertiajs/react";

export default function UpdateFarmerProfileForm() {
    const user = usePage().props.auth.user;

    const farmer = user.farmer_profile;

    const { data, setData, patch, processing, errors } = useForm({
        farm_name: farmer?.farm_name ?? "",
        phone: farmer?.phone ?? "",
        city: farmer?.city ?? "",
        description: farmer?.description ?? "",
    });

    const submit = (e) => {
        e.preventDefault();

        patch(route("farmer.profile.update"));
    };

    return (
        <section>
            <header>
                <h2 className="text-xl font-bold text-gray-900">
                    Profil Agriculteur
                </h2>

                <p className="text-gray-600 mt-1">
                    Informations visibles par les clients.
                </p>
            </header>

            <form onSubmit={submit} className="mt-6 space-y-6">
                <div>
                    <InputLabel htmlFor="farm_name" value="Nom de la ferme" />

                    <TextInput
                        id="farm_name"
                        className="mt-1 block w-full"
                        value={data.farm_name}
                        onChange={(e) => setData("farm_name", e.target.value)}
                    />

                    <InputError message={errors.farm_name} />
                </div>

                <div>
                    <InputLabel htmlFor="phone" value="Téléphone" />

                    <TextInput
                        id="phone"
                        className="mt-1 block w-full"
                        value={data.phone}
                        onChange={(e) => setData("phone", e.target.value)}
                    />

                    <InputError message={errors.phone} />
                </div>

                <div>
                    <InputLabel htmlFor="city" value="Ville" />

                    <TextInput
                        id="city"
                        className="mt-1 block w-full"
                        value={data.city}
                        onChange={(e) => setData("city", e.target.value)}
                    />

                    <InputError message={errors.city} />
                </div>

                <div>
                    <InputLabel htmlFor="description" value="Description" />

                    <textarea
                        rows="5"
                        className="mt-1 block w-full border rounded-md"
                        value={data.description}
                        onChange={(e) => setData("description", e.target.value)}
                    />

                    <InputError message={errors.description} />
                </div>

                <PrimaryButton disabled={processing}>Enregistrer</PrimaryButton>
            </form>
        </section>
    );
}
