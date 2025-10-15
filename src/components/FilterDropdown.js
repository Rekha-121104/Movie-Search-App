import React from 'react';

/**
 * FilterDropdown Component
 * Provides type filtering options for search results
 */
const FilterDropdown = ({ selectedType, onTypeChange }) => {
  const typeOptions = [
    { value: '', label: 'All Types' },
    { value: 'movie', label: 'Movies' },
    { value: 'series', label: 'TV Series' },
    { value: 'episode', label: 'Episodes' }
  ];

  /**
   * Handles type selection change
   * @param {Event} e - Select change event
   */
  const handleTypeChange = (e) => {
    onTypeChange(e.target.value);
  };

  return (
    <div className="w-full md:w-48">
      <select
        value={selectedType}
        onChange={handleTypeChange}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors bg-white"
      >
        {typeOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterDropdown;
