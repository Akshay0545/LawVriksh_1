import React, { useState } from 'react';
import {
  Plus,
  Filter,
  SortAsc,
  SortDesc,
  Book,
  FileText,
  Globe,
  Users,
  GraduationCap,
  Newspaper,
} from 'lucide-react';
import { useBibliography } from '../../hooks/useBibliography';
import { CITATION_TYPES, SORT_OPTIONS } from '../../utils/constants';
import Button from '../UI/Button';

const Sidebar = ({ onAddReference }) => {
  const {
    filterType,
    setFilterType,
    sortBy,
    sortOrder,
    setSort,
    filterOptions,
    references,
  } = useBibliography();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const typeIcons = {
    [CITATION_TYPES.BOOK]: Book,
    [CITATION_TYPES.JOURNAL]: FileText,
    [CITATION_TYPES.WEBSITE]: Globe,
    [CITATION_TYPES.CONFERENCE]: Users,
    [CITATION_TYPES.THESIS]: GraduationCap,
    [CITATION_TYPES.NEWSPAPER]: Newspaper,
    [CITATION_TYPES.MAGAZINE]: FileText,
    [CITATION_TYPES.REPORT]: FileText,
    [CITATION_TYPES.PODCAST]: Globe,
    [CITATION_TYPES.VIDEO]: Globe,
  };

  const getTypeCount = (type) => references.filter((ref) => ref.type === type).length;

  const handleSortChange = (newSortBy) => {
    if (newSortBy === sortBy) {
      setSort(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSort(newSortBy, 'asc');
    }
  };

  if (isCollapsed) {
    return (
      <aside className="w-16 bg-white border-r border-gray-200 p-4">
        <div className="space-y-4">
          <Button
            onClick={() => setIsCollapsed(false)}
            variant="ghost"
            size="sm"
            className="w-8 h-8 p-0"
          >
            <Filter className="w-4 h-4" />
          </Button>
          <Button
            onClick={onAddReference}
            variant="primary"
            size="sm"
            className="w-8 h-8 p-0"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
      <div className="space-y-6">
        <Button
          onClick={onAddReference}
          variant="primary"
          size="lg"
          icon={Plus}
          className="w-full justify-center"
        >
          Add Reference
        </Button>

        <div className="flex justify-end">
          <Button
            onClick={() => setIsCollapsed(true)}
            variant="ghost"
            size="sm"
            className="text-gray-500"
          >
            Collapse
          </Button>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
            <Filter className="w-4 h-4 mr-2" />
            Filter by Type
          </h3>

          <div className="space-y-2">
            <button
              onClick={() => setFilterType('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                  filterType === 'all'
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
            >
              <span>All References</span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                {references.length}
              </span>
            </button>

            {filterOptions.types.map((type) => {
              const Icon = typeIcons[type] || FileText;
              const count = getTypeCount(type);

              return (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                    filterType === type
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="flex items-center">
                    <Icon className="w-4 h-4 mr-2" />
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
            {sortOrder === 'asc' ? (
              <SortAsc className="w-4 h-4 mr-2" />
            ) : (
              <SortDesc className="w-4 h-4 mr-2" />
            )}
            Sort by
          </h3>

          <div className="space-y-2">
            {SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSortChange(option.value)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                  sortBy === option.value
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span>{option.label}</span>
                {sortBy === option.value && (
                  <div className="flex items-center text-blue-600">
                    {sortOrder === 'asc' ? (
                      <SortAsc className="w-3 h-3" />
                    ) : (
                      <SortDesc className="w-3 h-3" />
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Stats</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Total References</span>
              <span className="font-medium">{references.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Unique Years</span>
              <span className="font-medium">{filterOptions.years.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Unique Authors</span>
              <span className="font-medium">{filterOptions.authors.length}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
