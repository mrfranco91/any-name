import { useState } from 'react';
import { useDesignSystemStore } from '../store/useDesignSystemStore';
import DiffViewer from './DiffViewer';
import ChangeLog from './ChangeLog';

const InspectorPanel = () => {
  const { selectedSelector, parsedCss, applyPatch } = useDesignSystemStore();

  if (!selectedSelector || !parsedCss) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-slate-400">Click an element in the playground to inspect it.</p>
      </div>
    );
  }

  const rule = parsedCss.rules.find(r => r.selector === selectedSelector);

  if (!rule) {
    return (
      <div className="text-slate-400">
        <p>Could not find a matching rule for <code className="text-sky-400 bg-sky-900/50 px-1 py-0.5 rounded">{selectedSelector}</code>.</p>
      </div>
    );
  }

  const breadcrumbs = [rule.layer, ...rule.scope].join(' → ');

  return (
    <div>
      <p className="text-xs text-slate-500 mb-4">{breadcrumbs}</p>

      <div>
        <h3 className="font-semibold text-sky-400 font-mono mb-2">{rule.selector}</h3>
        <div className="space-y-2 bg-slate-900/50 p-3 rounded-md">
          {Object.entries(rule.properties).map(([prop, value]) => (
            <div key={prop} className="grid grid-cols-2 items-center gap-2 font-mono text-xs">
              <label htmlFor={`${rule.selector}-${prop}`} className="text-slate-400 text-right">{prop}:</label>
              <input 
                id={`${rule.selector}-${prop}`}
                type="text" 
                defaultValue={value}
                onBlur={(e) => applyPatch(rule.selector, prop, e.target.value)}
                className="bg-slate-800 text-slate-200 px-2 py-1 rounded-md w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Inspector() {
  const [activeTab, setActiveTab] = useState('inspector');

  return (
    <div className="p-4 h-full flex flex-col">
      <div className="flex items-center border-b border-slate-700 mb-4">
        <button onClick={() => setActiveTab('inspector')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'inspector' ? 'text-sky-400 border-b-2 border-sky-400' : 'text-slate-400'}`}>Inspector</button>
        <button onClick={() => setActiveTab('diff')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'diff' ? 'text-sky-400 border-b-2 border-sky-400' : 'text-slate-400'}`}>Diff</button>
        <button onClick={() => setActiveTab('log')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'log' ? 'text-sky-400 border-b-2 border-sky-400' : 'text-slate-400'}`}>Log</button>
      </div>

      <div className="flex-grow overflow-y-auto">
        {activeTab === 'inspector' && (
          <InspectorPanel />
        )}
        {activeTab === 'diff' && (
          <DiffViewer />
        )}
        {activeTab === 'log' && (
          <ChangeLog />
        )}
      </div>
    </div>
  );
}
