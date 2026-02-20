import postcss from 'postcss';
import { ParsedCss, CssToken, CssRule, Range } from '../types';

function getRange(node: postcss.Node): Range {
  if (!node.source || !node.source.start || !node.source.end) {
    return { start: 0, end: 0 };
  }
  return {
    start: node.source.start.offset,
    end: node.source.end.offset + 1,
  };
}

export const parseCss = (cssText: string): ParsedCss => {
  const root = postcss.parse(cssText);
  const parsed: ParsedCss = {
    layers: {},
    scopes: {},
    tokens: [],
    rules: [],
  };

  const traverse = (node: postcss.Container, currentScope: string[], currentLayer: string) => {
    node.each(child => {
      let nextLayer = currentLayer;
      let nextScope = [...currentScope];

      if (child.type === 'atrule') {
        if (child.name === 'layer') {
          nextLayer = child.params;
          parsed.layers[nextLayer] = getRange(child);
          if (child.nodes) {
            traverse(child, nextScope, nextLayer);
          }
          return; // Continue to next sibling
        } else if (child.name.startsWith('media')) {
          const scopeName = `@${child.name} ${child.params}`;
          nextScope.push(scopeName);
          parsed.scopes[scopeName] = getRange(child);
        }
      }

      if (child.type === 'rule') {
        const isScopeRule = [':root', '.dark'].some(s => child.selector.startsWith(s));
        if (isScopeRule) {
          nextScope.push(child.selector);
          parsed.scopes[child.selector] = getRange(child);
        }

        const rule: CssRule = {
          selector: child.selector,
          range: getRange(child),
          properties: {},
          propertyRanges: {},
          scope: nextScope,
          layer: nextLayer,
        };

        let hasProperties = false;
        child.each(decl => {
          if (decl.type === 'decl') {
            hasProperties = true;
            rule.properties[decl.prop] = decl.value;
            rule.propertyRanges[decl.prop] = getRange(decl);

            if (decl.prop.startsWith('--')) {
              const token: CssToken = {
                name: decl.prop,
                value: decl.value,
                range: getRange(decl),
                scope: nextScope,
                layer: nextLayer,
              };
              parsed.tokens.push(token);
            }
          }
        });

        if (hasProperties) {
          parsed.rules.push(rule);
        }
        
        if (child.nodes && isScopeRule) {
          traverse(child, nextScope, nextLayer);
        }

      } else if (child.type === 'atrule' && child.nodes) {
        traverse(child, nextScope, nextLayer);
      }
    });
  };

  traverse(root, [], 'base'); // Start with a default layer

  return parsed;
};
