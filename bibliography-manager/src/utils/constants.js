// Citation Types
export const CITATION_TYPES = {
  BOOK: 'book',
  JOURNAL: 'journal',
  WEBSITE: 'website',
  CONFERENCE: 'conference',
  THESIS: 'thesis',
  REPORT: 'report',
  NEWSPAPER: 'newspaper',
  MAGAZINE: 'magazine',
  PODCAST: 'podcast',
  VIDEO: 'video'
};

// Citation Styles
export const CITATION_STYLES = {
  APA: 'apa',
  MLA: 'mla',
  CHICAGO: 'chicago',
  IEEE: 'ieee'
};

// Export Formats
export const EXPORT_FORMATS = {
  PLAIN_TEXT: 'text',
  HTML: 'html',
  PDF: 'pdf',
  RTF: 'rtf',
  BIBTEX: 'bibtex',
  RIS: 'ris'
};

// Field Labels
export const FIELD_LABELS = {
  title: 'Title',
  authors: 'Authors',
  year: 'Year',
  publisher: 'Publisher',
  journal: 'Journal',
  volume: 'Volume',
  issue: 'Issue',
  pages: 'Pages',
  doi: 'DOI',
  url: 'URL',
  accessDate: 'Access Date',
  isbn: 'ISBN',
  edition: 'Edition',
  city: 'City',
  conference: 'Conference',
  institution: 'Institution'
};

// Required fields per citation type
export const REQUIRED_FIELDS = {
  [CITATION_TYPES.BOOK]: ['title', 'authors', 'year', 'publisher'],
  [CITATION_TYPES.JOURNAL]: ['title', 'authors', 'year', 'journal', 'volume', 'pages'],
  [CITATION_TYPES.WEBSITE]: ['title', 'authors', 'year', 'url', 'accessDate'],
  [CITATION_TYPES.CONFERENCE]: ['title', 'authors', 'year', 'conference', 'pages'],
  [CITATION_TYPES.THESIS]: ['title', 'authors', 'year', 'institution'],
  [CITATION_TYPES.REPORT]: ['title', 'authors', 'year', 'institution'],
  [CITATION_TYPES.NEWSPAPER]: ['title', 'authors', 'year', 'publisher'],
  [CITATION_TYPES.MAGAZINE]: ['title', 'authors', 'year', 'publisher'],
  [CITATION_TYPES.PODCAST]: ['title', 'authors', 'year', 'url'],
  [CITATION_TYPES.VIDEO]: ['title', 'authors', 'year', 'url']
};

// Sort options
export const SORT_OPTIONS = [
  { value: 'title', label: 'Title' },
  { value: 'author', label: 'Author' },
  { value: 'year', label: 'Year' },
  { value: 'type', label: 'Type' },
  { value: 'dateAdded', label: 'Date Added' }
];
