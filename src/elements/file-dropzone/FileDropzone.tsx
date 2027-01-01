'use client';

import { useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { Plus, X } from 'lucide-react';

interface CollectionItem {
  id: number;
  name: string;
  ext: string;
  size: string;
  progress: number;
  tint: string;
}

const TINTS = ['bg-[#f0eee9]', 'bg-[#e8edf0]', 'bg-[#eef0e9]', 'bg-[#f2ece9]'];

const extOf = (name: string) => {
  const part = name.split('.').pop();
  return part && part !== name ? part.slice(0, 4).toUpperCase() : 'FILE';
};

export function FileDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<CollectionItem[]>([
    { id: 1, name: 'lookbook.pdf', ext: 'PDF', size: '2.4 MB', progress: 100, tint: TINTS[0] },
    { id: 2, name: 'grid-v3.fig', ext: 'FIG', size: '1.1 MB', progress: 100, tint: TINTS[1] },
  ]);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    Array.from(list).forEach((file, idx) => {
      const id = Date.now() + Math.random();
      const size =
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;
      const tint = TINTS[(files.length + idx) % TINTS.length];
      setFiles((prev) => [{ id, name: file.name, ext: extOf(file.name), size, progress: 8, tint }, ...prev].slice(0, 6));

      let p = 8;
      const timer = window.setInterval(() => {
        p = Math.min(100, p + 16);
        setFiles((prev) => prev.map((it) => (it.id === id ? { ...it, progress: p } : it)));
        if (p >= 100) window.clearInterval(timer);
      }, 140);
    });
  };

  return (
    <div
      onDragOver={(e: DragEvent<HTMLDivElement>) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e: DragEvent<HTMLDivElement>) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
      className={`w-full max-w-[620px] rounded-2xl border p-5 transition-all duration-300 ${
        dragging
          ? 'scale-[1.01] border-zinc-900 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)]'
          : 'border-zinc-200 bg-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.04)]'
      }`}
    >
      <input ref={inputRef} type="file" multiple className="hidden" onChange={(e) => addFiles(e.target.files)} />

      {/* Minimal collection header */}
      <div className="mb-4 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold tracking-tight text-zinc-900">Collection</span>
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-500 tabular-nums">
            {files.length}
          </span>
        </div>
        <span className="text-xs text-zinc-400">
          {dragging ? 'Release to add' : 'Drop files anywhere here'}
        </span>
      </div>

      {/* Horizontal/grid folio collection */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {files.map((item) => {
          const done = item.progress >= 100;
          return (
            <div
              key={item.id}
              style={{ animation: 'collectionIn 320ms cubic-bezier(0.22, 1, 0.36, 1) both' }}
              className={`group relative flex h-32 flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/70 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-sm ${item.tint}`}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500">
                  {item.ext}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => setFiles((prev) => prev.filter((x) => x.id !== item.id))}
                  className="rounded-full p-0.5 text-zinc-400 opacity-0 transition-all group-hover:opacity-100 hover:bg-black/5 hover:text-zinc-800"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div>
                <p className="truncate text-xs font-medium text-zinc-900">{item.name}</p>
                <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-500">
                  <span>{done ? item.size : `${item.progress}%`}</span>
                  {done && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" title="Uploaded" />}
                </div>
              </div>

              {/* Subtle bottom progress hairline that fades out when complete */}
              <div
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-zinc-200/60 transition-opacity duration-500 ${
                  done ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <div
                  className="h-full bg-zinc-900 transition-all duration-150 ease-out"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          );
        })}

        {/* Minimal add tile */}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-32 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-zinc-300 bg-transparent text-zinc-400 transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-50 hover:text-zinc-900"
        >
          <Plus className="h-5 w-5" strokeWidth={1.75} />
          <span className="text-xs font-medium">Add file</span>
        </button>
      </div>

      <style>{`
        @keyframes collectionIn {
          from { opacity: 0; transform: translateY(8px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
