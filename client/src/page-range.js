const PART = String.raw`\s*\d+\s*(-\s*\d+\s*)?`;
const RANGE = new RegExp(`^${PART}(,${PART})*$`);

// extractPages() skips text it cannot read, so reject typos before calling it.
export const isPageRange = (text) => RANGE.test(text);
