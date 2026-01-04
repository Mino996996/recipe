export type Recipe = {
  id: string;
  title: string;
  category: string;
  ingredients: string[];
  instructions: string;
  cookingTime?: number;
  difficulty?: string;
  createdAt: string;
  updatedAt: string;
};

export type RecipeCategory = '和食' | '洋食' | '中華' | 'その他';

export type RecipeDifficulty = '簡単' | '普通' | '難しい';

export type RecipeFormData = {
  title: string;
  category: string;
  ingredients: string[];
  instructions: string;
  cookingTime?: number;
  difficulty?: string;
};

export type RecipeFilters = {
  searchQuery: string;
  categories: string[];
  ingredients: string[];
};
