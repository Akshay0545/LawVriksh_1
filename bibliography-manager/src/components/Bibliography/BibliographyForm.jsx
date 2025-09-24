import React, { useState } from 'react';
import { Plus, BookOpen, FileText, Globe, Users, GraduationCap, Newspaper } from 'lucide-react';
import { useBibliography } from '../../hooks/useBibliography';
import { validateRequiredFields } from '../../utils/validators';
import { CITATION_TYPES, FIELD_LABELS, REQUIRED_FIELDS } from '../../utils/constants';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Select from '../UI/Select';

const BibliographyForm = ({ onCancel, onSuccess, initialData = null }) => {
  const { addReference, updateReference } = useBibliography();
  const isEditing = !!initialData;

  const [formData, setFormData] = useState({
    type: '',
    title: '',
    authors: '',
    year: '',
    publisher: '',
    journal: '',
    volume: '',
    issue: '',
    pages: '',
    doi: '',
    url: '',
    isbn: '',
    city: '',
    edition: '',
    conference: '',
    institution: '',
    accessDate: '',
    ...initialData
  });

  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const typeOptions = [
    { value: CITATION_TYPES.BOOK, label: 'Book', icon: BookOpen },
    { value: CITATION_TYPES.JOURNAL, label: 'Journal Article', icon: FileText },
    { value: CITATION_TYPES.WEBSITE, label: 'Website', icon: Globe },
    { value: CITATION_TYPES.CONFERENCE, label: 'Conference Paper', icon: Users },
    { value: CITATION_TYPES.THESIS, label: 'Thesis/Dissertation', icon: GraduationCap },
    { value: CITATION_TYPES.REPORT, label: 'Report', icon: FileText },
    { value: CITATION_TYPES.NEWSPAPER, label: 'Newspaper Article', icon: Newspaper },
    { value: CITATION_TYPES.MAGAZINE, label: 'Magazine Article', icon: FileText },
    { value: CITATION_TYPES.PODCAST, label: 'Podcast', icon: Globe },
    { value: CITATION_TYPES.VIDEO, label: 'Video', icon: Globe }
  ];

  const handleFieldChange = (field, value) => {
    if (field === 'authors' && typeof value === 'string') {
      setFormData(prev => ({ ...prev, [field]: value }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }

    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const processedData = {
        ...formData,
        authors: typeof formData.authors === 'string' && formData.authors
          ? formData.authors.split(/[,;]/).map(author => author.trim()).filter(Boolean)
          : formData.authors
      };

      const validation = validateRequiredFields(processedData);
      if (!validation.isValid) {
        setErrors(validation.errors);
        setIsSubmitting(false);
        return;
      }

      if (isEditing) {
        updateReference(processedData);
      } else {
        addReference(processedData);
      }

      onSuccess();
    } catch (error) {
      setErrors([error.message || 'An error occurred while saving the reference']);
      setIsSubmitting(false);
    }
  };

  const getRequiredFields = () => {
    return REQUIRED_FIELDS[formData.type] || [];
  };

  const isFieldRequired = (field) => {
    return getRequiredFields().includes(field);
  };

  const renderFieldsByType = () => {
    const commonFields = (
      <>
        <Input
          label={FIELD_LABELS.title}
          value={formData.title}
          onChange={(e) => handleFieldChange('title', e.target.value)}
          required={isFieldRequired('title')}
          className="col-span-2"
        />

        <Input
          label={FIELD_LABELS.authors}
          value={Array.isArray(formData.authors) ? formData.authors.join(', ') : formData.authors}
          onChange={(e) => handleFieldChange('authors', e.target.value)}
          placeholder="Separate multiple authors with commas"
          hint="Enter author names separated by commas"
          required={isFieldRequired('authors')}
          className="col-span-2"
        />

        <Input
          label={FIELD_LABELS.year}
          type="number"
          value={formData.year}
          onChange={(e) => handleFieldChange('year', e.target.value)}
          min="1000"
          max="2030"
          required={isFieldRequired('year')}
        />
      </>
    );

    const typeSpecificFields = () => {
      switch (formData.type) {
        case CITATION_TYPES.BOOK:
          return (
            <>
              <Input
                label={FIELD_LABELS.publisher}
                value={formData.publisher}
                onChange={(e) => handleFieldChange('publisher', e.target.value)}
                required={isFieldRequired('publisher')}
              />
              <Input
                label={FIELD_LABELS.city}
                value={formData.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
              />
              <Input
                label={FIELD_LABELS.edition}
                value={formData.edition}
                onChange={(e) => handleFieldChange('edition', e.target.value)}
                placeholder="e.g., 2nd ed."
              />
              <Input
                label={FIELD_LABELS.isbn}
                value={formData.isbn}
                onChange={(e) => handleFieldChange('isbn', e.target.value)}
              />
            </>
          );

        case CITATION_TYPES.JOURNAL:
          return (
            <>
              <Input
                label={FIELD_LABELS.journal}
                value={formData.journal}
                onChange={(e) => handleFieldChange('journal', e.target.value)}
                required={isFieldRequired('journal')}
              />
              <Input
                label={FIELD_LABELS.volume}
                value={formData.volume}
                onChange={(e) => handleFieldChange('volume', e.target.value)}
                required={isFieldRequired('volume')}
              />
              <Input
                label={FIELD_LABELS.issue}
                value={formData.issue}
                onChange={(e) => handleFieldChange('issue', e.target.value)}
              />
              <Input
                label={FIELD_LABELS.pages}
                value={formData.pages}
                onChange={(e) => handleFieldChange('pages', e.target.value)}
                placeholder="e.g., 123-145"
                required={isFieldRequired('pages')}
              />
            </>
          );

        case CITATION_TYPES.WEBSITE:
        case CITATION_TYPES.PODCAST:
        case CITATION_TYPES.VIDEO:
          return (
            <>
              <Input
                label={FIELD_LABELS.url}
                type="url"
                value={formData.url}
                onChange={(e) => handleFieldChange('url', e.target.value)}
                required={isFieldRequired('url')}
                className="col-span-2"
              />
              <Input
                label={FIELD_LABELS.accessDate}
                type="date"
                value={formData.accessDate}
                onChange={(e) => handleFieldChange('accessDate', e.target.value)}
                required={isFieldRequired('accessDate')}
              />
            </>
          );

        case CITATION_TYPES.CONFERENCE:
          return (
            <>
              <Input
                label={FIELD_LABELS.conference}
                value={formData.conference}
                onChange={(e) => handleFieldChange('conference', e.target.value)}
                required={isFieldRequired('conference')}
                className="col-span-2"
              />
              <Input
                label={FIELD_LABELS.pages}
                value={formData.pages}
                onChange={(e) => handleFieldChange('pages', e.target.value)}
                placeholder="e.g., 123-145"
                required={isFieldRequired('pages')}
              />
              <Input
                label={FIELD_LABELS.city}
                value={formData.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
              />
            </>
          );

        case CITATION_TYPES.THESIS:
        case CITATION_TYPES.REPORT:
          return (
            <>
              <Input
                label={FIELD_LABELS.institution}
                value={formData.institution}
                onChange={(e) => handleFieldChange('institution', e.target.value)}
                required={isFieldRequired('institution')}
                className="col-span-2"
              />
              <Input
                label={FIELD_LABELS.city}
                value={formData.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
              />
            </>
          );

        case CITATION_TYPES.NEWSPAPER:
        case CITATION_TYPES.MAGAZINE:
          return (
            <>
              <Input
                label={FIELD_LABELS.publisher}
                value={formData.publisher}
                onChange={(e) => handleFieldChange('publisher', e.target.value)}
                required={isFieldRequired('publisher')}
              />
              <Input
                label={FIELD_LABELS.pages}
                value={formData.pages}
                onChange={(e) => handleFieldChange('pages', e.target.value)}
                placeholder="e.g., A1, A3"
              />
            </>
          );

        default:
          return null;
      }
    };

    return (
      <>
        {commonFields}
        {typeSpecificFields()}

        {[CITATION_TYPES.JOURNAL, CITATION_TYPES.CONFERENCE, CITATION_TYPES.BOOK].includes(formData.type) && (
          <Input
            label={FIELD_LABELS.doi}
            value={formData.doi}
            onChange={(e) => handleFieldChange('doi', e.target.value)}
            placeholder="10.1000/example"
            hint="Digital Object Identifier (optional)"
            className="col-span-2"
          />
        )}
      </>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Citation Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {typeOptions.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => handleFieldChange('type', value)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 flex flex-col items-center space-y-2 ${
                formData.type === value
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium text-center">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {formData.type && (
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {typeOptions.find(t => t.value === formData.type)?.label} Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderFieldsByType()}
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          disabled={!formData.type || isSubmitting}
          icon={Plus}
        >
          {isEditing ? 'Update Reference' : 'Add Reference'}
        </Button>
      </div>
    </form>
  );
};

export default BibliographyForm;
