"use client";

import { Button } from "../ui/button";
import {
  MdDashboard,
  MdPeople,
  MdSettings,
  MdLogout,
  MdArrowDropDown,
  MdArrowRight,
  MdDarkMode,
  MdLightMode,
} from "react-icons/md";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [active, setActive] = useState("");
  const [showSettingsSubmenu, setShowSettingsSubmenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <MdDashboard /> },
    { name: "Users", icon: <MdPeople /> },
    {
      name: "Settings",
      icon: <MdSettings />,
      submenu: ["Profile", "Preferences", "Security"],
    },
  ];

  // Detect active route on reload
  useEffect(() => {
    const currentPath = location.pathname.replace("/", "");
    if (currentPath) {
      setActive(
        currentPath.charAt(0).toUpperCase() + currentPath.slice(1)
      );
    } else {
      setActive("Dashboard");
    }
  }, [location.pathname]);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 md:hidden z-[90] ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={`fixed md:relative top-0 left-0 h-screen w-64 
        bg-white dark:bg-slate-900 
        text-black dark:text-white
        transform transition-transform duration-300 ease-in-out 
        z-[100] flex flex-col shadow-lg
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0`}
      >
        <div className="flex-1 overflow-y-auto p-5">
          <h2 className="text-2xl font-bold mb-8 tracking-wide">
            Admin Panel
          </h2>

          <div className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <div key={item.name}>
                <Button
                  variant="ghost"
                  className={`flex justify-between w-full gap-2 items-center transition-colors duration-200 
                  ${
                    active === item.name
                      ? "bg-blue-100 text-blue-600 dark:bg-slate-700 dark:text-white"
                      : "hover:bg-gray-200 dark:hover:bg-slate-700"
                  }`}
                  onClick={() => {
                    if (item.name === "Settings") {
                      setShowSettingsSubmenu((prev) => !prev);
                      setActive("Settings");
                    } else {
                      navigate(`/${item.name.toLowerCase()}`);
                      setActive(item.name);
                      setIsOpen(false);
                    }
                  }}
                >
                  <div className="flex items-center gap-2 text-sm sm:text-base">
                    {item.icon} {item.name}
                  </div>

                  {item.submenu &&
                    (showSettingsSubmenu ? (
                      <MdArrowDropDown />
                    ) : (
                      <MdArrowRight />
                    ))}
                </Button>

                {item.submenu &&
                  showSettingsSubmenu &&
                  active === "Settings" && (
                    <div className="ml-6 flex flex-col gap-1 mt-1">
                      {item.submenu.map((sub) => (
                        <Button
                          key={sub}
                          variant="ghost"
                          className="justify-start gap-2 text-sm sm:text-base hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors duration-200"
                          onClick={() => {
                            setActive(sub);
                            setIsOpen(false);
                          }}
                        >
                          {sub}
                        </Button>
                      ))}
                    </div>
                  )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-300 dark:border-slate-700 space-y-3">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            onClick={toggleTheme}
            className="flex justify-start gap-2 items-center w-full hover:bg-gray-200 dark:hover:bg-slate-700"
          >
            {darkMode ? <MdLightMode /> : <MdDarkMode />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </Button>

          {/* Logout */}
          <Button
            variant="ghost"
            onClick={() => navigate("/logout")}
            className="flex justify-start gap-2 items-center w-full hover:bg-gray-200 dark:hover:bg-slate-700"
          >
            <MdLogout /> Logout
          </Button>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            v1.0.0
          </p>
        </div>
      </div>
    </>
  );
};