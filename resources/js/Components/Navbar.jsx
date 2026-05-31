import { Bell, Search } from 'lucide-react';

export default function Navbar() {

    return (
        <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

            <div className="flex items-center gap-3">

                <Search size={20} />

                <input
                    type="text"
                    placeholder="Rechercher..."
                    className="border-none focus:ring-0"
                />

            </div>

            <div className="flex items-center gap-4">

                <Bell size={22} />

                <img
                    src="https://ui-avatars.com/api/?name=User"
                    className="w-10 h-10 rounded-full"
                />

            </div>

        </div>
    );
}