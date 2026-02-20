import { create } from 'zustand';
import { DesignSystemState, ParsedCss } from '../types';
import { parseCss } from '../services/parserEngine';
import { applyPatch } from '../services/patchEngine';
import { runIntegrityScan } from '../services/integrityScanEngine';

export const useDesignSystemStore = create<DesignSystemState>((set) => ({
  originalCssText: null,
  currentCssText: null,
  parsedCss: null,
  history: [],
  historyIndex: -1,
  setCssText: (css: string) => {
    const parsed = parseCss(css);
    set({ 
      originalCssText: css, 
      currentCssText: css, 
      parsedCss: parsed as ParsedCss,
      history: [css],
      historyIndex: 0,
    });
  },
  // This will be used later for edits
  parseAndSetCss: (css: string) => {
    const parsed = parseCss(css);
    set({ 
      currentCssText: css, 
      parsedCss: parsed as ParsedCss, // Cast needed for now
    });
  },
  selectedSelector: null,
  setSelectedSelector: (selector: string | null) => set({ selectedSelector: selector }),

  applyPatch: (selector: string, prop: string, value: string) => {
    set(state => {
      if (!state.currentCssText || !state.parsedCss) {
        return state;
      }
      const newCssText = applyPatch(state.currentCssText, state.parsedCss, selector, prop, value);
      const newParsedCss = parseCss(newCssText);
      const newHistory = [...state.history.slice(0, state.historyIndex + 1), newCssText];
      return {
        currentCssText: newCssText,
        parsedCss: newParsedCss as ParsedCss,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },
  undo: () => {
    set(state => {
      if (state.historyIndex <= 0) {
        return state;
      }
      const newIndex = state.historyIndex - 1;
      const newCssText = state.history[newIndex];
      const newParsedCss = parseCss(newCssText);
      return {
        currentCssText: newCssText,
        parsedCss: newParsedCss as ParsedCss,
        historyIndex: newIndex,
      };
    });
  },
  redo: () => {
    set(state => {
      if (state.historyIndex >= state.history.length - 1) {
        return state;
      }
      const newIndex = state.historyIndex + 1;
      const newCssText = state.history[newIndex];
      const newParsedCss = parseCss(newCssText);
      return {
        currentCssText: newCssText,
        parsedCss: newParsedCss as ParsedCss,
        historyIndex: newIndex,
      };
    });
  },
  scanResults: [],
  isScanning: false,
  runScan: async (file: File) => {
    set({ isScanning: true, scanResults: [] });
    const results = await runIntegrityScan(file);
    set({ scanResults: results, isScanning: false });
  },
}));
