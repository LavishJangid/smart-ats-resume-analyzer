import { useRef } from 'react';

export function FileDropzone({ onFileLoaded, accept = '.txt,.md,.json' }) {
  const inputRef = useRef(null);

  const handleChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onFileLoaded?.({ name: file.name, size: file.size, content: text });
  };

  return (
    <div>
      <input ref={inputRef} type="file" accept={accept} onChange={handleChange} className="hidden" />
      <button type="button" onClick={() => inputRef.current?.click()}>
        Upload Resume File
      </button>
    </div>
  );
}

export default FileDropzone;
