import { CompilationResult } from '../types';

/**
 * Dynamically loads a specific version of LESS from a CDN.
 * Ensures we don't pollute the DOM with multiple versions.
 */
export const loadLessScript = (version: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    // Check if this version is already loaded (optimization)
    const existingScript = document.getElementById('less-compiler-script');
    if (existingScript) {
      existingScript.remove();
      // We also need to clear window.less to ensure a fresh load
      // although less usually attaches itself on load.
      // @ts-ignore
      delete window.less;
    }

    const script = document.createElement('script');
    script.id = 'less-compiler-script';
    script.src = `https://cdn.jsdelivr.net/npm/less@${version}/dist/less.min.js`;
    script.async = true;

    script.onload = () => {
      resolve();
    };

    script.onerror = () => {
      reject(new Error(`Failed to load LESS version ${version}`));
    };

    document.head.appendChild(script);
  });
};

/**
 * Compiles LESS code using the globally loaded window.less instance.
 */
export const compileLess = (code: string): Promise<CompilationResult> => {
  return new Promise((resolve) => {
    if (!window.less) {
      resolve({ css: '', error: 'LESS compiler not yet loaded.' });
      return;
    }

    try {
      // less.render signature varies slightly by version but generally accepts (input, options, callback)
      // or returns a promise in newer versions.
      const render = window.less.render(code, {});
      
      // Handle Promise return (v3, v4)
      if (render instanceof Promise) {
        render.then(
          (output: any) => {
            resolve({ css: output.css, error: null });
          },
          (err: any) => {
             resolve({ 
               css: '', 
               error: formatError(err), 
               errorLine: err.line 
             });
          }
        );
      } 
      // Fallback logic if it were a pure callback API (older versions), 
      // though render() returning promise is standard for the versions we picked.
    } catch (e: any) {
      resolve({ css: '', error: e.message || 'Unknown error occurred' });
    }
  });
};

const formatError = (err: any): string => {
  if (typeof err === 'string') return err;
  const msg = err.message || 'Unknown Error';
  const line = err.line ? ` Line ${err.line}` : '';
  const col = err.column ? `, Column ${err.column}` : '';
  const extract = err.extract ? `\n\nCode around error:\n${err.extract.join('\n')}` : '';
  return `Error: ${msg}${line}${col}${extract}`;
};
