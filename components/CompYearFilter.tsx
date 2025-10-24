import React from 'react';

export type CompYearFilterType = 'All' | '1st Year' | 'Renewal';

interface CompYearFilterProps {
  currentFilter: CompYearFilterType;
  onFilterChange: (filter: CompYearFilterType) => void;
}

const CompYearFilter: React.FC<CompYearFilterProps> = ({ currentFilter, onFilterChange }) => {
  const filters: CompYearFilterType[] = ['All', '1st Year', 'Renewal'];

  const getButtonClasses = (filter: CompYearFilterType) => {
    const baseClasses = 'px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800';
    if (filter === currentFilter) {
      return `${baseClasses} bg-primary-500 text-white hover:bg-primary-600`;
    }
    return `${baseClasses} bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600`;
  };

  return (
    <div>
      <span className="sr-only">Filter by commission year</span>
      <div className="relative z-0 inline-flex shadow-sm rounded-md" role="group">
        {filters.map((filter, index) => (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            className={`${getButtonClasses(filter)} ${
              index === 0 ? 'rounded-l-md' : ''
            } ${
              index === filters.length - 1 ? 'rounded-r-md' : ''
            } ${
              index > 0 ? '-ml-px' : ''
            }`}
            aria-pressed={filter === currentFilter}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CompYearFilter;
