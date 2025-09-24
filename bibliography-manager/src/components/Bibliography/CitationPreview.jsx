import React, { useState } from 'react';
import { Copy, Check, Eye, FileText, Code } from 'lucide-react';
import { formatCitation, formatInTextCitation } from '../../utils/citationFormats';
import { generatePlainText, generateBibTeX } from '../../utils/exportFormats';
import { CITATION_STYLES } from '../../utils/constants';
import Button from '../UI/Button';

const CitationPreview = ({ reference, style = CITATION_STYLES.APA }) => {
  const [previewFormat, setPreviewFormat] = useState('citation');
  const [copied, setCopied] = useState(false);

  const formatOptions = [
    { value: 'citation', label: 'Full Citation', icon: FileText },
    { value: 'intext', label: 'In-Text Citation', icon: Code },
    { value: 'bibliography', label: 'Bibliography Format', icon: FileText },
    { value: 'bibtex', label: 'BibTeX', icon: Code }
  ];

  const getPreviewContent = () => {
    switch (previewFormat) {
      case 'citation':
        return formatCitation(reference, style);
      case 'intext':
        return formatInTextCitation(reference, style);
      case 'bibliography':
        return generatePlainText([reference], style);
      case 'bibtex':
        return generateBibTeX([reference]);
      default:
        return formatCitation(reference, style);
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
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Citation Preview</h3>
          <p className="text-sm text-gray-500">
            {style.toUpperCase()} Style - {formatOptions.find(f => f.value === previewFormat)?.label}
          </p>
        </div>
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

      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Preview Format</h4>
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
              <span className="text-xs font-medium text-center">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <Eye className="w-5 h-5 text-blue-500 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900">
              {formatOptions.find(f => f.value === previewFormat)?.label}
            </h4>
            <p className="text-sm text-blue-700 mt-1">
              {getFormatDescription()}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg">
        <div className="p-4">
          <pre className="font-mono text-sm leading-relaxed text-gray-800 whitespace-pre-wrap overflow-x-auto">
            {getPreviewContent()}
          </pre>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Reference Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div>
            <span className="font-medium text-gray-600">Type:</span>
            <span className="ml-2 text-gray-900 capitalize">{reference.type}</span>
          </div>
          {reference.year && (
            <div>
              <span className="font-medium text-gray-600">Year:</span>
              <span className="ml-2 text-gray-900">{reference.year}</span>
            </div>
          )}
          {reference.authors && (
            <div className="md:col-span-2">
              <span className="font-medium text-gray-600">Authors:</span>
              <span className="ml-2 text-gray-900">
                {Array.isArray(reference.authors) 
                  ? reference.authors.join(', ')
                  : reference.authors
                }
              </span>
            </div>
          )}
          {reference.publisher && (
            <div>
              <span className="font-medium text-gray-600">Publisher:</span>
              <span className="ml-2 text-gray-900">{reference.publisher}</span>
            </div>
          )}
          {reference.journal && (
            <div>
              <span className="font-medium text-gray-600">Journal:</span>
              <span className="ml-2 text-gray-900">{reference.journal}</span>
            </div>
          )}
          {reference.doi && (
            <div>
              <span className="font-medium text-gray-600">DOI:</span>
              <span className="ml-2 text-gray-900">{reference.doi}</span>
            </div>
          )}
          {reference.url && (
            <div className="md:col-span-2">
              <span className="font-medium text-gray-600">URL:</span>
              <a 
                href={reference.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="ml-2 text-primary-600 hover:text-primary-800 break-all"
              >
                {reference.url}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CitationPreview;
