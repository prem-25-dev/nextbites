export type Recipe = {
  id: number;
  title: string;
  cuisine: string;
  minutes: number;
};

export const recipes: Recipe[] = [
  { id: 1, title: "Masala Dosa", cuisine: "Indian", minutes: 40 },
  { id: 2, title: "Margherita Pizza", cuisine: "Italian", minutes: 30 },
  { id: 3, title: "Chicken Teriyaki", cuisine: "Japanese", minutes: 25 },
  { id: 4, title: "Greek Salad", cuisine: "Greek", minutes: 10 },
];
