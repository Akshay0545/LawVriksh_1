import { useState, useCallback, useMemo } from 'react';
import { useBibliographyContext } from '../contexts/BibliographyContext';
import { validateRequiredFields } from '../utils/validators';

export function useBibliography() {
  const context = useBibliographyContext();
  const [editingId, setEditingId] = useState(null);

  // Filter and sort references according to search, filterType, sortBy, sortOrder
  const filteredReferences = useMemo(() => {
    let filtered = context.references;

    if (context.searchTerm) {
      const searchLower = context.searchTerm.toLowerCase();
      filtered = filtered.filter(ref =>
        (ref.title && ref.title.toLowerCase().includes(searchLower)) ||
        (ref.authors && (
          Array.isArray(ref.authors)
            ? ref.authors.some(author => author.toLowerCase().includes(searchLower))
            : ref.authors.toLowerCase().includes(searchLower)
        )) ||
        (ref.year && ref.year.toString().includes(searchLower)) ||
        (ref.journal && ref.journal.toLowerCase().includes(searchLower)) ||
        (ref.publisher && ref.publisher.toLowerCase().includes(searchLower))
      );
    }

    if (context.filterType !== 'all') {
      filtered = filtered.filter(ref => ref.type === context.filterType);
    }

    filtered.sort((a, b) => {
      let aValue, bValue;
      switch (context.sortBy) {
        case 'title':
          aValue = a.title || '';
          bValue = b.title || '';
          break;
        case 'author':
          aValue = Array.isArray(a.authors) ? a.authors[0] || '' : a.authors || '';
          bValue = Array.isArray(b.authors) ? b.authors[0] || '' : b.authors || '';
          break;
        case 'year':
          aValue = parseInt(a.year) || 0;
          bValue = parseInt(b.year) || 0;
          break;
        case 'type':
          aValue = a.type || '';
          bValue = b.type || '';
          break;
        case 'dateAdded':
          aValue = new Date(a.dateAdded || 0);
          bValue = new Date(b.dateAdded || 0);
          break;
        default:
          return 0;
      }

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (context.sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [context.references, context.searchTerm, context.filterType, context.sortBy, context.sortOrder]);

  const filterOptions = useMemo(() => {
    const types = [...new Set(context.references.map(ref => ref.type).filter(Boolean))];
    const years = [...new Set(context.references.map(ref => ref.year).filter(Boolean))].sort((a, b) => b - a);
    const authors = [...new Set(
      context.references.flatMap(ref =>
        Array.isArray(ref.authors) ? ref.authors : [ref.authors]
      ).filter(Boolean)
    )].sort();

    return { types, years, authors };
  }, [context.references]);

  const addReference = useCallback((reference) => {
    const validation = validateRequiredFields(reference);
    if (!validation.isValid) {
      context.setError(validation.errors[0]);
      return false;
    }

    context.addReference(reference);
    context.clearError();
    return true;
  }, [context]);

  const updateReference = useCallback((reference) => {
    const validation = validateRequiredFields(reference);
    if (!validation.isValid) {
      context.setError(validation.errors[0]);
      return false;
    }

    context.updateReference(reference);
    context.clearError();
    setEditingId(null);
    return true;
  }, [context]);

  const deleteReference = useCallback((id) => {
    if (window.confirm('Are you sure you want to delete this reference?')) {
      context.deleteReference(id);
    }
  }, [context]);

  const startEditing = useCallback((id) => {
    setEditingId(id);
  }, []);

  const cancelEditing = useCallback(() => {
    setEditingId(null);
  }, []);

  const getReferenceById = useCallback((id) => {
    return context.references.find(ref => ref.id === id);
  }, [context.references]);

  return {
    references: filteredReferences,
    allReferences: context.references,
    currentStyle: context.currentStyle,
    searchTerm: context.searchTerm,
    filterType: context.filterType,
    sortBy: context.sortBy,
    sortOrder: context.sortOrder,
    isLoading: context.isLoading,
    error: context.error,
    editingId,
    filterOptions,

    addReference,
    updateReference,
    deleteReference,
    setStyle: context.setStyle,
    setSearchTerm: context.setSearchTerm,
    setFilterType: context.setFilterType,
    setSort: context.setSort,
    setLoading: context.setLoading,
    setError: context.setError,
    clearError: context.clearError,
    startEditing,
    cancelEditing,
    getReferenceById
  };
}
