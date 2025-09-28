import { PrismaClient } from '@prisma/client';
import { dev } from '$app/environment';

declare global {
  var __prisma: PrismaClient | undefined;
}

// Prevent multiple instances during development
export const prisma = globalThis.__prisma || new PrismaClient({
  log: dev ? ['query', 'error', 'warn'] : ['error'],
  errorFormat: 'pretty',
});

if (dev) {
  globalThis.__prisma = prisma;
}

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});