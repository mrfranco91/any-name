import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels';
import FileUploader from './FileUploader';
import { useDesignSystemStore } from '../store/useDesignSystemStore';
import Navigator from './Navigator';
import Playground from './Playground';
import Inspector from './Inspector';
import CssViewer from './CssViewer';
import BottomPanel from './BottomPanel';

export default function Layout() {
  const cssText = useDesignSystemStore((state) => state.currentCssText);

  if (!cssText) {
    return <FileUploader />;
  }

  return (
    <div className="h-screen w-screen font-sans">
      <PanelGroup direction="vertical">
        <Panel defaultSize={70}>
          <PanelGroup direction="horizontal">
            <Panel defaultSize={20} minSize={15} className="bg-slate-800/50">
              <Navigator />
            </Panel>
            <PanelResizeHandle className="w-2 bg-slate-800 hover:bg-sky-500 transition-colors" />
            <Panel minSize={30}>
              <Playground />
            </Panel>
            <PanelResizeHandle className="w-2 bg-slate-800 hover:bg-sky-500 transition-colors" />
            <Panel defaultSize={30} minSize={20} className="bg-slate-800/50">
              <Inspector />
            </Panel>
          </PanelGroup>
        </Panel>
        <PanelResizeHandle className="h-2 bg-slate-800 hover:bg-sky-500 transition-colors" />
        <Panel defaultSize={30} minSize={10} className="bg-slate-950">
          <BottomPanel />
        </Panel>
      </PanelGroup>
    </div>
  );
}
