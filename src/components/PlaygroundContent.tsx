import { useState, useEffect } from 'react';

export default function PlaygroundContent() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target) {
        // Find the most specific element with classes
        let currentTarget: HTMLElement | null = target;
        while(currentTarget && currentTarget.classList.length === 0) {
          currentTarget = currentTarget.parentElement;
        }
        
        if (currentTarget) {
          const classList = Array.from(currentTarget.classList);
          window.parent.postMessage({ type: 'element-selected', classList }, '*');
        }
      }
    };

    document.body.addEventListener('click', handleClick, true);
    return () => {
      document.body.removeEventListener('click', handleClick, true);
    };
  }, []);
  const [isDark, setIsDark] = useState(false);

  const toggleDarkMode = () => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
    setIsDark(!isDark);
  };

  return (
    <div className="p-8 bg-background text-foreground font-sans">
      <button onClick={toggleDarkMode} className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-md">
        Toggle Dark Mode
      </button>

      <h1 className="text-4xl font-bold mb-4">Blueprint Playground</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Colors & Surfaces</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-6 rounded-lg bg-background border"><p>Background</p></div>
          <div className="p-6 rounded-lg bg-card border"><p className="text-card-foreground">Card</p></div>
          <div className="p-6 rounded-lg bg-muted border"><p className="text-muted-foreground">Muted</p></div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Typography</h2>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Display Heading</h1>
          <h2 className="text-2xl font-semibold">Section Header</h2>
          <p>This is a paragraph of body text. It should be legible and well-spaced. It can contain <strong>strong</strong> and <em>emphasized</em> text.</p>
          <p className="text-sm text-muted-foreground">This is a smaller, muted text for captions or secondary information.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Buttons</h2>
        <div className="flex items-center gap-4">
          <button className="bp-button-primary">Primary</button>
          <button className="bp-button-secondary">Secondary</button>
          <button className="bp-button-destructive">Destructive</button>
          <button className="bp-button-ghost">Ghost</button>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Inputs</h2>
        <div className="space-y-4 max-w-sm">
          <input type="text" placeholder="Standard Input" className="bp-input" />
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">Label</label>
            <input id="name" type="text" placeholder="Input with Label" className="bp-input" />
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Icon Sample</h2>
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="bp-icon">
          <path d="m12 19-7-7 7-7"/>
          <path d="M19 12H5"/>
        </svg>
      </section>

      <div className="fixed bottom-0 left-0 right-0 p-2 border-t bg-background/80 backdrop-blur-sm">
        <div className="bp-bottom-nav">
          <p>Bottom Nav Example</p>
        </div>
      </div>
    </div>
  );
}
