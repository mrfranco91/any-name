export interface Range {
  start: number;
  end: number;
}

export interface CssToken {
  name: string;
  value: string;
  range: Range;
  scope: string[];
  layer: string;
}

export interface CssRule {
  selector: string;
  range: Range;
  properties: { [key: string]: string };
  propertyRanges: { [key: string]: Range };
  scope: string[];
  layer: string;
}

export interface ParsedCss {
  layers: { [key: string]: Range };
  scopes: { [key: string]: Range };
  tokens: CssToken[];
  rules: CssRule[];
}

export interface DesignSystemState {
  originalCssText: string | null;
  currentCssText: string | null;
  parsedCss: ParsedCss | null;
  setCssText: (css: string) => void;
  parseAndSetCss: (css: string) => void;
  selectedSelector: string | null;
  setSelectedSelector: (selector: string | null) => void;
  applyPatch: (selector: string, prop: string, value: string) => void;
  history: string[];
  historyIndex: number;
  undo: () => void;
  redo: () => void;
  scanResults: ScanResult[];
  isScanning: boolean;
  runScan: (file: File) => void;
}

export interface ScanResult {
  filePath: string;
  line: number;
  snippet: string;
  suggestion: string;
}
