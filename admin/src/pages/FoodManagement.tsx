// admin/src/pages/FoodManagement.tsx

import React, { useState } from 'react';
import { Plus, Edit2, Trash2, MapPin } from 'lucide-react';
import manaoLocations from '../../../data/manado-locations.json';

export const FoodManagement = () => {
  const [foods, setFoods] = useState([
    ...manaoLocations.restaurants,
    ...manaoLocations.supermarkets
  ]);
  const [isAddingFood, setIsAddingFood] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Restaurant',
    discount: 25,
    freeFood: false,
    address: '',
    phone: ''
  });

  const handleAddFood = (e: React.FormEvent) => {
    e.preventDefault();
    // Add food logic
    setIsAddingFood(false);
    setFormData({
      name: '',
      category: 'Restaurant',
      discount: 25,
      freeFood: false,
      address: '',
      phone: ''
    });
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Food Management</h1>
            <p className="text-gray-600 mt-2">Manage restaurants and supermarkets</p>
          </div>
          <button
            onClick={() => setIsAddingFood(true)}
            className="flex items-center gap-2 bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition"
          >
            <Plus className="w-5 h-5" />
            Add Food
          </button>
        </div>

        {/* Add Food Modal */}
        {isAddingFood && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Food</h2>
              <form onSubmit={handleAddFood} className="space-y-4">
                <input
                  type="text"
                  placeholder="Food Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option>Restaurant</option>
                  <option>Supermarket</option>
                </select>
                <select
                  value={formData.discount}
                  onChange={(e) =>
                    setFormData({ ...formData, discount: Number(e.target.value) })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value={25}>25% Discount</option>
                  <option value={50}>50% Discount</option>
                  <option value={75}>75% Discount</option>
                </select>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.freeFood}
                    onChange={(e) =>
                      setFormData({ ...formData, freeFood: e.target.checked })
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700 font-medium">Free Food Available</span>
                </label>
                <input
                  type="text"
                  placeholder="Address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingFood(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Foods Table */}
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Discount
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Free Food
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {foods.map((food) => (
                <tr
                  key={food.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {food.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                      {food.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    {food.freeFood ? (
                      <span className="text-red-600">🎉 Free</span>
                    ) : (
                      `${food.discount}%`
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {food.freeFood ? (
                      <span className="text-green-600 font-semibold">Yes</span>
                    ) : (
                      <span className="text-gray-500">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {food.address}
                    </div>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
