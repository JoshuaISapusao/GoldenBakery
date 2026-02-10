import { Bread } from '../types';

interface BreadListProps {
  breads: Bread[];
}

export function BreadList({ breads }: BreadListProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Bread Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {breads.map((bread) => (
          <div
            key={bread.id}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-800">{bread.name}</h3>
              <span className="text-2xl font-bold text-green-600">
                ₱{bread.price.toFixed(2)}
              </span>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Recipe (per piece):
              </h4>
              <ul className="space-y-1">
                {Object.entries(bread.recipe).map(([ingredient, amount]) => (
                  <li
                    key={ingredient}
                    className="text-sm text-gray-600 flex justify-between"
                  >
                    <span>{ingredient}</span>
                    <span className="font-medium">{amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
