import { FiBell } from "react-icons/fi";

export default function Navbar() {

    return (

        <header className="flex items-center justify-between border-b bg-white px-8 py-5">

            <div>

                <h2 className="text-2xl font-bold">
                    Employee Dashboard
                </h2>

                <p className="text-sm text-gray-500">
                    Welcome back 👋
                </p>

            </div>

            <div className="flex items-center gap-6">

                <button>

                    <FiBell size={22} />

                </button>

                <img
                    src="https://i.pravatar.cc/150?img=1"
                    className="h-12 w-12 rounded-full"
                />

            </div>

        </header>

    );

}