import type { Recipe } from '../types/recipe';

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
  onEdit: (recipe: Recipe) => void;
}

export function RecipeDetail({ recipe, onClose, onEdit }: RecipeDetailProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">{recipe.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <div className="flex flex-wrap gap-3 items-center">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                {recipe.category}
              </span>
              {recipe.cookingTime && (
                <span className="text-gray-600">⏱ {recipe.cookingTime}分</span>
              )}
              {recipe.difficulty && (
                <span className="text-gray-600">📊 {recipe.difficulty}</span>
              )}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">材料</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-gray-700"
                >
                  <span className="text-blue-500 mt-1">•</span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">作り方</h3>
            <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {recipe.instructions}
            </div>
          </div>

          <div className="text-sm text-gray-500 border-t pt-4">
            <p>作成日: {new Date(recipe.createdAt).toLocaleDateString('ja-JP')}</p>
            {recipe.updatedAt !== recipe.createdAt && (
              <p>更新日: {new Date(recipe.updatedAt).toLocaleDateString('ja-JP')}</p>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => {
                onEdit(recipe);
                onClose();
              }}
              className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 font-medium"
            >
              編集
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 font-medium"
            >
              閉じる
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
