import { useRef, useState } from 'react';
import { UploadCloud, FileText } from 'lucide-react';

export function FileDropzone({ onFileLoaded, accept = '.txt,.md,.json', fileName = '' }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const processFile = async (file) => {
    if (!file) return;
    const content = await file.text();
    onFileLoaded?.({ name: file.name, size: file.size, content });
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={async (e) => {
        e.preventDefault();
        setDragging(false);
        await processFile(e.dataTransfer.files?.[0]);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
      }}
      className={`cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
        dragging
          ? 'border-brand-500 bg-brand-50/70 dark:bg-brand-950/40'
          : 'border-slate-300 dark:border-slate-700 hover:border-brand-400 bg-slate-50/50 dark:bg-slate-900/50'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={(e) => processFile(e.target.files?.[0])}
        className="hidden"
      />
      <div className="mx-auto h-11 w-11 rounded-xl bg-brand-50 dark:bg-brand-950/70 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3">
        {fileName ? <FileText className="h-5 w-5" /> : <UploadCloud className="h-5 w-5" />}
      </div>
      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
        {fileName ? `Loaded: ${fileName}` : 'Drop your resume here or click to browse'}
      </p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Supports .txt, .md, and .json resumes
      </p>
    </div>
  );
}

export default FileDropzone;
