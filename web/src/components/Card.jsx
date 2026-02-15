import React from "react";
import { Clock } from "lucide-react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

const Card = ({ recipe }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-row h-32 md:h-auto md:flex-col border border-gray-100 items-center md:items-stretch">
      {/* Mobile: Image Left, Content Right. Desktop: Image Top, Content Bottom */}
      <div className="w-1/3 md:w-full h-full md:h-48 shrink-0">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex flex-col justify-between flex-grow w-full">
        <div>
          <h3 className="font-bold text-lg text-gray-800 line-clamp-1">
            {recipe.title}
          </h3>
          <div className="flex items-center text-gray-500 text-sm mt-1 gap-1">
            <Clock size={14} />
            <span>{recipe.duration} menit</span>
          </div>
        </div>

        <div className="mt-3 md:mt-4">
          <Button
            variant="primary"
            className="w-full text-sm py-1.5 md:py-2"
            onClick={() => navigate(`/recipes/${recipe._id}`)}
          >
            Lihat Detail
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Card;
