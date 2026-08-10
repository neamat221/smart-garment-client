import { useCallback, useRef, useState } from 'react';
import { UploadCloud, ImageOff } from 'lucide-react';

export default function ImageUploader({ onSelect, previewUrl }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = useCallback(
    (files) => {
      const file = files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) return;
      onSelect(file);
    },
    [onSelect]
  );

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
      className={`relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
        dragging ? 'border-[var(--thread)] bg-[var(--thread)]/5' : 'border-[var(--line)] bg-white'
      }`}
    >
      {previewUrl ? (
        <img src={previewUrl} alt="Fabric preview" className="max-h-64 rounded-lg object-contain" />
      ) : (
        <>
          <UploadCloud className="mb-3 h-9 w-9 text-[var(--thread)]" strokeWidth={1.6} />
          <p className="font-display text-base font-semibold">Drag &amp; drop fabric image</p>
          <p className="mt-1 text-sm text-[var(--muted)]">JPG or PNG, up to 10MB</p>
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-5 rounded-full bg-[var(--thread)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--thread-dark)]"
      >
        {previewUrl ? 'Choose a different image' : 'Choose image'}
      </button>

      {!previewUrl && (
        <p className="mt-4 flex items-center gap-1.5 text-xs text-[var(--muted)]">
          <ImageOff className="h-3.5 w-3.5" /> No file selected yet
        </p>
      )}
    </div>
  );
}
