import JSZip from 'jszip';
import { ScanResult } from '../types';

const HARDCODED_STYLE_PATTERNS = [
  {
    pattern: /style={{([^}]+)}}/g,
    suggestion: 'Avoid inline styles. Use design system tokens or utility classes instead.',
  },
  {
    pattern: /className="(?!bp-)[^"_]*-[\d#a-f]{3,}/g,
    suggestion: 'Avoid hardcoded colors. Use a design system color token.',
  },
  {
    pattern: /className="[^"_]*p(?:x|y|t|r|b|l)?-\d+/g,
    suggestion: 'Avoid hardcoded spacing. Use a design system spacing token.',
  },
];

const RELEVANT_FILE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.css'];

export const runIntegrityScan = async (file: File): Promise<ScanResult[]> => {
  const zip = await JSZip.loadAsync(file);
  const results: ScanResult[] = [];

  const promises = Object.values(zip.files).map(async (zipEntry) => {
    if (zipEntry.dir || !RELEVANT_FILE_EXTENSIONS.some(ext => zipEntry.name.endsWith(ext))) {
      return;
    }

    const content = await zipEntry.async('string');
    const lines = content.split('\n');

    lines.forEach((line, index) => {
      HARDCODED_STYLE_PATTERNS.forEach(({ pattern, suggestion }) => {
        const matches = line.matchAll(pattern);
        for (const match of matches) {
          results.push({
            filePath: zipEntry.name,
            line: index + 1,
            snippet: match[0],
            suggestion,
          });
        }
      });
    });
  });

  await Promise.all(promises);

  return results;
};
