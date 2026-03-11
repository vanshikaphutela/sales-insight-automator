import React, { useState } from 'react';
import axios from 'axios';
import FileUpload from './components/FileUpload';
import EmailInput from './components/EmailInput';
import SubmitButton from './components/SubmitButton';
import StatusMessage from './components/StatusMessage';
import { BarChart3 } from 'lucide-react';

function App() {
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' }); // type: 'loading', 'success', 'error'
  const [progress, setProgress] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setStatus({ type: 'error', message: 'Please select a file to upload.' });
      return;
    }
    
    if (!email) {
      setStatus({ type: 'error', message: 'Please enter a recipient email.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Analyzing data...' });
    setProgress(0);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('email', email);

    try {
      const response = await axios.post('https://sales-insight-api.onrender.com/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setProgress(percentCompleted);
        },
      });
      
      setStatus({ type: 'success', message: 'Summary sent successfully to your email.' });
    } catch (error) {
      console.error('Error uploading file:', error);
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 p-8 flex items-center space-x-4">
          <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-md shadow-inner border border-white/20">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Sales Insight</h1>
            <p className="text-blue-100 text-sm font-medium mt-0.5 opacity-90">Automator</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-slate-800 font-bold text-xl mb-2">Generate AI Summary</h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Upload your sales dataset to let AI analyze it and send a comprehensive summary directly to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FileUpload file={file} setFile={setFile} disabled={status.type === 'loading'} />
            
            <EmailInput email={email} setEmail={setEmail} disabled={status.type === 'loading'} />
            
            {status.type !== '' && (
              <StatusMessage type={status.type} message={status.message} />
            )}
            
            <SubmitButton 
              loading={status.type === 'loading'} 
              progress={progress} 
            />
          </form>
        </div>
      </div>
      
      <p className="mt-8 text-slate-400 text-sm text-center font-medium">
        Supports CSV and XLSX formats up to 50MB.
      </p>
    </div>
  );
}

export default App;
