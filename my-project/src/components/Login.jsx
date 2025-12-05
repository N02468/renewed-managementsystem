import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", form);

      toast.success("Login successful 🎉", {
        position: "top-right",
        autoClose: 1500,
      });

      localStorage.setItem("token", res.data.token);

      setTimeout(() => {
        navigate("/crud");
      }, 1500);
    } catch (err) {
      toast.error(err.response?.data?.error || "Invalid credentials", {
        position: "top-right",
      });
    }

    setLoading(false);
  };

  return (
    <>
      <ToastContainer />

      {/* Background Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-200"
      >
        {/* Login Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-white backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-gray-200 w-full max-w-md"
        >
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold mb-6 text-center text-gray-800"
          >
            Welcome Back 👋
          </motion.h2>

          {/* Stagger container for inputs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            {/* Email Input */}
            <motion.input
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              type="email"
              placeholder="Email"
              className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            {/* Password Input */}
            <motion.input
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              type="password"
              placeholder="Password"
              className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </motion.div>

          {/* Button Animation */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            onClick={handleLogin}
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white font-semibold text-lg transition-all duration-300
              ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
            `}
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>

          {/* Signup Redirect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 text-center"
          >
            <Link
              to="/signup"
              className="text-blue-700 font-medium"
            >
              Don’t have an account? Sign Up
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}
