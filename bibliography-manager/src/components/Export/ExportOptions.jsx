import React, { useState } from 'react';
import { Download, FileText, Code, Printer, Copy, Check } from 'lucide-react';
import { EXPORT_FORMATS, CITATION_STYLES } from '../../utils/constants';
import Button from '../UI/Button';
import Select from '../UI/Select';

const ExportOptions = ({ 
  references, 
  onExport, 
  onCopy, 
  onPrint, 
  isExporting = false 
}) => {
  const [selectedFormat, setSelectedFormat] = useState(EXPORT_FORMATS.PLAIN_TEXT);
  const [selectedStyle, setSelectedStyle] = useState(CITATION_STYLES.APA);
  const [copied, setCopied] = useState(false);

  const formatOptions = [
    { 
      value: EXPORT_FORMATS.PLAIN_TEXT, 
      label: 'Plain Text (.txt)', 
      icon: FileText,
      description: 'Simple text format, compatible with all applications'
    },
    { 
      value: EXPORT_FORMATS.HTML, 
      label: 'HTML (.html)', 
      icon: Code,
      description: 'Web format with formatting, can be opened in browsers'
    },
    { 
      value: EXPORT_FORMATS.RTF, 
      label: 'Rich Text Format (.rtf)', 
      icon: FileText,
      description: 'Rich text with formatting, compatible with Word processors'
    },
    { 
      value: EXPORT_FORMATS.BIBTEX, 
      label: 'BibTeX (.bib)', 
      icon: Code,
      description: 'LaTeX bibliography format for academic papers'
    },
    { 
      value: EXPORT_FORMATS.RIS, 
      label: 'RIS (.ris)', 
      icon: Code,
      description: 'Research Information Systems format for reference managers'
    }
  ];

  const styleOptions = [
    { value: CITATION_STYLES.APA, label: 'APA Style' },
    { value: CITATION_STYLES.MLA, label: 'MLA Style' },
    { value: CITATION_STYLES.CHICAGO, label: 'Chicago Style' },
    { value: CITATION_STYLES.IEEE, label: 'IEEE Style' }
  ];

  const handleExport = () => {
    onExport(selectedFormat, selectedStyle);
  };

  const handleCopy = async () => {
    const success = await onCopy(selectedStyle);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    onPrint(selectedStyle);
  };

  const getSelectedFormat = () => {
    return formatOptions.find(f => f.value === selectedFormat);
  };

  if (references.length === 0) {
    return (
      <div className="text-center py-8">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No References to Export</h3>
        <p className="text-gray-500">
          Add some references to your bibliography before exporting.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Export Format</h3>
        <div className="space-y-3">
          {formatOptions.map(format => (
            <button
              key={format.value}
              onClick={() => setSelectedFormat(format.value)}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                selectedFormat === format.value
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start space-x-3">
                <format.icon className={`w-5 h-5 mt-0.5 ${
                  selectedFormat === format.value ? 'text-primary-600' : 'text-gray-400'
                }`} />
                <div className="flex-1">
                  <h4 className={`font-medium ${
                    selectedFormat === format.value ? 'text-primary-900' : 'text-gray-900'
                  }`}>
                    {format.label}
                  </h4>
                  <p className={`text-sm mt-1 ${
                    selectedFormat === format.value ? 'text-primary-700' : 'text-gray-500'
                  }`}>
                    {format.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {![EXPORT_FORMATS.BIBTEX, EXPORT_FORMATS.RIS].includes(selectedFormat) && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Citation Style</h3>
          <Select
            value={selectedStyle}
            onChange={(e) => setSelectedStyle(e.target.value)}
            options={styleOptions}
          />
        </div>
      )}

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Export Summary</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <div className="flex justify-between">
            <span>References:</span>
            <span className="font-medium">{references.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Format:</span>
            <span className="font-medium">{getSelectedFormat()?.label}</span>
          </div>
          {![EXPORT_FORMATS.BIBTEX, EXPORT_FORMATS.RIS].includes(selectedFormat) && (
            <div className="flex justify-between">
              <span>Style:</span>
              <span className="font-medium">{styleOptions.find(s => s.value === selectedStyle)?.label}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={handleCopy}
          icon={copied ? Check : Copy}
          className={copied ? 'text-green-600 border-green-200' : ''}
        >
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </Button>
        
        <Button
          variant="outline"
          onClick={handlePrint}
          icon={Printer}
        >
          Print
        </Button>
        
        <Button
          variant="primary"
          onClick={handleExport}
          loading={isExporting}
          icon={Download}
          className="flex-1 sm:flex-none"
        >
          Download {getSelectedFormat()?.label}
        </Button>
      </div>
    </div>
  );
};

export default ExportOptions;
