export type Recipe = {
  id: number;
  title: string;
  cuisine: string;
  minutes: number;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Masala Dosa",
    cuisine: "Indian",
    minutes: 40,
    ingredients: ["Rice", "Urad dal", "Potatoes", "Mustard seeds", "Turmeric"],
    steps: ["Soak rice and dal overnight", "Grind into a batter and ferment", "Spread thin on a hot pan", "Fill with spiced potatoes and serve"],
  },
  {
    id: 2,
    title: "Margherita Pizza",
    cuisine: "Italian",
    minutes: 30,
    ingredients: ["Flour", "Yeast", "Tomato sauce", "Mozzarella", "Basil"],
    steps: ["Knead the dough and let it rise", "Stretch into a round", "Top with sauce and cheese", "Bake at 250°C until golden"],
  },
  {
    id: 3,
    title: "Chicken Teriyaki",
    cuisine: "Japanese",
    minutes: 25,
    ingredients: ["Chicken thighs", "Soy sauce", "Mirin", "Sugar", "Sesame seeds"],
    steps: ["Simmer soy, mirin and sugar into a sauce", "Pan-sear the chicken until cooked", "Glaze with the sauce", "Sprinkle sesame and serve"],
  },
  {
    id: 4,
    title: "Greek Salad",
    cuisine: "Greek",
    minutes: 10,
    ingredients: ["Tomatoes", "Cucumber", "Red onion", "Feta", "Olive oil"],
    steps: ["Chop the vegetables", "Add olives and feta", "Dress with olive oil and oregano"],
  },
];

export function getRecipe(id: number): Recipe | undefined {
  return recipes.find((r) => r.id === id);
}
