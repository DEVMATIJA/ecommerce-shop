import { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await api.post("/auth/login", form);
    localStorage.setItem("token", response.data.token);

    setSuccessMessage("Successfully logged in!");

    setTimeout(() => {
      window.location.href = "/products";
    }, 1500);
  };


  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-24">

        {successMessage && (
          <div className="fixed top-24 right-6 z-50 rounded-xl bg-green-500 px-6 py-3 text-white font-semibold shadow-lg">
            {successMessage}
          </div>
        )}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"
      >
        <h1 className="mb-8 text-center text-3xl font-bold">Login</h1>

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="mb-4 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="mb-6 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
        />

        <button className="w-full rounded-xl bg-white py-3 font-semibold text-black hover:bg-blue-500 hover:text-white">
          Login
        </button>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-400 hover:text-white">
            Register
          </Link>
        </p>

      </form>
    </section>
  );
};

export default Login;