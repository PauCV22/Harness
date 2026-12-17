import { isValidPortfolio } from '../domain/portfolio.mjs';

export class PortfolioService {
  /** @param {{catalog:import('../domain/ports.mjs').Catalog, repository?:import('../domain/ports.mjs').PortfolioRepository}} ports */
  constructor({ catalog, repository }) {
    this.catalog = catalog;
    this.repository = repository;
  }

  listCases() {
    return this.catalog.list();
  }

  readPortfolio() {
    return this.repository.read();
  }

  async createPortfolio(input) {
    let cases;
    try {
      cases = await this.listCases();
    } catch {
      return { status: 503, body: { error: 'El catálogo no está disponible.' } };
    }

    if (!isValidPortfolio(input, cases)) {
      return { status: 422, body: { error: 'Revisa el caso, el efectivo y las posiciones.' } };
    }

    const { caseId, cash } = input;
    const positions = input.positions.map(({ assetId, quantity }) => ({ assetId, quantity }));
    const saved = await this.repository.create({ caseId, cash, positions });
    if (!saved) return { status: 409, body: { error: 'Ya existe una cartera.' } };
    return { status: 201, body: saved };
  }
}
