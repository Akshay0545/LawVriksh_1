import React, { useState } from 'react';
import { Cloud } from 'lucide-react';
import FileUploader from './components/FileUploader';
import DocumentGrid from './components/DocumentGrid';

function App() {
  const [uploadedDocuments, setUploadedDocuments] = useState([]);

  const handleFileUpload = (file) => {
    const newDocument = {
      id: Date.now() + Math.random(),
      name: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension for display
      type: file.name.split('.').pop().toLowerCase(),
      size: formatFileSize(file.size),
      modified: 'Just now',
      category: getCategoryFromType(file.name.split('.').pop().toLowerCase()),
      file: file
    };
    
    setUploadedDocuments(prev => [newDocument, ...prev]);
  };

  const handleViewDocument = (document) => {
    // Create a URL for the file and open it in a new tab
    const fileUrl = URL.createObjectURL(document.file);
    window.open(fileUrl, '_blank');
  };

  const handleDownloadDocument = (document) => {
    // Create a temporary link element and trigger download
    const link = document.createElement('a');
    link.href = URL.createObjectURL(document.file);
    link.download = document.file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  const handleDeleteDocument = (documentId) => {
    setUploadedDocuments(prev => prev.filter(doc => doc.id !== documentId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getCategoryFromType = (extension) => {
    switch (extension) {
      case 'pdf':
        return 'PDF';
      case 'docx':
      case 'doc':
        return 'DOCX';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return 'Images';
      default:
        return 'Other';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center space-x-2 sm:space-x-3 mb-2">
            <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg">
              <Cloud className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Doc_Uploader</h1>
          </div>
          <p className="text-sm sm:text-base text-gray-600">Manage and organize your documents with ease</p>
        </div>

        {/* Mobile-first responsive layout */}
        <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Upload Section - Full width on mobile, sidebar on desktop */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <FileUploader
                onFileUpload={handleFileUpload}
                supportedTypes={['.pdf', '.docx', '.jpg', '.png']}
              />
            </div>
          </div>

          {/* Documents Section - Full width on mobile, main content on desktop */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
              <DocumentGrid 
                documents={uploadedDocuments}
                onView={handleViewDocument}
                onDownload={handleDownloadDocument}
                onDelete={handleDeleteDocument}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;