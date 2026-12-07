"use client";

import { useState } from "react";
import RecipeCard from "@/app/components/RecipeCard";
import type { Recipe } from "@/app/data/recipes";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const q = query.toLowerCase();
  const matches = recipes.filter(
    (r) => r.title.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)
  );

  return (
    <div>
      <input
        className="search"
        placeholder="Search recipes or cuisines"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {matches.length === 0 ? (
        <p className="empty">No recipes match "{query}".</p>
      ) : (
        <section className="recipe-grid">
          {matches.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </section>
      )}
    </div>
  );
}
