import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MdDarkMode,
  MdLightMode,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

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

  const handleLogin = () => {
    setLoading(true);
    setError("");

    setTimeout(() => {
      const success = login(email, password);
      if (success) {
        navigate("/dashboard");
      } else {
        setError("Invalid Email or Password");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div
      className="min-h-[100dvh] flex items-center justify-center 
      bg-gradient-to-br from-blue-200 to-purple-300 
      dark:from-gray-900 dark:to-black 
      px-4 sm:px-6 transition-colors duration-500"
    >
      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 
        bg-white dark:bg-gray-800 p-2 sm:p-3 
        rounded-full shadow-md"
      >
        {darkMode ? (
          <MdLightMode className="text-yellow-400 text-lg sm:text-xl" />
        ) : (
          <MdDarkMode className="text-gray-700 text-lg sm:text-xl" />
        )}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md 
        bg-white/90 dark:bg-gray-800/90 
        backdrop-blur-xl 
        shadow-2xl rounded-3xl 
        p-6 sm:p-10"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 dark:text-white">
          Welcome Back 👋
        </h2>

        {error && (
          <motion.p
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-red-500 text-sm mb-4 text-center"
          >
            {error}
          </motion.p>
        )}

        <div className="space-y-4">
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 sm:py-4 rounded-xl border
            bg-gray-50 dark:bg-gray-700 
            text-black dark:text-white
            focus:ring-2 focus:ring-blue-400 
            outline-none transition text-base"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password with Toggle */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-4 py-3 sm:py-4 pr-12 rounded-xl border
              bg-gray-50 dark:bg-gray-700 
              text-black dark:text-white
              focus:ring-2 focus:ring-blue-400 
              outline-none transition text-base"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 
              text-gray-500 dark:text-gray-300"
            >
              {showPassword ? (
                <MdVisibilityOff size={22} />
              ) : (
                <MdVisibility size={22} />
              )}
            </button>
          </div>
        </div>

        {/* Login Button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          whileHover={{ scale: 1.02 }}
          onClick={handleLogin}
          disabled={loading}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 
          text-white py-3 sm:py-4 rounded-xl 
          transition flex items-center justify-center 
          text-base font-semibold"
        >
          {loading ? (
            <motion.div
              className="h-5 w-5 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            />
          ) : (
            "Login"
          )}
        </motion.button>

        <p className="text-xs sm:text-sm text-center mt-4 text-gray-500 dark:text-gray-400">
          Demo: admin@gmail.com / 123456
        </p>
      </motion.div>
    </div>
  );
}