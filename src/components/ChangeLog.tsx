import { useDesignSystemStore } from '../store/useDesignSystemStore';

export default function ChangeLog() {
  const { history, historyIndex, undo, redo } = useDesignSystemStore();

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">Change Log</h3>
        <div className="flex items-center gap-2">
          <button onClick={undo} disabled={historyIndex <= 0} className="px-2 py-1 text-xs bg-slate-700 rounded-md disabled:opacity-50">Undo</button>
          <button onClick={redo} disabled={historyIndex >= history.length - 1} className="px-2 py-1 text-xs bg-slate-700 rounded-md disabled:opacity-50">Redo</button>
        </div>
      </div>
      <ul className="text-xs text-slate-400 space-y-1">
        {history.map((_, index) => (
          <li key={index} className={`p-1 rounded-md ${index === historyIndex ? 'bg-sky-900/50' : ''}`}>
            {index === 0 ? 'Initial state' : `Edit ${index}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
