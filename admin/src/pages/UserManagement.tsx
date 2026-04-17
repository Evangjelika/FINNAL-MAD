// admin/src/pages/UserManagement.tsx

import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import mockDatabase from '../../../data/mock-database.json';

export const UserManagement = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setUsers(mockDatabase.users);
  }, []);

  const getEligibilityIcon = (status: string) => {
    switch (status) {
      case 'Eligible':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'Limited Access':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const filteredUsers =
    filter === 'all'
      ? users
      : users.filter((u) => u.eligibility.status === filter);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-2">Manage and monitor user accounts</p>
        </div>

        {/* Filter */}
        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'all'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            All ({users.length})
          </button>
          <button
            onClick={() => setFilter('Eligible')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'Eligible'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            Eligible (
            {users.filter((u) => u.eligibility.status === 'Eligible').length})
          </button>
          <button
            onClick={() => setFilter('Limited Access')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'Limited Access'
                ? 'bg-yellow-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            Limited (
            {users.filter((u) => u.eligibility.status === 'Limited Access')
              .length}
            )
          </button>
          <button
            onClick={() => setFilter('Not Eligible')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'Not Eligible'
                ? 'bg-red-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            Not Eligible (
            {users.filter((u) => u.eligibility.status === 'Not Eligible')
              .length}
            )
          </button>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Income
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Dependents
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Score
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Claims
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    Rp {user.income.toLocaleString('id-ID')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {user.dependents}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getEligibilityIcon(user.eligibility.status)}
                      <StatusBadge status={user.eligibility.status} />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                    {user.eligibility.score}/100
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {user.claimCount}
                  </td>
                  <td className="px-6 py-4">
                    <button className="px-3 py-1 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition">
                      Review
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
