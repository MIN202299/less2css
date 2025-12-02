export interface LessVersion {
  label: string;
  value: string;
}

export interface CompilationResult {
  css: string;
  error: string | null;
  errorLine?: number;
}

// Extend the window interface to include the Less object loaded from CDN
declare global {
  interface Window {
    less: {
      render: (
        input: string,
        options?: any,
        callback?: (error: any, output: any) => void
      ) => Promise<any>; // Some versions return promise, some use callback
      [key: string]: any;
    };
  }
}
