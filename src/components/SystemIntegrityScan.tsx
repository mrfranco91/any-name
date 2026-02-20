import { useDesignSystemStore } from '../store/useDesignSystemStore';

export default function SystemIntegrityScan() {
  const { runScan, isScanning, scanResults } = useDesignSystemStore();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.name.endsWith('.zip')) {
      runScan(file);
    }
  };

  return (
    <div className="p-4 h-full overflow-y-auto">
      <h2 className="text-lg font-bold mb-4 text-slate-100">System Integrity Scan</h2>
      <p className="text-sm text-slate-400 mb-4">Upload a project zip file to scan for hardcoded styling patterns.</p>
      
      <input type="file" accept=".zip" onChange={handleFileChange} disabled={isScanning} className="mb-4" />

      {isScanning && <p>Scanning...</p>}

      {scanResults.length > 0 && (
        <div>
          <h3 className="font-semibold mb-2">Scan Results ({scanResults.length} found)</h3>
          <div className="space-y-4">
            {scanResults.map((result, index) => (
              <div key={index} className="bg-slate-800/50 p-3 rounded-md">
                <p className="font-mono text-xs text-sky-400">{result.filePath}:{result.line}</p>
                <pre className="text-xs bg-slate-950 p-2 rounded-md my-2 overflow-auto"><code>{result.snippet}</code></pre>
                <p className="text-xs text-amber-400">{result.suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
