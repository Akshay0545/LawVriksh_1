import React, { useState } from 'react';
import { 
  Edit, 
  Trash2, 
  Eye, 
  Save, 
  X, 
  Calendar,
  User,
  Building,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { formatCitation } from '../../utils/citationFormats';
import { validateRequiredFields } from '../../utils/validators';
import { CITATION_TYPES, FIELD_LABELS } from '../../utils/constants';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Select from '../UI/Select';

const BibliographyCard = ({ 
  reference, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel, 
  onDelete, 
  onPreview,
  citationStyle 
}) => {
  const [editData, setEditData] = useState(reference);
  const [errors, setErrors] = useState([]);

  const handleFieldChange = (field, value) => {
    if (field === 'authors' && typeof value === 'string') {
      value = value.split(/[,;]/).map(author => author.trim()).filter(Boolean);
    }
    
    setEditData(prev => ({ ...prev, [field]: value }));
    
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
    setErrors([]);
  };

  const handleCancel = () => {
    setEditData(reference);
    setErrors([]);
    onCancel();
  };

  const getTypeIcon = (type) => {
    const icons = {
      book: BookOpen,
      journal: BookOpen,
      website: ExternalLink,
      conference: User,
      thesis: BookOpen,
      report: BookOpen,
      newspaper: BookOpen,
      magazine: BookOpen,
      podcast: ExternalLink,
      video: ExternalLink
    };
    return icons[type] || BookOpen;
  };

  const TypeIcon = getTypeIcon(reference.type);
  const typeOptions = Object.values(CITATION_TYPES).map(type => ({
    value: type,
    label: type.charAt(0).toUpperCase() + type.slice(1)
  }));

  if (isEditing) {
    return (
      <div className="card space-y-4">
        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <ul className="text-sm text-red-600 space-y-1">
              {errors.map((error, index) => (
                <li key={index}>• {error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label={FIELD_LABELS.type || 'Type'}
            value={editData.type}
            onChange={(e) => handleFieldChange('type', e.target.value)}
            options={typeOptions}
            required
          />

          <Input
            label={FIELD_LABELS.title}
            value={editData.title || ''}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            required
            className="md:col-span-2"
          />

          <Input
            label={FIELD_LABELS.authors}
            value={Array.isArray(editData.authors) ? editData.authors.join(', ') : editData.authors || ''}
            onChange={(e) => handleFieldChange('authors', e.target.value)}
            placeholder="Separate multiple authors with commas"
            required
            className="md:col-span-2"
          />

          <Input
            label={FIELD_LABELS.year}
            type="number"
            value={editData.year || ''}
            onChange={(e) => handleFieldChange('year', e.target.value)}
            min="1000"
            max="2030"
            required
          />

          <Input
            label={FIELD_LABELS.publisher}
            value={editData.publisher || ''}
            onChange={(e) => handleFieldChange('publisher', e.target.value)}
          />

          {editData.type === 'journal' && (
            <>
              <Input
                label={FIELD_LABELS.journal}
                value={editData.journal || ''}
                onChange={(e) => handleFieldChange('journal', e.target.value)}
                required
              />
              <Input
                label={FIELD_LABELS.volume}
                value={editData.volume || ''}
                onChange={(e) => handleFieldChange('volume', e.target.value)}
              />
              <Input
                label={FIELD_LABELS.issue}
                value={editData.issue || ''}
                onChange={(e) => handleFieldChange('issue', e.target.value)}
              />
            </>
          )}

          <Input
            label={FIELD_LABELS.pages}
            value={editData.pages || ''}
            onChange={(e) => handleFieldChange('pages', e.target.value)}
            placeholder="e.g., 123-145"
          />

          {(editData.type === 'website' || editData.type === 'podcast' || editData.type === 'video') && (
            <Input
              label={FIELD_LABELS.url}
              type="url"
              value={editData.url || ''}
              onChange={(e) => handleFieldChange('url', e.target.value)}
              required={editData.type === 'website'}
              className="md:col-span-2"
            />
          )}

          <Input
            label={FIELD_LABELS.doi}
            value={editData.doi || ''}
            onChange={(e) => handleFieldChange('doi', e.target.value)}
            placeholder="10.1000/example"
          />

          {editData.type === 'book' && (
            <Input
              label={FIELD_LABELS.isbn}
              value={editData.isbn || ''}
              onChange={(e) => handleFieldChange('isbn', e.target.value)}
            />
          )}
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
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
            icon={Save}
          >
            Save Changes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-start space-x-3 mb-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <TypeIcon className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {reference.type.charAt(0).toUpperCase() + reference.type.slice(1)}
                </span>
                {reference.year && (
                  <span className="flex items-center text-xs text-gray-500">
                    <Calendar className="w-3 h-3 mr-1" />
                    {reference.year}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                {reference.title}
              </h3>
              {reference.authors && (
                <div className="flex items-center mt-1 text-sm text-gray-600">
                  <User className="w-3 h-3 mr-1" />
                  {Array.isArray(reference.authors) 
                    ? reference.authors.join(', ')
                    : reference.authors
                  }
                </div>
              )}
              {reference.publisher && (
                <div className="flex items-center mt-1 text-sm text-gray-500">
                  <Building className="w-3 h-3 mr-1" />
                  {reference.publisher}
                </div>
              )}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 mt-3">
            <p className="text-sm text-gray-700 font-mono leading-relaxed">
              {formatCitation(reference, citationStyle)}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onPreview}
            icon={Eye}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            icon={Edit}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            icon={Trash2}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          />
        </div>
      </div>
    </div>
  );
};

export default BibliographyCard;
