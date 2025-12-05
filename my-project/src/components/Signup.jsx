import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/api/auth/signup", form);

      toast.success("Signup successful 🎉", {
        position: "top-right",
        autoClose: 1500,
      });

      localStorage.setItem("token", res.data.token);
    } catch (err) {
      toast.error(err.response?.data?.error || "Signup failed ❌", {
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
        className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-green-200"
      >
        {/* Signup Card */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-white backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-gray-200 w-full max-w-md"
        >
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold mb-6 text-center text-gray-800"
          >
            Create an Account ✨
          </motion.h2>

          {/* Stagger Group */}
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
            {/* Name Input */}
            <motion.input
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              type="text"
              placeholder="Full Name"
              className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            {/* Email Input */}
            <motion.input
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              type="email"
              placeholder="Email"
              className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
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
              className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </motion.div>

          {/* Button Animation */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            onClick={handleSignup}
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white font-semibold text-lg transition-all duration-300
              ${loading ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}
            `}
          >
            {loading ? "Creating Account..." : "Register"}
          </motion.button>

          {/* Login Redirect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 text-center"
          >
            <Link
              to="/login"
              className="text-green-700 hover:underline font-medium"
            >
              Already have an account? Login
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}
