import React, { useState, useMemo } from 'react';
import { Copy, Check, FileText, Code, Eye } from 'lucide-react';
import { formatCitation, formatInTextCitation } from '../../utils/citationFormats';
import { generatePlainText, generateHTML, generateBibTeX } from '../../utils/exportFormats';
import { CITATION_STYLES } from '../../utils/constants';
import Button from '../UI/Button';

const FormatPreview = ({
  references = [],
  style = CITATION_STYLES.APA,
  reference = null
}) => {
  const [previewFormat, setPreviewFormat] = useState('citation'); // 'citation', 'intext', 'bibliography', 'bibtex'
  const [copied, setCopied] = useState(false);

  const sampleReferences = useMemo(() => {
    if (reference) return [reference];
    if (references.length > 0) return references.slice(0, 3);

    return [
      {
        id: 'sample1',
        type: 'book',
        title: 'Sample Book Title',
        authors: ['John Smith', 'Jane Doe'],
        year: '2023',
        publisher: 'Academic Press',
        city: 'New York'
      },
      {
        id: 'sample2',
        type: 'journal',
        title: 'Sample Journal Article',
        authors: ['Alice Johnson'],
        year: '2023',
        journal: 'Journal of Examples',
        volume: '15',
        issue: '3',
        pages: '123-145'
      }
    ];
  }, [references, reference]);

  const formatOptions = [
    { value: 'citation', label: 'Full Citation', icon: FileText },
    { value: 'intext', label: 'In-Text Citation', icon: Code },
    { value: 'bibliography', label: 'Bibliography', icon: FileText },
    { value: 'bibtex', label: 'BibTeX', icon: Code }
  ];

  const getPreviewContent = () => {
    switch (previewFormat) {
      case 'citation':
        if (reference) {
          return formatCitation(reference, style);
        }
        return sampleReferences.map(ref => formatCitation(ref, style)).join('\n\n');

      case 'intext':
        if (reference) {
          return formatInTextCitation(reference, style);
        }
        return sampleReferences.map(ref => formatInTextCitation(ref, style)).join(', ');

      case 'bibliography':
        return generatePlainText(sampleReferences, style);

      case 'bibtex':
        return generateBibTeX(sampleReferences);

      default:
        return '';
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(getPreviewContent());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getFormatDescription = () => {
    const descriptions = {
      citation: 'Complete bibliographic reference as it would appear in a reference list',
      intext: 'Shortened citation for use within the text of your document',
      bibliography: 'Full bibliography with proper formatting and alphabetical ordering',
      bibtex: 'BibTeX format for use with LaTeX and reference management software'
    };
    return descriptions[previewFormat];
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-gray-900">Preview Format</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {formatOptions.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setPreviewFormat(value)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 flex flex-col items-center space-y-2 ${
                previewFormat === value
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium text-center">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <Eye className="w-5 h-5 text-blue-500 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900">
              {style.toUpperCase()} Style - {formatOptions.find(f => f.value === previewFormat)?.label}
            </h4>
            <p className="text-sm text-blue-700 mt-1">
              {getFormatDescription()}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Preview</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={copyToClipboard}
            icon={copied ? Check : Copy}
            className={copied ? 'text-green-600 border-green-200' : ''}
          >
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg">
          <div className="p-4">
            <pre className="font-mono text-sm leading-relaxed text-gray-800 whitespace-pre-wrap overflow-x-auto">
              {getPreviewContent()}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormatPreview;
