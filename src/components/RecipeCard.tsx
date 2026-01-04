import type { Recipe } from '../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  onView: (recipe: Recipe) => void;
  onEdit: (recipe: Recipe) => void;
  onDelete: (id: string) => void;
}

export function RecipeCard({ recipe, onView, onEdit, onDelete }: RecipeCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800">{recipe.title}</h3>
        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
          {recipe.category}
        </span>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">材料:</p>
        <div className="flex flex-wrap gap-2">
          {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
            >
              {ingredient}
            </span>
          ))}
          {recipe.ingredients.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs">
              +{recipe.ingredients.length - 3}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
        {recipe.cookingTime && (
          <span className="flex items-center gap-1">
            ⏱ {recipe.cookingTime}分
          </span>
        )}
        {recipe.difficulty && (
          <span className="flex items-center gap-1">
            📊 {recipe.difficulty}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onView(recipe)}
          className="flex-1 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          詳細
        </button>
        <button
          onClick={() => onEdit(recipe)}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
        >
          編集
        </button>
        <button
          onClick={() => {
            if (window.confirm('このレシピを削除しますか？')) {
              onDelete(recipe.id);
            }
          }}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          削除
        </button>
      </div>
    </div>
  );
}
