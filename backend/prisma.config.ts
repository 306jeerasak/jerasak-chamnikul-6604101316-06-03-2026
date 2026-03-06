import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  envFile: ".env",   // เพิ่มบรรทัดนี้
  datasource: {
    url: process.env.DATABASE_URL,
  },
});