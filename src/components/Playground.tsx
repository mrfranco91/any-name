

import { useState, useEffect, useRef, forwardRef } from 'react';
import { createPortal } from 'react-dom';
import { useDesignSystemStore } from '../store/useDesignSystemStore';
import PlaygroundContent from './PlaygroundContent';

const SandboxedFrame = forwardRef<HTMLIFrameElement, { children: React.ReactNode, cssText: string }>(({ children, cssText }, ref) => {
  const [iframeBody, setIframeBody] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const iframe = (ref as React.RefObject<HTMLIFrameElement>)?.current;
    if (iframe && iframe.contentWindow) {
      const doc = iframe.contentWindow.document;
      setIframeBody(doc.body);

      const styleElement = doc.createElement('style');
      styleElement.textContent = cssText;
      doc.head.innerHTML = '';
      doc.head.appendChild(styleElement);
    }
  }, [cssText, ref]);

  return (
    <iframe ref={ref} title="Design System Playground" className="w-full h-full bg-white" sandbox="allow-scripts allow-same-origin">
      {iframeBody && createPortal(children, iframeBody)}
    </iframe>
  );
});

export default function Playground() {
  const { cssText, parsedCss, setSelectedSelector } = useDesignSystemStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;

      const { type, classList } = event.data;
      if (type === 'element-selected' && parsedCss && classList) {
        const bestMatch = parsedCss.rules.find(rule => 
          classList.some((cls: string) => `.${cls}` === rule.selector)
        );
        if (bestMatch) {
          setSelectedSelector(bestMatch.selector);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [parsedCss, setSelectedSelector]);

  if (!cssText) {
    return <div>Loading CSS...</div>;
  }

  return (
    <div className="w-full h-full bg-slate-700 rounded-lg overflow-hidden">
      <SandboxedFrame ref={iframeRef} cssText={cssText}>
        <PlaygroundContent />
      </SandboxedFrame>
    </div>
  );
}
