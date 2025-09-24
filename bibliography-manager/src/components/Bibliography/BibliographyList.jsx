import React, { useState } from 'react';
import { Plus, FileText } from 'lucide-react';
import BibliographyCard from './BibliographyCard';
import CitationPreview from './CitationPreview';
import Modal from '../UI/Modal';
import { useBibliography } from '../../hooks/useBibliography';
import Button from '../UI/Button';

const BibliographyList = ({ onAddReference }) => {
  const { 
    references, 
    editingId, 
    startEditing, 
    cancelEditing,
    updateReference,
    deleteReference,
    currentStyle 
  } = useBibliography();

  const [showPreview, setShowPreview] = useState(false);
  const [previewReference, setPreviewReference] = useState(null);

  const handlePreview = (reference) => {
    setPreviewReference(reference);
    setShowPreview(true);
  };

  const handleEdit = (id) => {
    startEditing(id);
  };

  const handleSave = (reference) => {
    updateReference(reference);
  };

  const handleDelete = (id) => {
    deleteReference(id);
  };

  if (references.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No references yet</h3>
          <p className="text-gray-500 mb-6">
            Start building your bibliography by adding your first reference.
          </p>
          <Button
            onClick={onAddReference}
            variant="primary"
            size="lg"
            icon={Plus}
          >
            Add Your First Reference
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="space-y-4">
        {references.map((reference) => (
          <BibliographyCard
            key={reference.id}
            reference={reference}
            isEditing={editingId === reference.id}
            onEdit={() => handleEdit(reference.id)}
            onSave={handleSave}
            onCancel={cancelEditing}
            onDelete={() => handleDelete(reference.id)}
            onPreview={() => handlePreview(reference)}
            citationStyle={currentStyle}
          />
        ))}
      </div>

      <Modal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        title="Citation Preview"
        size="lg"
      >
        {previewReference && (
          <CitationPreview 
            reference={previewReference} 
            style={currentStyle}
          />
        )}
      </Modal>
    </div>
  );
};

export default BibliographyList;
