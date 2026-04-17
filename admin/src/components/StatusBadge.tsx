// admin/src/components/StatusBadge.tsx

import React from 'react';

interface StatusBadgeProps {
  status: 'Eligible' | 'Limited Access' | 'Not Eligible';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStyles = () => {
    switch (status) {
      case 'Eligible':
        return 'bg-green-100 text-green-700';
      case 'Limited Access':
        return 'bg-yellow-100 text-yellow-700';
      case 'Not Eligible':
        return 'bg-red-100 text-red-700';
    }
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStyles()}`}
    >
      {status}
    </span>
  );
};
