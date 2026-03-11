import React from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

const StatusMessage = ({ type, message }) => {
  if (!type || !message) return null;

  const config = {
    loading: {
      icon: <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />,
      bg: 'bg-indigo-50',
      border: 'border-indigo-100',
      text: 'text-indigo-800'
    },
    success: {
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
      text: 'text-emerald-800'
    },
    error: {
      icon: <AlertCircle className="w-5 h-5 text-rose-600" />,
      bg: 'bg-rose-50',
      border: 'border-rose-100',
      text: 'text-rose-800'
    }
  };

  const currentConfig = config[type] || config.loading;

  return (
    <div className={`flex items-center p-3.5 rounded-xl border ${currentConfig.bg} ${currentConfig.border} ${currentConfig.text} transition-all duration-300 transform`}>
      <div className="shrink-0 mr-3">
        {currentConfig.icon}
      </div>
      <p className="text-sm font-semibold tracking-wide">
        {message}
      </p>
    </div>
  );
};

export default StatusMessage;
