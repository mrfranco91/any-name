import { useDesignSystemStore } from '../store/useDesignSystemStore';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function CssViewer() {
  const cssText = useDesignSystemStore((state) => state.currentCssText);

  if (!cssText) {
    return null;
  }

  return (
    <div className="h-full w-full overflow-auto">
      <SyntaxHighlighter language="css" style={vscDarkPlus} showLineNumbers customStyle={{ height: '100%', margin: 0, background: '#020617' }}>
        {cssText}
      </SyntaxHighlighter>
    </div>
  );
}
