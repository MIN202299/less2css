import React from 'react';
import { Code2, Settings2, Download, Trash2 } from 'lucide-react';
import { LESS_VERSIONS } from '../constants';

interface HeaderProps {
  version: string;
  setVersion: (v: string) => void;
  onClear: () => void;
  onCopyCss: () => void;
}

export const Header: React.FC<HeaderProps> = ({ version, setVersion, onClear, onCopyCss }) => {
  return (
    <header className="h-16 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Code2 className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hidden sm:block">
          Less2Css Pro
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Version Selector */}
        <div className="flex items-center gap-2 bg-zinc-800 rounded-md px-3 py-1.5 border border-zinc-700">
          <Settings2 className="w-4 h-4 text-zinc-400" />
          <select
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            className="bg-transparent text-sm text-zinc-200 outline-none cursor-pointer border-none focus:ring-0 w-32 sm:w-auto"
          >
            {LESS_VERSIONS.map((v) => (
              <option key={v.value} value={v.value} className="bg-zinc-800">
                {v.label}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="h-6 w-px bg-zinc-700 mx-1 hidden sm:block"></div>
        
        <button
          onClick={onClear}
          className="p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-md transition-colors"
          title="Clear Editor"
        >
          <Trash2 className="w-5 h-5" />
        </button>

        <button
          onClick={onCopyCss}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors shadow-lg shadow-blue-500/20 active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Copy CSS</span>
        </button>
      </div>
    </header>
  );
};
