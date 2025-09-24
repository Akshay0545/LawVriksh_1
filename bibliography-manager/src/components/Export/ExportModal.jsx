import React, { useState } from 'react';
import { Download, FileText, Code, Printer, Copy, Check, X } from 'lucide-react';
import { useBibliography } from '../../hooks/useBibliography';
import { useExport } from '../../hooks/useExport';
import { EXPORT_FORMATS, CITATION_STYLES } from '../../utils/constants';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import Select from '../UI/Select';
import FormatPreview from '../Citation/FormatPreview';

const ExportModal = ({ isOpen, onClose, onSuccess }) => {
  const { references, currentStyle } = useBibliography();
  const { exportReferences, copyToClipboard, printBibliography, isExporting, exportError } = useExport();
  
  const [selectedFormat, setSelectedFormat] = useState(EXPORT_FORMATS.PLAIN_TEXT);
  const [selectedStyle, setSelectedStyle] = useState(currentStyle);
  const [showPreview, setShowPreview] = useState(false);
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

  const getSelectedFormat = () => {
    return formatOptions.find(f => f.value === selectedFormat);
  };

  const handleExport = async () => {
    try {
      await exportReferences(references, selectedFormat, selectedStyle);
      onSuccess();
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleCopy = async () => {
    try {
      const success = await copyToClipboard(references, selectedStyle);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const handlePrint = () => {
    printBibliography(references, selectedStyle);
  };

  if (references.length === 0) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Export Bibliography" size="md">
        <div className="text-center py-8">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No References to Export</h3>
          <p className="text-gray-500 mb-6">
            Add some references to your bibliography before exporting.
          </p>
          <Button variant="primary" onClick={onClose}>
            Close
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Export Bibliography" 
      size="xl"
      footer={
        <div className="flex items-center justify-between w-full">
          <div className="flex space-x-2">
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
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleExport}
              loading={isExporting}
              icon={Download}
            >
              Download {getSelectedFormat()?.label}
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        {exportError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <X className="w-5 h-5 text-red-500" />
              <p className="text-sm text-red-700">{exportError}</p>
            </div>
          </div>
        )}

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Export Format</h3>
          <div className="space-y-3">
            {formatOptions.map(format => (
              <button
                key={format.value}
                onClick={() => setSelectedFormat(format.value)}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  selectedFormat === format.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <format.icon className={`w-5 h-5 mt-0.5 ${
                    selectedFormat === format.value ? 'text-blue-600' : 'text-gray-400'
                  }`} />
                  <div className="flex-1">
                    <h4 className={`font-medium ${
                      selectedFormat === format.value ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {format.label}
                    </h4>
                    <p className={`text-sm mt-1 ${
                      selectedFormat === format.value ? 'text-blue-700' : 'text-gray-500'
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

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Show Preview</h3>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showPreview}
              onChange={() => setShowPreview(!showPreview)}
              className="sr-only"
            />
            <div className={`w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:bg-blue-600`}></div>
            <div
              className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 ease-in-out ${
                showPreview ? 'translate-x-5' : 'translate-x-0'
              }`}
            ></div>
          </label>
        </div>

        {showPreview && (
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 max-h-96 overflow-y-auto">
            <FormatPreview
              references={references}
              style={selectedStyle}
            />
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ExportModal;
