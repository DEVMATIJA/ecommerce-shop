import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosConfig";

const Register = () => {
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/auth/register", form);

    setSuccessMessage("Account created successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-24">
      {successMessage && (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-green-500 px-6 py-3 font-semibold text-white shadow-lg">
          {successMessage}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"
      >
        <h1 className="mb-8 text-center text-3xl font-bold">
          Create Account
        </h1>

        <input
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          className="mb-4 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
        />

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
          Register
        </button>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:text-white">
            Login
          </Link>
        </p>
      </form>
    </section>
  );
};

export default Register;