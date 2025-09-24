import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Filter, SortAsc, SortDesc } from 'lucide-react';
import { useBibliography } from '../../hooks/useBibliography';
import Button from '../UI/Button';

const SearchBar = ({
  onFocus,
  onBlur,
  showFilters = false,
  onToggleFilters
}) => {
  const {
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    sortBy,
    sortOrder,
    setSort,
    references
  } = useBibliography();

  const [isExpanded, setIsExpanded] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const suggestionsRef = useRef(null);

  useEffect(() => {
    if (searchTerm.length > 1) {
      const allTerms = new Set();

      references.forEach(ref => {
        if (ref.title) {
          const titleWords = ref.title.toLowerCase().split(/\s+/);
          titleWords.forEach(word => {
            if (word.length > 2 && word.includes(searchTerm.toLowerCase())) {
              allTerms.add(ref.title);
            }
          });
        }
        if (ref.authors) {
          const authors = Array.isArray(ref.authors) ? ref.authors : [ref.authors];
          authors.forEach(author => {
            if (author.toLowerCase().includes(searchTerm.toLowerCase())) {
              allTerms.add(author);
            }
          });
        }
        if (ref.publisher && ref.publisher.toLowerCase().includes(searchTerm.toLowerCase())) {
          allTerms.add(ref.publisher);
        }
        if (ref.journal && ref.journal.toLowerCase().includes(searchTerm.toLowerCase())) {
          allTerms.add(ref.journal);
        }
      });

      setSuggestions(Array.from(allTerms).slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [searchTerm, references]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current && 
        !searchRef.current.contains(event.target) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setShowSuggestions(value.length > 0 && suggestions.length > 0);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
    searchRef.current?.focus();
  };

  const clearSearch = () => {
    setSearchTerm('');
    setShowSuggestions(false);
    searchRef.current?.focus();
  };

  const handleSortToggle = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSort(sortBy, newOrder);
  };

  const getFilteredCount = () => {
    if (filterType === 'all') return references.length;
    return references.filter(ref => ref.type === filterType).length;
  };

  return (
    <div className="relative">
      <div className={`flex items-center transition-all duration-200 ${
        isExpanded ? 'w-full' : 'w-full max-w-lg'
      }`}>
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>

          <input
            ref={searchRef}
            type="text"
            placeholder="Search references..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            onFocus={() => {
              setIsExpanded(true);
              setShowSuggestions(suggestions.length > 0);
              onFocus && onFocus();
            }}
            onBlur={() => {
              setTimeout(() => {
                setIsExpanded(false);
                onBlur && onBlur();
              }, 200);
            }}
            className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />

          {searchTerm && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <button
                onClick={clearSearch}
                className="text-gray-400 hover:text-gray-500 focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <Button
          variant="outline"
          size="md"
          onClick={onToggleFilters}
          icon={Filter}
          className={`ml-2 ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : ''}`}
        >
          Filter
        </Button>

        <Button
          variant="outline"
          size="md"
          onClick={handleSortToggle}
          icon={sortOrder === 'asc' ? SortAsc : SortDesc}
          className="ml-2"
          title={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
        />
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          <div className="py-1">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
              >
                <div className="flex items-center">
                  <Search className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="truncate">{suggestion}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {(searchTerm || filterType !== 'all') && (
        <div className="mt-2 flex items-center space-x-2 text-sm text-gray-600">
          <span>Showing {getFilteredCount()} of {references.length} references</span>
          
          {searchTerm && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Search: "{searchTerm}"
              <button
                onClick={clearSearch}
                className="ml-1 text-blue-600 hover:text-blue-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          {filterType !== 'all' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              Type: {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              <button
                onClick={() => setFilterType('all')}
                className="ml-1 text-gray-600 hover:text-gray-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
