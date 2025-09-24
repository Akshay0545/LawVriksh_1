import { CITATION_STYLES } from './constants';
import { formatCitation } from './citationFormats';

// Generate plain text bibliography
export const generatePlainText = (references, style = CITATION_STYLES.APA) => {
  if (!references || references.length === 0) return '';

  const citations = references
    .sort((a, b) => {
      const aAuthor = Array.isArray(a.authors) ? a.authors[0] : a.authors || '';
      const bAuthor = Array.isArray(b.authors) ? b.authors[0] : b.authors || '';
      return aAuthor.localeCompare(bAuthor);
    })
    .map(ref => formatCitation(ref, style))
    .join('\n\n');

  return citations;
};

// Generate HTML bibliography
export const generateHTML = (references, style = CITATION_STYLES.APA) => {
  if (!references || references.length === 0) return '';

  const citations = references
    .sort((a, b) => {
      const aAuthor = Array.isArray(a.authors) ? a.authors[0] : a.authors || '';
      const bAuthor = Array.isArray(b.authors) ? b.authors[0] : b.authors || '';
      return aAuthor.localeCompare(bAuthor);
    })
    .map(ref => `<p class="citation">${formatCitation(ref, style)}</p>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Bibliography - ${style.toUpperCase()} Style</title>
  <style>
    body { font-family: 'Times New Roman', serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; }
    h1 { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 30px; }
    .citation { margin-bottom: 20px; text-indent: -36px; padding-left: 36px; }
  </style>
</head>
<body>
  <h1>References</h1>
  ${citations}
</body>
</html>`;
};

// Generate BibTeX format
export const generateBibTeX = (references) => {
  if (!references || references.length === 0) return '';

  return references.map(ref => {
    const id = generateBibTeXKey(ref);
    const type = getBibTeXType(ref.type);

    let entry = `@${type}{${id},\n`;
    if (ref.title) entry += `  title = {${ref.title}},\n`;
    if (ref.authors) {
      const authors = Array.isArray(ref.authors) ? ref.authors.join(' and ') : ref.authors;
      entry += `  author = {${authors}},\n`;
    }
    if (ref.year) entry += `  year = {${ref.year}},\n`;
    if (ref.publisher) entry += `  publisher = {${ref.publisher}},\n`;
    if (ref.journal) entry += `  journal = {${ref.journal}},\n`;
    if (ref.volume) entry += `  volume = {${ref.volume}},\n`;
    if (ref.issue) entry += `  number = {${ref.issue}},\n`;
    if (ref.pages) entry += `  pages = {${ref.pages}},\n`;
    if (ref.doi) entry += `  doi = {${ref.doi}},\n`;
    if (ref.url) entry += `  url = {${ref.url}},\n`;
    if (ref.isbn) entry += `  isbn = {${ref.isbn}},\n`;

    entry += '}';
    return entry;
  }).join('\n\n');
};

const generateBibTeXKey = (ref) => {
  const author = Array.isArray(ref.authors) ? ref.authors[0] : ref.authors || 'Unknown';
  const lastName = author.split(' ').pop().toLowerCase().replace(/[^a-z]/g, '');
  const year = ref.year || 'nodate';
  const title = ref.title ? ref.title.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '') : 'notitle';

  return `${lastName}${year}${title}`;
};

const getBibTeXType = (type) => {
  const typeMap = {
    book: 'book',
    journal: 'article',
    website: 'misc',
    conference: 'inproceedings',
    thesis: 'phdthesis',
    report: 'techreport',
    newspaper: 'article',
    magazine: 'article'
  };
  return typeMap[type] || 'misc';
};

// Generate RIS format
export const generateRIS = (references) => {
  if (!references || references.length === 0) return '';

  return references.map(ref => {
    let entry = `TY  - ${getRISType(ref.type)}\n`;

    if (ref.title) entry += `TI  - ${ref.title}\n`;
    if (ref.authors) {
      const authors = Array.isArray(ref.authors) ? ref.authors : [ref.authors];
      authors.forEach(author => {
        entry += `AU  - ${author}\n`;
      });
    }
    if (ref.year) entry += `PY  - ${ref.year}\n`;
    if (ref.publisher) entry += `PB  - ${ref.publisher}\n`;
    if (ref.journal) entry += `JO  - ${ref.journal}\n`;
    if (ref.volume) entry += `VL  - ${ref.volume}\n`;
    if (ref.issue) entry += `IS  - ${ref.issue}\n`;
    if (ref.pages) entry += `SP  - ${ref.pages}\n`;
    if (ref.doi) entry += `DO  - ${ref.doi}\n`;
    if (ref.url) entry += `UR  - ${ref.url}\n`;
    if (ref.isbn) entry += `SN  - ${ref.isbn}\n`;

    entry += 'ER  - \n';
    return entry;
  }).join('\n');
};

const getRISType = (type) => {
  const typeMap = {
    book: 'BOOK',
    journal: 'JOUR',
    website: 'ELEC',
    conference: 'CONF',
    thesis: 'THES',
    report: 'RPRT',
    newspaper: 'NEWS',
    magazine: 'MGZN'
  };
  return typeMap[type] || 'GEN';
};

// Export file helper
export const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
