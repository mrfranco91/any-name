import { useDesignSystemStore } from '../store/useDesignSystemStore';
import { diffChars } from 'diff';

export default function DiffViewer() {
  const { originalCssText, currentCssText } = useDesignSystemStore();

  if (!originalCssText || !currentCssText) {
    return null;
  }

  const differences = diffChars(originalCssText, currentCssText);

  return (
    <pre className="p-2 text-xs font-mono bg-slate-950 rounded-md overflow-auto">
      {differences.map((part, index) => {
        const color = part.added ? 'text-green-400' : part.removed ? 'text-red-400' : 'text-slate-500';
        const background = part.added ? 'bg-green-900/20' : part.removed ? 'bg-red-900/20' : 'transparent';
        return <span key={index} className={`${color} ${background}`}>{part.value}</span>;
      })}
    </pre>
  );
}
