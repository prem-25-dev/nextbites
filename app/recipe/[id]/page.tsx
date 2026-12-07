import { getRecipe, recipes } from "@/app/data/recipes";

export function generateStaticParams() {
  return recipes.map((r) => ({ id: String(r.id) }));
}

export default async function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = getRecipe(Number(id));

  if (!recipe) {
    return <p>Recipe not found.</p>;
  }

  return (
    <article className="detail">
      <h1>{recipe.title}</h1>
      <p>
        {recipe.cuisine} · {recipe.minutes} min
      </p>
      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h2>Steps</h2>
      <ol>
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </article>
  );
}
