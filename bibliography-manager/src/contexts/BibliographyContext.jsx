import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const BibliographyContext = createContext();

const initialState = {
  references: [],
  currentStyle: 'apa',
  searchTerm: '',
  filterType: 'all',
  sortBy: 'title',
  sortOrder: 'asc',
  isLoading: false,
  error: null
};

const ActionTypes = {
  SET_REFERENCES: 'SET_REFERENCES',
  ADD_REFERENCE: 'ADD_REFERENCE',
  UPDATE_REFERENCE: 'UPDATE_REFERENCE',
  DELETE_REFERENCE: 'DELETE_REFERENCE',
  SET_STYLE: 'SET_STYLE',
  SET_SEARCH_TERM: 'SET_SEARCH_TERM',
  SET_FILTER_TYPE: 'SET_FILTER_TYPE',
  SET_SORT: 'SET_SORT',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

function bibliographyReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_REFERENCES:
      return { ...state, references: action.payload };
    
    case ActionTypes.ADD_REFERENCE:
      return {
        ...state,
        references: [...state.references, {
          id: uuidv4(),
          ...action.payload,
          dateAdded: new Date().toISOString()
        }]
      };
    
    case ActionTypes.UPDATE_REFERENCE:
      return {
        ...state,
        references: state.references.map(ref =>
          ref.id === action.payload.id ? { ...ref, ...action.payload } : ref
        )
      };
    
    case ActionTypes.DELETE_REFERENCE:
      return {
        ...state,
        references: state.references.filter(ref => ref.id !== action.payload)
      };
    
    case ActionTypes.SET_STYLE:
      return { ...state, currentStyle: action.payload };
    
    case ActionTypes.SET_SEARCH_TERM:
      return { ...state, searchTerm: action.payload };
    
    case ActionTypes.SET_FILTER_TYPE:
      return { ...state, filterType: action.payload };
    
    case ActionTypes.SET_SORT:
      return {
        ...state,
        sortBy: action.payload.sortBy || state.sortBy,
        sortOrder: action.payload.sortOrder || state.sortOrder
      };
    
    case ActionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload };
    
    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload };
    
    case ActionTypes.CLEAR_ERROR:
      return { ...state, error: null };
    
    default:
      return state;
  }
}

export function BibliographyProvider({ children }) {
  const [state, dispatch] = useReducer(bibliographyReducer, initialState);

  useEffect(() => {
    try {
      const savedReferences = localStorage.getItem('bibliography-references');
      const savedStyle = localStorage.getItem('bibliography-style');
      
      if (savedReferences) {
        dispatch({
          type: ActionTypes.SET_REFERENCES,
          payload: JSON.parse(savedReferences)
        });
      }
      
      if (savedStyle) {
        dispatch({
          type: ActionTypes.SET_STYLE,
          payload: savedStyle
        });
      }
    } catch (error) {
      dispatch({
        type: ActionTypes.SET_ERROR,
        payload: 'Failed to load saved data'
      });
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('bibliography-references', JSON.stringify(state.references));
    } catch (error) {
      dispatch({
        type: ActionTypes.SET_ERROR,
        payload: 'Failed to save references'
      });
    }
  }, [state.references]);

  useEffect(() => {
    localStorage.setItem('bibliography-style', state.currentStyle);
  }, [state.currentStyle]);

  const actions = {
    addReference: (reference) => {
      dispatch({ type: ActionTypes.ADD_REFERENCE, payload: reference });
    },
    
    updateReference: (reference) => {
      dispatch({ type: ActionTypes.UPDATE_REFERENCE, payload: reference });
    },
    
    deleteReference: (id) => {
      dispatch({ type: ActionTypes.DELETE_REFERENCE, payload: id });
    },
    
    setStyle: (style) => {
      dispatch({ type: ActionTypes.SET_STYLE, payload: style });
    },
    
    setSearchTerm: (term) => {
      dispatch({ type: ActionTypes.SET_SEARCH_TERM, payload: term });
    },
    
    setFilterType: (type) => {
      dispatch({ type: ActionTypes.SET_FILTER_TYPE, payload: type });
    },
    
    setSort: (sortBy, sortOrder) => {
      dispatch({ type: ActionTypes.SET_SORT, payload: { sortBy, sortOrder } });
    },
    
    setLoading: (loading) => {
      dispatch({ type: ActionTypes.SET_LOADING, payload: loading });
    },
    
    setError: (error) => {
      dispatch({ type: ActionTypes.SET_ERROR, payload: error });
    },
    
    clearError: () => {
      dispatch({ type: ActionTypes.CLEAR_ERROR });
    }
  };

  const value = {
    ...state,
    ...actions
  };

  return (
    <BibliographyContext.Provider value={value}>
      {children}
    </BibliographyContext.Provider>
  );
}

export function useBibliographyContext() {
  const context = useContext(BibliographyContext);
  if (!context) {
    throw new Error('useBibliographyContext must be used within a BibliographyProvider');
  }
  return context;
}
