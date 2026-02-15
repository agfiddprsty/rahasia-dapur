import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import Input from "../components/Input";
import Button from "../components/Button";
import { Mail, Lock, User, ChefHat } from "lucide-react";
import logo from "../assets/logo.png";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { register, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Password tidak sama!");
      return;
    }
    const success = await register(
      formData.name,
      formData.email,
      formData.password,
    );
    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white max-w-md mx-auto shadow-xl">
      <div className="mb-6 flex flex-col items-center">
        <img src={logo} alt="Logo" className="w-28 h-28 mb-3 object-contain" />
        <h1 className="text-2xl font-bold text-gray-800">Daftar Akun</h1>
        <p className="text-gray-500">Daftar untuk memulai</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full space-y-3">
        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

        <Input
          name="name"
          type="text"
          placeholder="Masukkan nama lengkap"
          label="Nama Lengkap"
          icon={User}
          value={formData.name}
          onChange={handleChange}
          required
        />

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

        <Input
          name="confirmPassword"
          type="password"
          placeholder="Ulangi password"
          label="Konfirmasi Password"
          icon={Lock}
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        <div className="pt-4">
          <Button type="submit" className="w-full py-3" disabled={isLoading}>
            {isLoading ? "Loading..." : "Daftar Sekarang"}
          </Button>
        </div>
      </form>

      <p className="mt-6 text-gray-600">
        Sudah punya akun?{" "}
        <Link
          to="/login"
          className="text-[#F08A5D] font-semibold hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
