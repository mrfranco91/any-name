import { useState } from 'react';
import CssViewer from './CssViewer';
import SystemIntegrityScan from './SystemIntegrityScan';

export default function BottomPanel() {
  const [activeTab, setActiveTab] = useState('css');

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center border-b border-slate-700">
        <button onClick={() => setActiveTab('css')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'css' ? 'text-sky-400 border-b-2 border-sky-400' : 'text-slate-400'}`}>CSS Viewer</button>
        <button onClick={() => setActiveTab('scan')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'scan' ? 'text-sky-400 border-b-2 border-sky-400' : 'text-slate-400'}`}>System Integrity</button>
      </div>
      <div className="flex-grow overflow-y-auto">
        {activeTab === 'css' && <CssViewer />}
        {activeTab === 'scan' && <SystemIntegrityScan />}
      </div>
    </div>
  );
}
