import React, { useRef } from 'react';
import { UploadCloud, X, FileSpreadsheet } from 'lucide-react';

const FileUpload = ({ file, setFile, disabled }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Check if it's CSV or XLSX
      const validTypes = [
        'text/csv', 
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel'
      ];
      
      const fileExtension = selectedFile.name.split('.').pop().toLowerCase();
      
      if (validTypes.includes(selectedFile.type) || ['csv', 'xlsx', 'xls'].includes(fileExtension)) {
        setFile(selectedFile);
      } else {
        alert('Please upload a valid CSV or XLSX file.');
        e.target.value = null;
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (disabled) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      const validTypes = [
        'text/csv', 
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel'
      ];
      const fileExtension = droppedFile.name.split('.').pop().toLowerCase();
      
      if (validTypes.includes(droppedFile.type) || ['csv', 'xlsx', 'xls'].includes(fileExtension)) {
        setFile(droppedFile);
      } else {
        alert('Please upload a valid CSV or XLSX file.');
      }
    }
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-2.5">
      <label className="block text-sm font-semibold text-slate-700">Dataset File</label>
      
      {!file ? (
        <div 
          className={`border-2 border-dashed rounded-2xl p-7 text-center transition-all duration-200 ${
            disabled ? 'opacity-60 cursor-not-allowed bg-slate-50 border-slate-200' : 'cursor-pointer border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50 hover:border-indigo-400 group'
          }`}
          onClick={() => !disabled && fileInputRef.current.click()}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept=".csv, .xlsx, text/csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            disabled={disabled}
          />
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className={`p-3.5 rounded-full transition-colors ${disabled ? 'bg-slate-200 text-slate-400' : 'bg-white text-indigo-600 shadow-sm group-hover:scale-110 duration-200'}`}>
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Click to upload or drag and drop</p>
              <p className="text-xs text-slate-500 mt-1">CSV or XLSX (Max. 50MB)</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="border border-indigo-100 bg-indigo-50/50 rounded-2xl p-4 flex items-center justify-between shadow-sm transition-all duration-200 hover:shadow-md hover:border-indigo-200">
          <div className="flex items-center space-x-4 overflow-hidden">
            <div className="p-2.5 bg-white text-emerald-600 rounded-xl shrink-0 shadow-sm border border-indigo-100">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-800 truncate pr-4">{file.name}</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{formatFileSize(file.size)}</p>
            </div>
          </div>
          {!disabled && (
            <button 
              type="button" 
              onClick={clearFile}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-red-100 shrink-0"
              aria-label="Remove file"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
