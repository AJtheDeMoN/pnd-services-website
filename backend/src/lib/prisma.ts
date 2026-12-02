import { PrismaClient } from "@prisma/client";

// Reuse a single PrismaClient instance across ts-node-dev reloads in development
// to avoid opening a new database connection pool on every reload.
const globalForPrisma = global as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
