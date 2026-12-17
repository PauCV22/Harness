/**
 * @typedef {{id:string, name:string, assets:Array<{id:string, instrument:string, market?:string}>}} PortfolioCase
 * @typedef {{list:() => Promise<PortfolioCase[]>}} Catalog
 * @typedef {{caseId:string, cash:string, positions:Array<{assetId:string, quantity:string}>}} PortfolioInput
 * @typedef {PortfolioInput & {id:string}} Portfolio
 * @typedef {{read:() => Promise<Portfolio|null>, create:(input:PortfolioInput) => Promise<Portfolio|null>}} PortfolioRepository
 */
export {};
