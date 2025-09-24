import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import BibliographyList from '../Bibliography/BibliographyList';
import BibliographyForm from '../Bibliography/BibliographyForm';
import ExportModal from '../Export/ExportModal';
import Modal from '../UI/Modal';
import { useToast } from '../UI/Toast';
import { useBibliography } from '../../hooks/useBibliography';

const Layout = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const { showToast, ToastComponent } = useToast();
  const { error, clearError } = useBibliography();

  React.useEffect(() => {
    if (error) {
      showToast('error', error);
      clearError();
    }
  }, [error, showToast, clearError]);

  const handleAddReference = () => {
    setShowAddForm(true);
  };

  const handleFormClose = (success = false) => {
    setShowAddForm(false);
    if (success) {
      showToast('success', 'Reference added successfully!');
    }
  };

  const handleExport = () => {
    setShowExportModal(true);
  };

  const handleExportClose = (success = false) => {
    setShowExportModal(false);
    if (success) {
      showToast('success', 'Bibliography exported successfully!');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header 
        onExportClick={handleExport}
        onSettingsClick={() => setShowSettings(true)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onAddReference={handleAddReference} />
        
        <main className="flex-1 overflow-y-auto">
          <BibliographyList onAddReference={handleAddReference} />
        </main>
      </div>

      <Modal
        isOpen={showAddForm}
        onClose={() => handleFormClose()}
        title="Add New Reference"
        size="lg"
      >
        <BibliographyForm
          onCancel={() => handleFormClose()}
          onSuccess={() => handleFormClose(true)}
        />
      </Modal>

      <ExportModal
        isOpen={showExportModal}
        onClose={() => handleExportClose()}
        onSuccess={() => handleExportClose(true)}
      />

      <Modal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        title="Settings"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600">Settings panel coming soon...</p>
          <div className="space-y-2">
            <h4 className="font-medium">Current Features:</h4>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>Local storage persistence</li>
              <li>Multiple citation styles (APA, MLA, Chicago, IEEE)</li>
              <li>Export to various formats</li>
              <li>Search and filtering</li>
              <li>Responsive design</li>
            </ul>
          </div>
        </div>
      </Modal>

      <ToastComponent />
    </div>
  );
};

export default Layout;
