import { REQUIRED_FIELDS } from './constants';

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateDOI = (doi) => {
  const doiRegex = /^10\.\d{4,}\/[-._;()\/:a-zA-Z0-9]+$/;
  return doiRegex.test(doi);
};

export const validateISBN = (isbn) => {
  const cleanISBN = isbn.replace(/[-\s]/g, '');
  return cleanISBN.length === 10 || cleanISBN.length === 13;
};

export const validateYear = (year) => {
  const currentYear = new Date().getFullYear();
  const yearNum = parseInt(year, 10);
  return yearNum >= 1000 && yearNum <= currentYear + 10;
};

export const validatePages = (pages) => {
  const pageRegex = /^\d+(-\d+)?$/;
  return pageRegex.test(pages);
};

export const validateRequiredFields = (citation) => {
  if (!citation.type) return { isValid: false, errors: ['Citation type is required'] };
  
  const required = REQUIRED_FIELDS[citation.type] || [];
  const errors = [];
  
  required.forEach(field => {
    if (!citation[field] || citation[field].toString().trim() === '') {
      errors.push(`${field.charAt(0).toUpperCase() + field.slice(1)} is required for ${citation.type} citations`);
    }
  });
  
  if (citation.year && !validateYear(citation.year)) {
    errors.push('Please enter a valid year');
  }
  
  if (citation.url && !validateURL(citation.url)) {
    errors.push('Please enter a valid URL');
  }
  
  if (citation.doi && !validateDOI(citation.doi)) {
    errors.push('Please enter a valid DOI');
  }
  
  if (citation.isbn && !validateISBN(citation.isbn)) {
    errors.push('Please enter a valid ISBN');
  }
  
  if (citation.pages && !validatePages(citation.pages)) {
    errors.push('Please enter valid page numbers (e.g., 123 or 123-145)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};
