import { PrismaClient } from '@prisma/client';

const databaseUrl = process.env.DATABASE_URL || "postgres://cd5f5b67fa0e94337c209109319754f47937df0a9bf4d378bd6894bbe9329e70:sk_FlIyNYA_kzbTmmxAf7SQp@db.prisma.io:5432/postgres?sslmode=require";

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: databaseUrl,
    },
  },
});

export default prisma;
