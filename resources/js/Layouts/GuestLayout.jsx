import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* LEFT */}

            <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-green-600 to-emerald-500 p-16">
                <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-[120px]"></div>

                <div className="relative z-10 flex flex-col justify-between text-white w-full">
                    <Link href="/" className="text-4xl font-extrabold">
                        AgroLink
                    </Link>

                    <div>
                        <h1 className="text-6xl font-extrabold leading-tight">
                            Marketplace agricole moderne.
                        </h1>

                        <p className="text-xl text-green-100 mt-8 max-w-xl">
                            Connectez agriculteurs et clients partout au
                            Cameroun.
                        </p>
                    </div>

                    <div className="text-green-100">© 2026 AgroLink</div>
                </div>
            </div>

            {/* RIGHT */}

            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-[32px] shadow-2xl border border-gray-100 p-10">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
