import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import Input from "../components/Input";
import Button from "../components/Button";
import { Mail, Lock, ChefHat } from "lucide-react";
import logo from "../assets/logo.png";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(formData.email, formData.password);
    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white max-w-md mx-auto shadow-xl">
      <div className="mb-8 flex flex-col items-center">
        <img src={logo} alt="Logo" className="w-32 h-32 mb-4 object-contain" />
        <h1 className="text-2xl font-bold text-gray-800">Rahasia Dapur</h1>
        <p className="text-gray-500">Masuk untuk memulai</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

        <Input
          name="email"
          type="email"
          placeholder="contoh@email.com"
          label="Email"
          icon={Mail}
          value={formData.email}
          onChange={handleChange}
          required
        />

        <Input
          name="password"
          type="password"
          placeholder="Minimal 6 karakter"
          label="Password"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
          required
        />

        <div className="pt-4">
          <Button type="submit" className="w-full py-3" disabled={isLoading}>
            {isLoading ? "Loading..." : "Masuk"}
          </Button>
        </div>
      </form>

      <p className="mt-6 text-gray-600">
        Belum punya akun?{" "}
        <Link
          to="/register"
          className="text-[#F08A5D] font-semibold hover:underline"
        >
          Daftar
        </Link>
      </p>
    </div>
  );
};

export default Login;
