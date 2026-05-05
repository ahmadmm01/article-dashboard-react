import { useState } from 'react';

export default function SearchFilterBar({
  searchValue = '',
  onSearchChange = null,
  filterOptions = [],
  onFilterChange = null,
  placeholder = 'Search...'
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
      {/* Search Input */}
      {onSearchChange && (
        <div>
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Filters */}
      {filterOptions.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {filterOptions.map((filter) => (
            <div key={filter.id} className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">{filter.label}</label>
              <select
                value={filter.value}
                onChange={(e) => onFilterChange?.(filter.id, e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {filter.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
