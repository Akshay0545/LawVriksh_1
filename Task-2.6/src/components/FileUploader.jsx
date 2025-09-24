import React, { useState, useRef } from 'react';
import { Upload, X, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

const FileUploader = ({ onFileUpload, supportedTypes = ['.pdf', '.docx', '.jpg', '.png'] }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const fileInputRef = useRef(null);

  const validateFile = (file) => {
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    const isValidType = supportedTypes.includes(fileExtension);
    const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB limit
    
    return {
      isValid: isValidType && isValidSize,
      error: !isValidType ? 'Invalid file type. Only PDFs and DOCs allowed.' : 
             !isValidSize ? 'File size must be less than 10MB' : null
    };
  };

  const simulateUpload = (file, fileId) => {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15;
        
        setUploadingFiles(prev => 
          prev.map(f => 
            f.id === fileId ? { ...f, progress: Math.min(progress, 100) } : f
          )
        );
        
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const validation = validateFile(file);
            setUploadingFiles(prev => 
              prev.map(f => 
                f.id === fileId ? { 
                  ...f, 
                  status: validation.isValid ? 'success' : 'error',
                  error: validation.error,
                  progress: 100 
                } : f
              )
            );
            resolve(validation.isValid);
          }, 500);
        }
      }, 200);
    });
  };

  const handleFiles = async (files) => {
    const fileArray = Array.from(files);
    
    const newUploadingFiles = fileArray.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      progress: 0,
      status: 'uploading'
    }));
    
    setUploadingFiles(prev => [...prev, ...newUploadingFiles]);
    
    for (const uploadFile of newUploadingFiles) {
      const success = await simulateUpload(uploadFile.file, uploadFile.id);
      if (success && onFileUpload) {
        onFileUpload(uploadFile.file);
        // Remove the completed upload after a short delay
        setTimeout(() => {
          setUploadingFiles(prev => prev.filter(f => f.id !== uploadFile.id));
        }, 2000); // Remove after 2 seconds
      }
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const removeUploadingFile = (fileId) => {
    setUploadingFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status, progress) => {
    switch (status) {
      case 'uploading':
        return <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-4 sm:p-6 lg:p-8 text-center transition-all duration-200 ${
          dragActive
            ? 'border-blue-400 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleChange}
          accept={supportedTypes.join(',')}
          className="hidden"
        />
        
        <div className="space-y-3 sm:space-y-4">
          <Upload className={`mx-auto h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 ${dragActive ? 'text-blue-500' : 'text-gray-400'}`} />
          <div>
            <h3 className="text-base sm:text-lg font-medium text-gray-900">
              {dragActive ? 'Drop files here' : 'Drag & Drop Files Here'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-2 px-2">
              Supported file types: {supportedTypes.join(', ').toUpperCase()}
            </p>
          </div>
          <button
            onClick={onButtonClick}
            className="inline-flex items-center px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-medium rounded-lg transition-colors duration-200"
          >
            Upload Files
          </button>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadingFiles.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Uploads</h3>
          <div className="space-y-2 sm:space-y-3">
            {uploadingFiles.map((file) => (
              <div key={file.id} className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {getStatusIcon(file.status, file.progress)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                      {file.name}
                    </p>
                    <button
                      onClick={() => removeUploadingFile(file.id)}
                      className="flex-shrink-0 p-1 hover:bg-gray-200 rounded"
                    >
                      <X className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mb-1 sm:mb-2">
                    {formatFileSize(file.size)}
                  </p>
                  {file.status === 'uploading' && (
                    <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                      <div
                        className="bg-blue-600 h-1.5 sm:h-2 rounded-full transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      ></div>
                    </div>
                  )}
                  {file.status === 'error' && file.error && (
                    <p className="text-xs text-red-600 mt-1 break-words">{file.error}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploader;