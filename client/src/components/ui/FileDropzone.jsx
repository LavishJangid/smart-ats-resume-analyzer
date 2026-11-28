import { useRef, useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

const ALLOWED_EXTENSIONS = ['.txt', '.md', '.json'];

function extractTextFromJson(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === 'string') return parsed;
    return Object.entries(parsed)
      .map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v, null, 2) : String(v)}`)
      .join('\n');
  } catch {
    return raw;
  }
}

export function FileDropzone({
  onFileLoaded,
  onClear,
  accept = '.txt,.md,.json',
  maxSizeBytes = 2 * 1024 * 1024,
  fileName = '',
  className = '',
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  const processFile = async (file) => {
    setError('');
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const isAllowed = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!isAllowed) {
      setError('Unsupported file format. Please upload a .txt, .md, or .json file.');
      return;
    }
    if (file.size > maxSizeBytes) {
      setError(`File exceeds ${Math.round(maxSizeBytes / (1024 * 1024))}MB size limit.`);
      return;
    }
    const raw = await file.text();
    const content = lowerName.endsWith('.json') ? extractTextFromJson(raw) : raw;
    onFileLoaded?.({ name: file.name, size: file.size, content, raw });
  };

  return (
    <div className={className}>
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
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
          dragging
            ? 'border-brand-500 bg-brand-50/70 dark:bg-brand-950/40'
            : error
            ? 'border-rose-400 bg-rose-50/40 dark:bg-rose-950/20'
            : 'border-slate-300 dark:border-slate-700 hover:border-brand-400 bg-slate-50/50 dark:bg-slate-900/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={(e) => {
            processFile(e.target.files?.[0]);
            e.target.value = '';
          }}
          className="hidden"
        />
        {fileName && onClear ? (
          <button
            type="button"
            aria-label="Clear uploaded file"
            onClick={(e) => {
              e.stopPropagation();
              setError('');
              onClear();
            }}
            className="absolute top-3 right-3 rounded-lg p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
        <div className="mx-auto h-11 w-11 rounded-xl bg-brand-50 dark:bg-brand-950/70 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3">
          {fileName ? <FileText className="h-5 w-5" /> : <UploadCloud className="h-5 w-5" />}
        </div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
          {fileName ? `Loaded: ${fileName}` : 'Drop your resume here or click to browse'}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Supports .txt, .md, and .json up to {Math.round(maxSizeBytes / (1024 * 1024))}MB
        </p>
      </div>
      {error ? <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{error}</p> : null}
    </div>
  );
}

export default FileDropzone;
