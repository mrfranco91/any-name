import { useCallback } from 'react';
import { useDesignSystemStore } from '../store/useDesignSystemStore';

export default function FileUploader() {
  const setCssText = useDesignSystemStore((state) => state.setCssText);

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.name.endsWith('.css')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setCssText(text);
      };
      reader.readAsText(file);
    }
  }, [setCssText]);

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.name.endsWith('.css')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setCssText(text);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="flex items-center justify-center h-full">
      <div 
        className="border-2 border-dashed border-slate-600 rounded-xl w-full max-w-2xl h-96 flex flex-col items-center justify-center transition-colors hover:border-sky-500"
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <h2 className="text-2xl font-bold text-slate-300 mb-2">Blueprint Design Lab v2</h2>
        <p className="text-slate-400 mb-6">Drag & drop your <code className='text-sky-400 bg-sky-900/50 px-1 py-0.5 rounded'>index.css</code> file here</p>
        <label className="bg-slate-700 text-slate-200 px-6 py-2 rounded-md cursor-pointer hover:bg-slate-600">
          Or click to select a file
          <input type="file" className="hidden" accept=".css" onChange={handleFileChange} />
        </label>
      </div>
    </div>
  );
}
