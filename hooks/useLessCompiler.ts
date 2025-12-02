import { useState, useEffect, useRef } from 'react';
import { compileLess, loadLessScript } from '../services/lessService';
import { CompilationResult } from '../types';

export const useLessCompiler = (code: string, version: string) => {
  const [result, setResult] = useState<CompilationResult>({ css: '', error: null });
  const [isCompilerReady, setIsCompilerReady] = useState(false);
  const [isLoadingScript, setIsLoadingScript] = useState(false);

  // Debounce ref
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load script when version changes
  useEffect(() => {
    let mounted = true;
    
    const initCompiler = async () => {
      setIsLoadingScript(true);
      setIsCompilerReady(false);
      try {
        await loadLessScript(version);
        if (mounted) {
          setIsCompilerReady(true);
          // Trigger immediate compile after load
          triggerCompile(code);
        }
      } catch (e) {
        console.error(e);
        if (mounted) {
          setResult(prev => ({ ...prev, error: `Failed to load LESS ${version}` }));
        }
      } finally {
        if (mounted) setIsLoadingScript(false);
      }
    };

    initCompiler();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);

  // Compile when code changes (debounced)
  useEffect(() => {
    if (!isCompilerReady) return;
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(() => {
      triggerCompile(code);
    }, 500); // 500ms debounce

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, isCompilerReady]);

  const triggerCompile = async (inputCode: string) => {
    if (!inputCode.trim()) {
      setResult({ css: '', error: null });
      return;
    }
    const res = await compileLess(inputCode);
    setResult(res);
  };

  return { ...result, isCompilerReady, isLoadingScript };
};