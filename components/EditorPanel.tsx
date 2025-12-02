import React from 'react';
import { Copy, FileCode, FileType } from 'lucide-react';

interface EditorPanelProps {
  title: string;
  code: string;
  onChange?: (val: string) => void;
  readOnly?: boolean;
  language: 'less' | 'css';
  placeholder?: string;
  highlightLine?: number;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  title,
  code,
  onChange,
  readOnly = false,
  language,
  placeholder,
}) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950/50">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/50 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-zinc-400">
          {language === 'less' ? (
            <FileCode className="w-4 h-4" />
          ) : (
            <FileType className="w-4 h-4" />
          )}
          <span className="text-xs font-semibold uppercase tracking-wider">{title}</span>
        </div>
        {readOnly && code && (
          <button
            onClick={handleCopy}
            className="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1 transition-colors"
          >
            <Copy className="w-3 h-3" />
            Copy
          </button>
        )}
      </div>

      {/* Editor Area */}
      <div className="relative flex-1 overflow-hidden group">
        <textarea
          value={code}
          onChange={(e) => onChange?.(e.target.value)}
          readOnly={readOnly}
          placeholder={placeholder}
          className={`
            w-full h-full p-4 bg-transparent text-zinc-300 resize-none outline-none editor-font text-sm leading-6
            ${readOnly ? 'cursor-default text-zinc-400' : 'cursor-text'}
          `}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
        />
        
        {/* Subtle gradient hints for scrolling if needed, handled by native scrollbar mostly */}
      </div>
    </div>
  );
};
