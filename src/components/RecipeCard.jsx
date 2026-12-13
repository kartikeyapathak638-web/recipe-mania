import React from 'react';
import { Link } from 'react-router';

function RecipeCard({ recipe }) {
  const {id,prepTimeMinutes,cookTimeMinutes,image,name,difficulty,rating,cuisine}=recipe
  const totalTime = prepTimeMinutes + cookTimeMinutes;

  return (
    <Link
      to={`/recipe/${id}`}
      className="brutal press bg-card flex flex-col"
    >
      <img
        src={image}
        alt={name}
        className="h-48 w-full object-cover border-b-[3px] border-text"
      />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-lg uppercase mb-3">
          {name}
        </h3>
        <p className="self-start border-2 border-text bg-blue px-2 py-0.5 text-sm font-bold mb-4">
          {cuisine} / {difficulty}
        </p>
        <div className="mt-auto flex justify-between items-center text-sm font-bold border-t-[3px] border-text pt-3">
          <span className="flex items-center gap-1">
            <svg className="w-5 h-5 fill-yellow stroke-text stroke-2" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {rating}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4 stroke-text fill-none" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {totalTime} mins
          </span>
        </div>
      </div>
    </Link>
  );
}

export default RecipeCard;