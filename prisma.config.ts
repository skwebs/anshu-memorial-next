// prisma.config.ts
// In Prisma 7, prisma.config.ts datasource.url is used by the Prisma CLI (migrations, db push).
// Use DIRECT_URL (non-pooled) here so migrations don't go through PgBouncer.
// The runtime app uses DATABASE_URL (pooled) via PrismaPg adapter in lib/prisma.ts.
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL!,
  },
});
