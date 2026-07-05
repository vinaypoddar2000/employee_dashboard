import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Sidebar from "../Sidebar";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="rounded-md p-2 hover:bg-gray-100 lg:hidden"
      >
        <FiMenu size={24} />
      </button>

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 lg:hidden">
          <div className="h-full w-64 bg-white shadow-xl dark:bg-gray-800">
            <div className="flex justify-end p-4">
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <FiX size={22} />
              </button>
            </div>

            <Sidebar />
          </div>
        </div>
      )}
    </>
  );
}