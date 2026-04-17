// admin/src/pages/Dashboard.tsx

import React, { useState, useEffect } from 'react';
import { Users,Food, TrendingUp, AlertCircle } from 'lucide-react';
import mockDatabase from '../../../data/mock-database.json';

export const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalFoods: 0,
    totalClaims: 0,
    completedClaims: 0
  });

  useEffect(() => {
    // Calculate stats from mock data
    setStats({
      totalUsers: mockDatabase.users.length,
      activeUsers: mockDatabase.users.length,
      totalFoods: 0, // Will be loaded from food data
      totalClaims: mockDatabase.claims.length,
      completedClaims: mockDatabase.claims.filter((c) => c.status === 'completed').length
    });
  }, []);

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 border-${color}-500`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <Icon className={`w-12 h-12 text-${color}-500 opacity-20`} />
      </div>
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to ZeroBite Admin Panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <StatCard
            icon={Users}
            label="Total Users"
            value={stats.totalUsers}
            color="blue"
          />
          <StatCard
            icon={Users}
            label="Active Users"
            value={stats.activeUsers}
            color="green"
          />
          <StatCard
            icon={Food}
            label="Available Foods"
            value="12"
            color="orange"
          />
          <StatCard
            icon={TrendingUp}
            label="Total Claims"
            value={stats.totalClaims}
            color="purple"
          />
          <StatCard
            icon={AlertCircle}
            label="Completed Claims"
            value={stats.completedClaims}
            color="red"
          />
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-sm font-semibold text-gray-700 py-3">
                    User
                  </th>
                  <th className="text-left text-sm font-semibold text-gray-700 py-3">
                    Action
                  </th>
                  <th className="text-left text-sm font-semibold text-gray-700 py-3">
                    Date
                  </th>
                  <th className="text-left text-sm font-semibold text-gray-700 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockDatabase.claims.slice(0, 5).map((claim) => (
                  <tr key={claim.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 text-sm text-gray-700">
                      {
                        mockDatabase.users.find((u) => u.id === claim.userId)
                          ?.name
                      }
                    </td>
                    <td className="py-3 text-sm text-gray-700">
                      Claimed food from {claim.foodName}
                    </td>
                    <td className="py-3 text-sm text-gray-500">
                      {new Date(claim.claimDate).toLocaleDateString()}
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          claim.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {claim.status.charAt(0).toUpperCase() +
                          claim.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
