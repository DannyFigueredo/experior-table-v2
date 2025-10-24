import React from 'react';
import type { CommissionData } from '../types';
import type { SortConfig } from '../App';
import { SortIcon } from './SortIcon';

interface DataTableProps {
  data: CommissionData[];
  sortConfig: SortConfig;
  requestSort: (key: keyof CommissionData) => void;
}

const headers: { key: keyof CommissionData; label: string }[] = [
    { key: 'carrier', label: 'Carrier' },
    { key: 'product', label: 'Product' },
    { key: 'product_type', label: 'Product Type' },
    { key: 'comp_year', label: 'Comp Year' },
    { key: 'type', label: 'Type' },
    { key: 'factor', label: 'Factor' },
    { key: 'fa', label: 'FA' },
    { key: 'sfa', label: 'SFA' },
    { key: 'sm', label: 'SM' },
    { key: 'sm2', label: 'SM2' },
    { key: 'sm3', label: 'SM3' },
    { key: 'ed', label: 'ED' },
    { key: 'ed_plus', label: 'ED Plus' },
    { key: 'b1', label: 'B1' },
    { key: 'b2', label: 'B2' },
    { key: 'b3', label: 'B3' },
];

const DataTable: React.FC<DataTableProps> = ({ data, sortConfig, requestSort }) => {
  return (
    <div className="w-full overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
          <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
            <tr>
              {headers.map((header) => (
                <th key={header.key} scope="col" className="px-4 py-3 whitespace-nowrap font-semibold">
                  <div
                    onClick={() => requestSort(header.key)}
                    className="flex items-center gap-2 cursor-pointer select-none"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && requestSort(header.key)}
                    aria-label={`Sort by ${header.label}`}
                  >
                    {header.label}
                    <SortIcon
                      isSorted={sortConfig.key === header.key}
                      direction={sortConfig.key === header.key ? sortConfig.direction : 'ascending'}
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {data.length > 0 ? data.map((item, index) => (
              <tr key={index} className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                {headers.map((header) => (
                  <td 
                    key={header.key} 
                    className={`px-4 py-4 whitespace-nowrap ${header.key === 'product' ? 'max-w-xs' : ''}`}
                    title={header.key === 'product' ? String(item[header.key]) : undefined}
                  >
                    <div className={header.key === 'product' ? 'truncate' : ''}>
                        {item[header.key]}
                    </div>
                  </td>
                ))}
              </tr>
            )) : (
              <tr>
                <td colSpan={headers.length} className="text-center py-10 px-6 text-slate-500 dark:text-slate-400">
                  No results found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;