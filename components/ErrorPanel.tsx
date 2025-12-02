import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ErrorPanelProps {
  error: string | null;
  onClose: () => void;
}

export const ErrorPanel: React.FC<ErrorPanelProps> = ({ error, onClose }) => {
  if (!error) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 animate-in slide-in-from-bottom duration-300">
        <div className="bg-red-950/90 border-t border-red-900 backdrop-blur-md p-4 shadow-2xl">
            <div className="max-w-7xl mx-auto flex items-start gap-4">
                <div className="p-2 bg-red-900/50 rounded-full shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-200" />
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-red-200 mb-1">Compilation Failed</h3>
                    <pre className="text-xs text-red-100/80 font-mono whitespace-pre-wrap overflow-x-auto max-h-32">
                        {error}
                    </pre>
                </div>
                <button 
                    onClick={onClose}
                    className="p-1 hover:bg-red-900/50 rounded text-red-300 hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </div>
    </div>
  );
};
