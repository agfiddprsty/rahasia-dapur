import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Button from "../components/Button";
import { Clock, BarChart, ArrowLeft, Heart, PlayCircle } from "lucide-react";
import useAuthStore from "../store/authStore";

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await api.get(`/recipes/${id}`);
        setRecipe(response.data);
      } catch (error) {
        console.error("Error fetching recipe:", error);
      } finally {
        setLoading(false);
      }
    };

    const checkFavorite = async () => {
      try {
        const res = await api.get("/users/favorites");
        const favorites = res.data;
        if (favorites.some((fav) => fav._id === id || fav === id)) {
          setIsFavorite(true);
        }
      } catch (error) {
        console.error(error);
      }
    };

    if (id) {
      fetchRecipe();
      if (user) checkFavorite();
    }
  }, [id, user]);

  const toggleFavorite = async () => {
    try {
      if (isFavorite) {
        await api.delete(`/users/favorite/${id}`);
        setIsFavorite(false);
      } else {
        await api.post(`/users/favorite/${id}`);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!recipe)
    return <div className="p-10 text-center">Resep tidak ditemukan</div>;

  return (
    <div className="bg-white min-h-screen pb-6">
      <div className="relative h-72">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-white p-2 rounded-full shadow-md text-gray-700 hover:bg-gray-100"
        >
          <ArrowLeft size={24} />
        </button>
        <button
          onClick={toggleFavorite}
          className="absolute top-6 right-6 bg-white p-2 rounded-full shadow-md text-gray-700 hover:bg-gray-100"
        >
          <Heart
            size={24}
            className={isFavorite ? "fill-red-500 text-red-500" : ""}
          />
        </button>
      </div>

      <div className="bg-white -mt-6 rounded-t-3xl relative p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {recipe.title}
        </h1>

        <div className="flex items-center gap-6 text-gray-500 text-sm mb-6">
          <div className="flex items-center gap-1">
            <Clock size={16} className="text-[#F08A5D]" />
            <span>{recipe.duration} Menit</span>
          </div>
          <div className="flex items-center gap-1">
            <BarChart size={16} className="text-[#F08A5D]" />
            <span>{recipe.difficulty}</span>
          </div>
        </div>

        <p className="text-gray-600 mb-6 leading-relaxed">
          {recipe.description}
        </p>

        <h3 className="font-bold text-lg text-gray-800 mb-4">Bahan-bahan</h3>
        <ul className="bg-orange-50 p-4 rounded-xl space-y-2 mb-6">
          {recipe.ingredients.map((ing, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="w-2 h-2 mt-2 rounded-full bg-[#F08A5D] shrink-0"></span>
              <span className="text-gray-700">{ing}</span>
            </li>
          ))}
        </ul>

        <h3 className="font-bold text-lg text-gray-800 mb-4">
          Langkah Memasak
        </h3>
        <div className="space-y-4 mb-8">
          {recipe.steps.map((step, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F08A5D] text-white flex items-center justify-center font-bold shrink-0">
                {idx + 1}
              </div>
              <p className="text-gray-700 mt-1">{step}</p>
            </div>
          ))}
        </div>

        {recipe.videoUrl && (
          <Button
            variant="primary"
            className="w-full flex items-center justify-center gap-2 py-3 mb-4"
            onClick={() => window.open(recipe.videoUrl, "_blank")}
          >
            <PlayCircle size={20} />
            Tonton Video Tutorial
          </Button>
        )}
      </div>
    </div>
  );
};

export default Detail;
