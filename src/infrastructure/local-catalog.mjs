const cases = [{
  id: 'demo-eur',
  name: 'Cartera ficticia en euros',
  assets: [
    { id: 'demo-stock', instrument: 'Acción de prueba', market: 'Mercado ficticio' },
    { id: 'demo-etf', instrument: 'ETF de prueba', market: 'Mercado ficticio' },
    { id: 'demo-crypto', instrument: 'Criptoactivo de prueba' },
  ],
}];

export const localCatalog = {
  async list() {
    return structuredClone(cases);
  },
};
