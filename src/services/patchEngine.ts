import { ParsedCss } from '../types';

export const applyPatch = (
  currentCssText: string,
  parsedCss: ParsedCss,
  selector: string,
  prop: string,
  newValue: string
): string => {
  const rule = parsedCss.rules.find(r => r.selector === selector);
  if (!rule) {
    console.error(`Could not find rule with selector: ${selector}`);
    return currentCssText;
  }

  const propertyRange = rule.propertyRanges[prop];
  if (!propertyRange) {
    console.error(`Could not find property '${prop}' in rule '${selector}'`);
    return currentCssText;
  }

  // Find the value part of the declaration
  const declarationText = currentCssText.substring(propertyRange.start, propertyRange.end);
  const colonIndex = declarationText.indexOf(':');
  if (colonIndex === -1) {
    console.error(`Invalid declaration format: ${declarationText}`);
    return currentCssText;
  }

  const valueStartOffset = propertyRange.start + colonIndex + 1;
  const valueText = currentCssText.substring(valueStartOffset, propertyRange.end);
  const valueTrimmed = valueText.trim();
  const valueStartIndex = valueStartOffset + valueText.indexOf(valueTrimmed);
  const valueEndIndex = valueStartIndex + valueTrimmed.length;

  const newCssText = 
    currentCssText.substring(0, valueStartIndex) + 
    newValue + 
    currentCssText.substring(valueEndIndex);

  return newCssText;
};
