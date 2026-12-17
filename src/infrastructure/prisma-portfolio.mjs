import { setTimeout } from 'node:timers/promises';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { Prisma, PrismaClient } from '@prisma/client';

const id = 'local';
const positionFields = {
  orderBy: { assetId: 'asc' },
  select: { assetId: true, quantity: true },
};
const include = { positions: positionFields };

export function openRepository(url) {
  const prisma = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url, timeout: 0 }) });

  return {
    read() {
      return prisma.portfolio.findUnique({ where: { id }, include });
    },
    async create({ caseId, cash, positions }) {
      for (let attempt = 0; ; attempt++) {
        try {
          return await prisma.portfolio.create({
            data: { id, caseId, cash, positions: { create: positions } },
            include,
          });
        } catch (error) {
          if (!(error instanceof Prisma.PrismaClientKnownRequestError)) throw error;
          if (error.code === 'P2002'
              && await prisma.portfolio.findUnique({ where: { id }, select: { id: true } })) {
            return null;
          }
          if (error.code !== 'P1008' || attempt === 4) throw error;
          // Let another connection finish its transaction without blocking the event loop.
          await setTimeout(10 * (attempt + 1));
        }
      }
    },
    close() {
      return prisma.$disconnect();
    },
  };
}
