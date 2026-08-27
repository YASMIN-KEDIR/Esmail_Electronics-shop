import React from 'react';
import { REPAIR_STATUSES } from '../constants';

export const StatusBadge = ({ status }) => {
  const meta = REPAIR_STATUSES[status] || { label: status, color: 'bg-slate-800 text-slate-300 border-slate-700' };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold border ${meta.color} tracking-wide`}>
      {meta.label}
    </span>
  );
};
