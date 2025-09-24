import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, MoreVertical, Download, Trash2, Eye, FileText, File, Image } from 'lucide-react';

const DocumentGrid = ({ documents = [], onView, onDownload, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeMenu, setActiveMenu] = useState(null);
  const menuRef = useRef(null);

  // Click outside handler to close menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    };

    if (activeMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [activeMenu]);

  const filters = ['All', 'PDF', 'DOCX', 'Images'];
  
  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || doc.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-red-600" />
        </div>;
      case 'docx':
        return <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
          <File className="w-5 h-5 text-blue-600" />
        </div>;
      case 'image':
        return <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
          <Image className="w-5 h-5 text-green-600" />
        </div>;
      default:
        return <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
          <File className="w-5 h-5 text-gray-600" />
        </div>;
    }
  };



  const toggleMenu = (docId, event) => {
    event.stopPropagation();
    setActiveMenu(activeMenu === docId ? null : docId);
  };

  const handleDocumentAction = (action, document) => {
    switch (action) {
      case 'view':
        if (onView) onView(document);
        break;
      case 'download':
        if (onDownload) onDownload(document);
        break;
      case 'delete':
        if (onDelete) onDelete(document.id);
        break;
      default:
        console.log(`Unknown action: ${action}`);
    }
    setActiveMenu(null);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Your Documents</h2>
        
        {/* Filters - Responsive layout */}
        <div className="flex flex-wrap items-center gap-2">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 ${
                selectedFilter === filter
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search documents..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Document Grid - Enhanced responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4">
        {filteredDocuments.map(doc => (
          <div
            key={doc.id}
            className="relative group bg-white border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-all duration-200 cursor-pointer"
          >
            {/* Document Icon and Info */}
            <div className="flex items-start space-x-2 sm:space-x-3">
              <div className="flex-shrink-0">
                {getFileIcon(doc.type)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                  {doc.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {doc.size}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {doc.modified}
                </p>
              </div>
              
              {/* More Menu - Always visible on mobile, hover on desktop */}
              <div className="relative" ref={activeMenu === doc.id ? menuRef : null}>
                <button
                  onClick={(e) => toggleMenu(doc.id, e)}
                  className="p-1 hover:bg-gray-100 rounded opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 touch-target"
                >
                  <MoreVertical className="w-4 h-4 text-gray-500" />
                </button>
                
                {activeMenu === doc.id && (
                  <div className="absolute right-0 top-8 w-40 sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    <div className="py-1">
                      <button
                        onClick={() => handleDocumentAction('view', doc)}
                        className="flex items-center w-full px-3 py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-100 touch-target"
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        View
                      </button>
                      <button
                        onClick={() => handleDocumentAction('download', doc)}
                        className="flex items-center w-full px-3 py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-100 touch-target"
                      >
                        <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        Download
                      </button>
                      <button
                        onClick={() => handleDocumentAction('delete', doc)}
                        className="flex items-center w-full px-3 py-2 text-xs sm:text-sm text-red-600 hover:bg-red-50 touch-target"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDocuments.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
          </div>
          <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No documents found</h3>
          <p className="text-sm sm:text-base text-gray-500 px-4">
            {searchTerm ? 'Try adjusting your search terms' : 'Upload your first document to get started'}
          </p>
        </div>
      )}
    </div>
  );
};

export default DocumentGrid;