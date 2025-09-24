import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Calendar, 
  User, 
  BookOpen, 
  X, 
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useBibliography } from '../../hooks/useBibliography';
import Button from '../UI/Button';

const FilterPanel = ({ isOpen, onClose }) => {
  const {
    references,
    filterType,
    setFilterType,
    searchTerm,
    setSearchTerm,
    sortBy,
    sortOrder,
    setSort
  } = useBibliography();

  const [expandedSections, setExpandedSections] = useState({
    type: true,
    year: false,
    author: false,
    advanced: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleTypeFilter = (type) => {
    setFilterType(type === filterType ? 'all' : type);
  };

  const clearAllFilters = () => {
    setFilterType('all');
    setSearchTerm('');
  };

  if (!isOpen) return null;

  const types = [...new Set(references.map(ref => ref.type).filter(Boolean))].map(type => ({
    value: type,
    label: type.charAt(0).toUpperCase() + type.slice(1),
    count: references.filter(ref => ref.type === type).length
  }));

  return (
    <div className="bg-white border-l border-gray-200 w-80 p-6 overflow-y-auto">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <h3 className="text-lg font-medium text-gray-900">Filters</h3>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              disabled={filterType === 'all' && !searchTerm}
            >
              Clear All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              icon={X}
            />
          </div>
        </div>

        <div>
          <button
            onClick={() => toggleSection('type')}
            className="flex items-center justify-between w-full text-left"
          >
            <h4 className="text-sm font-semibold text-gray-900 flex items-center">
              <BookOpen className="w-4 h-4 mr-2" />
              Reference Type
            </h4>
            {expandedSections.type ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {expandedSections.type && (
            <div className="mt-3 space-y-2">
              <button
                onClick={() => handleTypeFilter('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                  filterType === 'all'
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span>All Types</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {references.length}
                </span>
              </button>

              {types.map(type => (
                <button
                  key={type.value}
                  onClick={() => handleTypeFilter(type.value)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                    filterType === type.value
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{type.label}</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{type.count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
