import "dotenv/config";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

// Read database password
const dbPassword = process.env.DB_PASSWORD;

if (!dbPassword) {
  throw new Error("DB_PASSWORD is missing in .env file");
}

// Create database adapter
const adapter = new PrismaMariaDb({
  host: "localhost",
  port: 3306,
  user: "root",
  password: dbPassword,
  database: "textile_recycling_db",
  connectionLimit: 5,
});

// Create Prisma Client
export const prisma = new PrismaClient({ adapter });