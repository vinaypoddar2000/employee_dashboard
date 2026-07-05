import type { ReactNode } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import MobileSidebar from "../components/layout/MobileSidebar";

interface Props {
  children: ReactNode;
}

export default function MainLayout({
  children,
}: Props) {
  return (
    <div className="min-h-screen bg-gray-100 transition-colors dark:bg-gray-900">

      <div className="flex">

        {/* Desktop Sidebar */}

        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main */}

        <div className="flex flex-1 flex-col">

          {/* Mobile Header */}

          <div className="flex items-center justify-between border-b bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:hidden">

            <MobileSidebar />

            <h2 className="font-semibold dark:text-white">
              Employee Dashboard
            </h2>

          </div>

          <Navbar />

          <main className="flex-1 p-6">

            {children}

          </main>

        </div>

      </div>

    </div>
  );
}