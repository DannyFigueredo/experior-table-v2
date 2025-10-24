import React, { useState, useMemo } from 'react';
import { commissionData } from './data';
import type { CommissionData } from './types';
import Header from './components/Header';
import DataTable from './components/DataTable';
import SearchInput from './components/SearchInput';
import CompYearFilter, { CompYearFilterType } from './components/CompYearFilter';

export type SortDirection = 'ascending' | 'descending';
export type SortConfig = { key: keyof CommissionData | null; direction: SortDirection };

const App: React.FC = () => {
  const [data] = useState<CommissionData[]>(commissionData);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'carrier', direction: 'ascending' });
  const [searchQuery, setSearchQuery] = useState('');
  const [compYearFilter, setCompYearFilter] = useState<CompYearFilterType>('All');

  const totalCarriers = useMemo(() => new Set(data.map(item => item.carrier)).size, [data]);
  const totalProducts = useMemo(() => data.length, [data]);


  const requestSort = (key: keyof CommissionData) => {
    let direction: SortDirection = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const filteredAndSortedData = useMemo(() => {
    let filteredItems = [...data];
    
    // Apply Comp Year Filter
    if (compYearFilter === '1st Year') {
        filteredItems = filteredItems.filter(item => item.comp_year === '1st Year');
    } else if (compYearFilter === 'Renewal') {
        filteredItems = filteredItems.filter(item => item.type === 'Renewal');
    }

    // Apply Search Query Filter
    if(searchQuery) {
        const lowercasedQuery = searchQuery.toLowerCase();
        filteredItems = filteredItems.filter(item => {
            return (
                item.carrier.toLowerCase().includes(lowercasedQuery) ||
                item.product.toLowerCase().includes(lowercasedQuery) ||
                item.product_type.toLowerCase().includes(lowercasedQuery)
            );
        });
    }

    if (sortConfig.key) {
      const { key, direction } = sortConfig;
      filteredItems.sort((a, b) => {
        const aValue = a[key];
        const bValue = b[key];

        const isPercentage = typeof aValue === 'string' && aValue.endsWith('%');
        
        let comparison = 0;
        if (isPercentage) {
            const aNum = parseFloat(aValue.slice(0, -1) || '0');
            const bNum = parseFloat(bValue.slice(0, -1) || '0');
            if (aNum > bNum) {
                comparison = 1;
            } else if (aNum < bNum) {
                comparison = -1;
            }
        } else {
            comparison = String(aValue).localeCompare(String(bValue), undefined, { numeric: true });
        }

        return direction === 'ascending' ? comparison : -comparison;
      });
    }
    return filteredItems;
  }, [data, sortConfig, searchQuery, compYearFilter]);


  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-screen-2xl mx-auto space-y-6">
        <Header totalCarriers={totalCarriers} totalProducts={totalProducts} />
        <main>
          <div className="bg-white dark:bg-slate-800 shadow-lg rounded-lg">
             <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-4">
                <SearchInput value={searchQuery} onChange={setSearchQuery} />
                <CompYearFilter currentFilter={compYearFilter} onFilterChange={setCompYearFilter} />
             </div>
             <DataTable 
                data={filteredAndSortedData}
                sortConfig={sortConfig}
                requestSort={requestSort}
             />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;