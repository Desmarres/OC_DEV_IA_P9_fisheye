// Charge les variables d'environnement pour les scripts exécutés hors du runtime Next.js.
import 'dotenv/config';

import { PrismaClient } from '../generated/prisma/client.ts';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const globalForPrisma = globalThis;

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter: new PrismaBetterSqlite3({
            url: process.env.DATABASE_URL,
        }),
    });

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}
