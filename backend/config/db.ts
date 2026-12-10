
import "dotenv/config";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const mysqlUrl = process.env.MYSQL_PUBLIC_URL;
const dbPassword = process.env.DB_PASSWORD;

if (!mysqlUrl) {
  throw new Error("MYSQL_PUBLIC_URL is missing");
}

if (!dbPassword) {
  throw new Error("DB_PASSWORD is missing");
}

const connectionUrl = new URL(mysqlUrl);

const adapter = new PrismaMariaDb({
  host: connectionUrl.hostname,
  port: Number(connectionUrl.port || 3306),
  user: decodeURIComponent(connectionUrl.username),
  password: dbPassword,
  database: connectionUrl.pathname.replace(/^\/+/, ""),
  connectionLimit: 5,
});

export const prisma = new PrismaClient({ adapter });
