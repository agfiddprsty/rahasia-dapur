import React, { useEffect, useState } from "react";
import api from "../services/api";
import Card from "../components/Card";
import { ArrowLeft, Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await api.get("/users/favorites");
        setFavorites(response.data);
      } catch (error) {
        console.error("Error fetching favorites:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F9F9] p-6 pb-20">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-200 rounded-full"
        >
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Favorit Saya</h1>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="flex justify-center p-8">
            <Loader className="animate-spin text-orange-500" />
          </div>
        ) : favorites.length > 0 ? (
          favorites.map((recipe) => <Card key={recipe._id} recipe={recipe} />)
        ) : (
          <div className="text-center py-20 text-gray-500">
            <p>Belum ada resep favorit.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
