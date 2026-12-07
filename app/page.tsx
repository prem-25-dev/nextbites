import RecipeGrid from "@/app/components/RecipeGrid";
import { recipes } from "@/app/data/recipes";

export default function Home() {
  return <RecipeGrid recipes={recipes} />;
}
