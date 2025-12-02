import React, { useState } from 'react';
import { Header } from './components/Header';
import { EditorPanel } from './components/EditorPanel';
import { ErrorPanel } from './components/ErrorPanel';
import { useLessCompiler } from './hooks/useLessCompiler';
import { LESS_VERSIONS, DEFAULT_LESS_CODE } from './constants';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [lessCode, setLessCode] = useState(DEFAULT_LESS_CODE);
  const [version, setVersion] = useState(LESS_VERSIONS[0].value);
  const [dismissedError, setDismissedError] = useState<string | null>(null);

  const { css, error, isLoadingScript, isCompilerReady } = useLessCompiler(lessCode, version);

  // When a new error arrives, un-dismiss if it was dismissed to show it again (or simple sync)
  React.useEffect(() => {
    if (error) setDismissedError(null);
  }, [error]);

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the editor?')) {
      setLessCode('');
    }
  };

  const handleCopyCss = () => {
    if (css) {
      navigator.clipboard.writeText(css);
      // Optional: Add toast notification logic here
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-200">
      <Header 
        version={version} 
        setVersion={setVersion} 
        onClear={handleClear}
        onCopyCss={handleCopyCss}
      />

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Loading Overlay for script switching */}
        {isLoadingScript && (
            <div className="absolute inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                    <p className="text-zinc-400 font-medium">Loading LESS v{version}...</p>
                </div>
            </div>
        )}

        {/* Left: Input */}
        <div className="flex-1 h-[50vh] lg:h-auto border-b lg:border-b-0 lg:border-r border-zinc-800">
          <EditorPanel
            title="LESS Input"
            language="less"
            code={lessCode}
            onChange={setLessCode}
            placeholder="// Type your LESS code here..."
          />
        </div>

        {/* Right: Output */}
        <div className="flex-1 h-[50vh] lg:h-auto bg-zinc-900/30">
          <EditorPanel
            title="CSS Output"
            language="css"
            code={isCompilerReady ? (css || '/* Compiled CSS will appear here */') : 'Initializing compiler...'}
            readOnly={true}
          />
        </div>
      </main>

      {/* Error Footer */}
      <ErrorPanel 
        error={error && dismissedError !== error ? error : null} 
        onClose={() => error && setDismissedError(error)}
      />
    </div>
  );
};

export default App;
