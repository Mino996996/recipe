import { useState, useMemo } from 'react';
import type { Recipe, RecipeFormData, RecipeFilters } from './types/recipe';
import { useLocalStorage } from './hooks/useLocalStorage';
import { filterRecipes, generateId, getAllIngredients } from './utils/recipeUtils';
import { SearchBar } from './components/SearchBar';
import { FilterPanel } from './components/FilterPanel';
import { RecipeList } from './components/RecipeList';
import { RecipeForm } from './components/RecipeForm';
import { RecipeDetail } from './components/RecipeDetail';

const CATEGORIES = ['和食', '洋食', '中華', 'その他'];

function App() {
  const [recipes, setRecipes] = useLocalStorage<Recipe[]>('recipes', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | undefined>(undefined);
  const [viewingRecipe, setViewingRecipe] = useState<Recipe | undefined>(undefined);

  const filters: RecipeFilters = {
    searchQuery,
    categories: selectedCategories,
    ingredients: selectedIngredients,
  };

  const filteredRecipes = useMemo(
    () => filterRecipes(recipes, filters),
    [recipes, filters]
  );

  const availableIngredients = useMemo(
    () => getAllIngredients(recipes),
    [recipes]
  );

  const handleSaveRecipe = (data: RecipeFormData) => {
    if (editingRecipe) {
      const updatedRecipe: Recipe = {
        ...editingRecipe,
        ...data,
        updatedAt: new Date().toISOString(),
      };
      setRecipes(recipes.map((r) => (r.id === editingRecipe.id ? updatedRecipe : r)));
      setEditingRecipe(undefined);
    } else {
      const newRecipe: Recipe = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setRecipes([newRecipe, ...recipes]);
    }
    setShowForm(false);
  };

  const handleDeleteRecipe = (id: string) => {
    setRecipes(recipes.filter((r) => r.id !== id));
  };

  const handleEditRecipe = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingRecipe(undefined);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedIngredients([]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-800">レシピメモ</h1>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 font-medium transition-colors"
            >
              + 新規レシピ
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1">
            <FilterPanel
              availableCategories={CATEGORIES}
              availableIngredients={availableIngredients}
              selectedCategories={selectedCategories}
              selectedIngredients={selectedIngredients}
              onCategoryChange={setSelectedCategories}
              onIngredientChange={setSelectedIngredients}
              onClearFilters={handleClearFilters}
            />
          </aside>

          <div className="lg:col-span-3">
            <div className="mb-4 text-gray-600">
              {filteredRecipes.length}件のレシピ
            </div>
            <RecipeList
              recipes={filteredRecipes}
              onView={setViewingRecipe}
              onEdit={handleEditRecipe}
              onDelete={handleDeleteRecipe}
            />
          </div>
        </div>
      </main>

      {showForm && (
        <RecipeForm
          recipe={editingRecipe}
          onSave={handleSaveRecipe}
          onCancel={handleCancelForm}
        />
      )}

      {viewingRecipe && (
        <RecipeDetail
          recipe={viewingRecipe}
          onClose={() => setViewingRecipe(undefined)}
          onEdit={handleEditRecipe}
        />
      )}
    </div>
  );
}

export default App;
