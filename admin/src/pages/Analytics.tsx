// admin/src/pages/Analytics.tsx

import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import mockDatabase from '../../../data/mock-database.json';

export const Analytics = () => {
  const [chartData, setChartData] = useState<any[]>([]);
  const [statusData, setStatusData] = useState<any[]>([]);

  useEffect(() => {
    // Prepare claim data for chart
    const claimsByDate: Record<string, number> = {};
    mockDatabase.claims.forEach((claim) => {
      const date = new Date(claim.claimDate).toLocaleDateString();
      claimsByDate[date] = (claimsByDate[date] || 0) + 1;
    });

    const chartData = Object.entries(claimsByDate).map(([date, count]) => ({
      date,
      claims: count
    }));
    setChartData(chartData);

    // Prepare eligibility status data
    const statusCount = {
      Eligible: mockDatabase.users.filter((u) => u.eligibility.status === 'Eligible').length,
      'Limited Access': mockDatabase.users.filter((u) => u.eligibility.status === 'Limited Access').length,
      'Not Eligible': mockDatabase.users.filter((u) => u.eligibility.status === 'Not Eligible').length
    };

    setStatusData(
      Object.entries(statusCount).map(([name, value]) => ({
        name,
        value
      }))
    );
  }, []);

  const COLORS = ['#22C55E', '#F97316', '#EF4444'];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-2">Track ZeroBite performance and user data</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Total Users</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {mockDatabase.users.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Total Claims</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {mockDatabase.claims.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Completed Claims</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {mockDatabase.claims.filter((c) => c.status === 'completed').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Eligible Users</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {mockDatabase.users.filter((u) => u.eligibility.status === 'Eligible').length}
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Claims Over Time */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Claims Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="claims" fill="#22C55E" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Eligibility Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Eligibility Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
