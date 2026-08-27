import React from 'react';
import { REPAIR_PRIORITIES } from '../constants';

export const PriorityBadge = ({ priority }) => {
  const meta = REPAIR_PRIORITIES[priority] || REPAIR_PRIORITIES.NORMAL;

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${meta.color} tracking-wider`}>
      {meta.label}
    </span>
  );
};
