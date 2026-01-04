import type { Recipe, RecipeFilters } from '../types/recipe';

export function filterRecipes(recipes: Recipe[], filters: RecipeFilters): Recipe[] {
  return recipes.filter((recipe) => {
    const matchesSearch =
      !filters.searchQuery ||
      recipe.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      recipe.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(recipe.category);

    const matchesIngredients =
      filters.ingredients.length === 0 ||
      filters.ingredients.some((filterIngredient) =>
        recipe.ingredients.some((recipeIngredient) =>
          recipeIngredient.toLowerCase().includes(filterIngredient.toLowerCase())
        )
      );

    return matchesSearch && matchesCategory && matchesIngredients;
  });
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getAllIngredients(recipes: Recipe[]): string[] {
  const ingredientsSet = new Set<string>();
  recipes.forEach((recipe) => {
    recipe.ingredients.forEach((ingredient) => {
      ingredientsSet.add(ingredient.trim());
    });
  });
  return Array.from(ingredientsSet).sort();
}

export function sortRecipes(recipes: Recipe[], sortBy: 'date' | 'title' | 'cookingTime'): Recipe[] {
  const sorted = [...recipes];

  switch (sortBy) {
    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title, 'ja'));
    case 'cookingTime':
      return sorted.sort((a, b) => (a.cookingTime || 0) - (b.cookingTime || 0));
    case 'date':
    default:
      return sorted.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }
}
