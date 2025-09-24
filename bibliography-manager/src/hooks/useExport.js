import { useState, useCallback } from 'react';
import { 
  generatePlainText, 
  generateHTML, 
  generateBibTeX, 
  generateRIS,
  downloadFile 
} from '../utils/exportFormats';
import { EXPORT_FORMATS, CITATION_STYLES } from '../utils/constants';

export function useExport() {
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState(null);

  const exportReferences = useCallback(async (references, format, style = CITATION_STYLES.APA, options = {}) => {
    setIsExporting(true);
    setExportError(null);

    try {
      let content = '';
      let filename = '';
      let mimeType = '';

      switch (format) {
        case EXPORT_FORMATS.PLAIN_TEXT:
          content = generatePlainText(references, style);
          filename = `bibliography-${style}.txt`;
          mimeType = 'text/plain';
          break;

        case EXPORT_FORMATS.HTML:
          content = generateHTML(references, style);
          filename = `bibliography-${style}.html`;
          mimeType = 'text/html';
          break;

        case EXPORT_FORMATS.BIBTEX:
          content = generateBibTeX(references);
          filename = 'bibliography.bib';
          mimeType = 'text/plain';
          break;

        case EXPORT_FORMATS.RIS:
          content = generateRIS(references);
          filename = 'bibliography.ris';
          mimeType = 'text/plain';
          break;

        case EXPORT_FORMATS.RTF:
          content = generateRTF(references, style);
          filename = `bibliography-${style}.rtf`;
          mimeType = 'application/rtf';
          break;

        default:
          throw new Error(`Unsupported export format: ${format}`);
      }

      if (options.download !== false) {
        downloadFile(content, filename, mimeType);
      }

      return { content, filename, mimeType };

    } catch (error) {
      setExportError(error.message);
      throw error;
    } finally {
      setIsExporting(false);
    }
  }, []);

  const copyToClipboard = useCallback(async (references, style = CITATION_STYLES.APA) => {
    try {
      const content = generatePlainText(references, style);
      await navigator.clipboard.writeText(content);
      return true;
    } catch (error) {
      setExportError('Failed to copy to clipboard');
      return false;
    }
  }, []);

  const printBibliography = useCallback((references, style = CITATION_STYLES.APA) => {
    const content = generateHTML(references, style);
    const printWindow = window.open('', '_blank');
    
    if (printWindow) {
      printWindow.document.write(content);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    } else {
      setExportError('Failed to open print window. Please check popup settings.');
    }
  }, []);

  const clearError = useCallback(() => {
    setExportError(null);
  }, []);

  return {
    isExporting,
    exportError,
    exportReferences,
    copyToClipboard,
    printBibliography,
    clearError
  };
}

// Generate RTF format
function generateRTF(references, style) {
  const plainText = generatePlainText(references, style);
  
  let rtf = '{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Times New Roman;}}';
  rtf += '\\f0\\fs24 ';
  
  const rtfContent = plainText
    .replace(/\\/g, '\\\\')
    .replace(/{/g, '\\{')
    .replace(/}/g, '\\}')
    .replace(/\n/g, '\\par ');
  
  rtf += rtfContent;
  rtf += '}';
  
  return rtf;
}
