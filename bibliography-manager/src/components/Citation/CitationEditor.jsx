import React, { useState, useEffect } from 'react';
import { Save, X, Eye, RefreshCw } from 'lucide-react';
import { formatCitation } from '../../utils/citationFormats';
import { validateRequiredFields } from '../../utils/validators';
import { FIELD_LABELS } from '../../utils/constants';
import Button from '../UI/Button';
import Input from '../UI/Input';

const CitationEditor = ({
  reference,
  style,
  onSave,
  onCancel,
  onChange
}) => {
  const [editData, setEditData] = useState(reference);
  const [errors, setErrors] = useState([]);
  const [showPreview, setShowPreview] = useState(true);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    setEditData(reference);
    setIsDirty(false);
  }, [reference]);

  const handleFieldChange = (field, value) => {
    const newData = { ...editData, [field]: value };
    setEditData(newData);
    setIsDirty(true);
    if (onChange) {
      onChange(newData);
    }
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSave = () => {
    const validation = validateRequiredFields(editData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    onSave(editData);
    setIsDirty(false);
    setErrors([]);
  };

  const handleCancel = () => {
    if (isDirty) {
      if (window.confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        setEditData(reference);
        setIsDirty(false);
        setErrors([]);
        onCancel();
      }
    } else {
      onCancel();
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all changes to original values?')) {
      setEditData(reference);
      setIsDirty(false);
      setErrors([]);
    }
  };

  const renderField = (key, value) => {
    const label = FIELD_LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1);

    if (key === 'authors') {
      return (
        <Input
          key={key}
          label={label}
          value={Array.isArray(value) ? value.join(', ') : value || ''}
          onChange={(e) => {
            const authors = e.target.value.split(/[,;]/).map(a => a.trim()).filter(Boolean);
            handleFieldChange(key, authors);
          }}
          placeholder="Separate multiple authors with commas"
        />
      );
    }

    if (key === 'year') {
      return (
        <Input
          key={key}
          label={label}
          type="number"
          value={value || ''}
          onChange={(e) => handleFieldChange(key, e.target.value)}
          min="1000"
          max="2030"
        />
      );
    }

    if (key === 'url') {
      return (
        <Input
          key={key}
          label={label}
          type="url"
          value={value || ''}
          onChange={(e) => handleFieldChange(key, e.target.value)}
        />
      );
    }

    return (
      <Input
        key={key}
        label={label}
        value={value || ''}
        onChange={(e) => handleFieldChange(key, e.target.value)}
      />
    );
  };

  const fieldOrder = [
    'title', 'authors', 'year', 'publisher', 'journal', 
    'volume', 'issue', 'pages', 'doi', 'url', 'isbn', 
    'city', 'edition', 'conference', 'institution', 'accessDate'
  ];

  const fieldsToShow = fieldOrder.filter(field => 
    editData[field] !== undefined && editData[field] !== null
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Edit Citation</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowPreview(!showPreview)}
            icon={Eye}
          >
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </Button>
          {isDirty && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              icon={RefreshCw}
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-red-800 mb-2">Please fix the following errors:</h4>
          <ul className="text-sm text-red-600 space-y-1">
            {errors.map((error, index) => (
              <li key={index}>• {error}</li>
            ))}
          </ul>
        </div>
      )}

      {showPreview && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Preview ({style.toUpperCase()}):</h4>
          <p className="font-mono text-sm text-gray-800 leading-relaxed">
            {formatCitation(editData, style)}
          </p>
          {isDirty && (
            <p className="text-xs text-amber-600 mt-2 flex items-center">
              <RefreshCw className="w-3 h-3 mr-1" />
              Unsaved changes
            </p>
          )}
        </div>
      )}

      <div className="space-y-4">
        <h4 className="text-md font-medium text-gray-900">Citation Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fieldsToShow.map(field => renderField(field, editData[field]))}
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-gray-200">
        <div className="text-sm text-gray-500">
          {isDirty ? 'You have unsaved changes' : 'All changes saved'}
        </div>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={handleCancel}
            icon={X}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
            disabled={!isDirty}
            icon={Save}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CitationEditor;
