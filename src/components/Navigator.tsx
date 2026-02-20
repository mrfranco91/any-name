import { useDesignSystemStore } from '../store/useDesignSystemStore';
import { CssRule, CssToken } from '../types';

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <details open className="mb-2">
    <summary className="font-semibold text-slate-300 cursor-pointer hover:text-sky-400">{title}</summary>
    <div className="pl-4 mt-1 space-y-1 text-sm">{children}</div>
  </details>
);

const TokenPill = ({ token }: { token: CssToken }) => (
  <div className="flex items-center justify-between p-1 rounded-md hover:bg-slate-700/50 cursor-pointer">
    <span className="font-mono text-xs text-slate-400">{token.name}</span>
    <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: token.value }}></div>
  </div>
);

const RulePill = ({ rule }: { rule: CssRule }) => (
  <div className="p-1 rounded-md hover:bg-slate-700/50 cursor-pointer">
    <span className="font-mono text-xs text-sky-400">{rule.selector}</span>
  </div>
);

export default function Navigator() {
  const parsedCss = useDesignSystemStore((state) => state.parsedCss);

  if (!parsedCss) {
    return <div className="p-4 text-slate-400">No CSS loaded</div>;
  }

  const themeTokens = parsedCss.tokens.filter(t => t.layer === 'theme' || t.scope.includes(':root') || t.scope.includes('.dark'));
  const baseRules = parsedCss.rules.filter(r => r.layer === 'base');
  const componentRules = parsedCss.rules.filter(r => r.layer === 'components');
  const utilityRules = parsedCss.rules.filter(r => r.layer === 'utilities');

  return (
    <div className="p-4 h-full overflow-y-auto">
      <h2 className="text-lg font-bold mb-4 text-slate-100">Navigator</h2>
      
      <Section title="Theme Tokens">
        {themeTokens.map(token => <TokenPill key={token.name} token={token} />)}
      </Section>

      <Section title="Base Styles">
        {baseRules.map(rule => <RulePill key={rule.selector} rule={rule} />)}
      </Section>

      <Section title="Components">
        {componentRules.map(rule => <RulePill key={rule.selector} rule={rule} />)}
      </Section>

      <Section title="Utilities">
        {utilityRules.map(rule => <RulePill key={rule.selector} rule={rule} />)}
      </Section>
    </div>
  );
}
