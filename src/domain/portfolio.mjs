const cashPattern = /^\d+(?:\.\d{1,2})?$/;
const quantityPattern = /^\d+(?:\.\d+)?$/;

export function isValidPortfolio(input, cases) {
  if (!input || typeof input.cash !== 'string' || !cashPattern.test(input.cash)
      || !Array.isArray(input.positions)) return false;

  const selectedCase = cases.find(item => item.id === input.caseId);
  if (!selectedCase) return false;

  const allowed = new Set(selectedCase.assets.map(asset => asset.id));
  const seen = new Set();

  for (const position of input.positions) {
    if (!position || !allowed.has(position.assetId) || seen.has(position.assetId)
        || typeof position.quantity !== 'string' || !quantityPattern.test(position.quantity)
        || !/[1-9]/.test(position.quantity)) return false;
    seen.add(position.assetId);
  }
  return true;
}
