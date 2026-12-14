import { PrismaClient } from "@prisma/client";
import { seedDatabase } from "../../prisma/seed-runner";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  seededPromise: Promise<void> | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/**
 * Ensures the SQLite database has seed data on first request so `npm run dev`
 * works out of the box even after a fresh clone or DB reset.
 */
export async function ensureSeeded(): Promise<void> {
  if (!globalForPrisma.seededPromise) {
    globalForPrisma.seededPromise = seedDatabase(prisma).catch((err) => {
      globalForPrisma.seededPromise = undefined;
      console.error("Auto-seed error:", err);
    });
  }
  await globalForPrisma.seededPromise;
}
