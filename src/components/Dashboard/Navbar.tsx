"use client";

import { Fragment } from "react";
import {
  MdAccountCircle,
  MdLogout,
  MdSettings,
  MdMenu,
  MdDarkMode,
  MdLightMode,
} from "react-icons/md"; // ✅ Removed MdSearch
import { Menu, Transition } from "@headlessui/react";
import { useAuth } from "../../context/AuthContext"; // ✅ Ensure this path exists
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext"; // ✅ Ensure this path exists

interface NavbarProps {
  toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme(); // ✅ Keep your original theme logic

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between px-4 sm:px-6 py-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            className="md:hidden text-2xl text-gray-700 dark:text-gray-200"
            onClick={toggleSidebar}
          >
            <MdMenu />
          </button>

          <h1 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
            Admin Dashboard
          </h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 transition"
          >
            {theme === "dark" ? (
              <MdLightMode className="text-yellow-400" size={20} />
            ) : (
              <MdDarkMode className="text-gray-700" size={20} />
            )}
          </button>

          {/* Profile Dropdown */}
          <Menu as="div" className="relative">
            <Menu.Button className="flex items-center gap-2">
              <MdAccountCircle className="w-7 h-7 text-gray-700 dark:text-gray-200" />
              <span className="hidden sm:block text-sm font-medium text-gray-800 dark:text-gray-200">
                {user?.name || "User"}
              </span>
            </Menu.Button>

            <Transition
              as={Fragment}
              enter="transition duration-150"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transition duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 mt-3 w-44 bg-white dark:bg-gray-800 shadow-lg rounded-lg py-2 border dark:border-gray-700 z-50">
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => navigate("/dashboard")}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        active ? "bg-gray-100 dark:bg-gray-700" : ""
                      }`}
                    >
                      <MdSettings className="inline mr-2" />
                      Dashboard
                    </button>
                  )}
                </Menu.Item>

                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={handleLogout}
                      className={`w-full text-left px-4 py-2 text-sm text-red-600 ${
                        active ? "bg-gray-100 dark:bg-gray-700" : ""
                      }`}
                    >
                      <MdLogout className="inline mr-2" />
                      Logout
                    </button>
                  )}
                </Menu.Item>
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  );
}