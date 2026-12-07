import RecipeCard from "@/app/components/RecipeCard";
import { recipes } from "@/app/data/recipes";

export default function Home() {
  return (
    <section className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </section>
  );
}
