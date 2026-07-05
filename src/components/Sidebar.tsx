import {
    FiHome,
    FiUsers,
    FiCalendar,
    FiBell,
    FiUser
} from "react-icons/fi";

import { NavLink } from "react-router-dom";
import Logo from "./Logo";

const menus = [
    {
        name: "Dashboard",
        path: "/",
        icon: <FiHome />
    },
    {
        name: "Team",
        path: "/team",
        icon: <FiUsers />
    },
    {
        name: "Leave",
        path: "/leave",
        icon: <FiCalendar />
    },
    {
        name: "Announcements",
        path: "/announcements",
        icon: <FiBell />
    },
    {
        name: "Profile",
        path: "/profile",
        icon: <FiUser />
    }
];

export default function Sidebar() {
    return (
        <aside className="hidden h-screen w-64 border-r bg-white dark:bg-gray-800 lg:flex lg:flex-col">

            <div className="border-b p-6">
                <Logo />
            </div>

            <nav className="flex-1 p-4">

                {menus.map((menu) => (

                    <NavLink
                        key={menu.path}
                        to={menu.path}
                        className={({ isActive }) =>
                            `mb-2 flex items-center gap-3 rounded-lg px-4 py-3 transition
                            ${isActive
                                ? "bg-blue-600 text-white"
                                : "text-gray-600 hover:bg-gray-100"}`
                        }
                    >

                        {menu.icon}

                        {menu.name}

                    </NavLink>

                ))}

            </nav>

        </aside>
    );
}