import React, { useEffect, useState } from "react";
import { Search, Loader } from "lucide-react";
import api from "../services/api";
import Card from "../components/Card";
import useAuthStore from "../store/authStore";

const Home = () => {
  const { user } = useAuthStore();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const categories = [
    { name: "Kue", icon: "🎂" },
    { name: "Lauk", icon: "🍗" },
    { name: "Minuman", icon: "🥤" },
    { name: "Jajanan", icon: "🍪" },
  ];

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      try {
        const response = await api.get(
          `/recipes?search=${search}&category=${category}`,
        );
        setRecipes(response.data.recipes);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchRecipes();
    }, 500); // Debounce

    return () => clearTimeout(timeoutId);
  }, [search, category]);

  return (
    <div className="pb-20">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-[#F08A5D] to-[#FF7F50] p-6 pb-12 rounded-b-3xl shadow-lg relative">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-white text-lg opacity-90">Selamat Datang,</h1>
            <h2 className="text-white text-2xl font-bold">
              {user?.name || "Tamu"}
            </h2>
          </div>
          <div className="bg-white/20 p-2 rounded-full">
            {/* Notification Icon placeholder */}
            <div className="w-2 h-2 bg-red-400 rounded-full absolute top-6 right-6 border border-white"></div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Cari menu..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 placeholder:text-gray-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-6">
        <h3 className="font-bold text-gray-800 text-lg mb-4">Kategori</h3>
        <div className="flex justify-between gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setCategory("")}
            className={`flex flex-col items-center gap-2 min-w-[70px] ${category === "" ? "opacity-100" : "opacity-60"}`}
          >
            <div
              className={`w-16 h-16 ${category === "" ? "bg-[#F08A5D] text-white" : "bg-white text-gray-600"} rounded-2xl shadow-sm flex items-center justify-center text-2xl transition-colors`}
            >
              🍽️
            </div>
            <span className="text-xs font-medium text-gray-600">Semua</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setCategory(cat.name === category ? "" : cat.name)}
              className={`flex flex-col items-center gap-2 min-w-[70px] ${category === cat.name ? "opacity-100" : "opacity-60"}`}
            >
              <div
                className={`w-16 h-16 ${category === cat.name ? "bg-[#F08A5D] text-white" : "bg-white text-gray-600"} rounded-2xl shadow-sm flex items-center justify-center text-2xl transition-colors`}
              >
                {cat.icon}
              </div>
              <span className="text-xs font-medium text-gray-600">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Menu */}
      <div className="px-6 mt-6">
        <h3 className="font-bold text-gray-800 text-lg mb-4">Menu Populer</h3>
        <div className="flex flex-col gap-4">
          {loading ? (
            <div className="flex justify-center p-8">
              <Loader className="animate-spin text-orange-500" />
            </div>
          ) : recipes.length > 0 ? (
            recipes.map((recipe) => <Card key={recipe._id} recipe={recipe} />)
          ) : (
            <p className="text-center text-gray-500 py-8">
              Tidak ada resep ditemukan.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
