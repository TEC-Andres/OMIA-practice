// Vercel build step. Prisma Postgres can take longer than Prisma's default 5 s
// connect timeout to accept the first connection, so raise it and retry.
import { execSync } from "node:child_process";

const key = "OMIA_EXAMS_VERCEL_DATABASE_URL";
if (!process.env[key]) throw new Error(`${key} is not set`);
const url = new URL(process.env[key]);
url.searchParams.set("connect_timeout", "60");

for (let attempt = 1; ; attempt++) {
  try {
    execSync("npx prisma migrate deploy", { stdio: "inherit", env: { ...process.env, [key]: url.toString() } });
    break;
  } catch (e) {
    if (attempt >= 3) throw e;
    console.log(`prisma migrate deploy failed (attempt ${attempt}/3), retrying in 10 s`);
    await new Promise((r) => setTimeout(r, 10_000));
  }
}
