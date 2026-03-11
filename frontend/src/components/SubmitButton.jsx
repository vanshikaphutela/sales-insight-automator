import React from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

const SubmitButton = ({ loading, progress }) => {
  return (
    <div className="pt-2">
      <button
        type="submit"
        disabled={loading}
        className="relative w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-200 overflow-hidden transform active:scale-[0.98]"
      >
        {/* Progress bar background for loading state */}
        {loading && (
          <div 
            className="absolute top-0 left-0 h-full bg-indigo-800 opacity-25 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        )}
        
        <div className="relative flex items-center justify-center space-x-2.5">
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-white/90" />
              <span className="tracking-wide">{progress > 0 ? `Uploading... ${progress}%` : 'Analyzing data...'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span className="tracking-wide">Generate AI Summary</span>
            </>
          )}
        </div>
      </button>
    </div>
  );
};

export default SubmitButton;
