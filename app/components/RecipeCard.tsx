import Link from "next/link";
import type { Recipe } from "@/app/data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="recipe-card">
      <h2>{recipe.title}</h2>
      <p>{recipe.cuisine}</p>
      <p>{recipe.minutes} min</p>
    </Link>
  );
}
