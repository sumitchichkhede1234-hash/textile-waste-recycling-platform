
import "dotenv/config";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const mysqlUrl = process.env.MYSQL_PUBLIC_URL;

if (!mysqlUrl) {
  throw new Error("MYSQL_PUBLIC_URL is missing");
}

const connectionUrl = new URL(mysqlUrl);

const adapter = new PrismaMariaDb({
  host: connectionUrl.hostname,
  port: Number(connectionUrl.port),
  user: decodeURIComponent(connectionUrl.username),
  password: decodeURIComponent(connectionUrl.password),
  database: connectionUrl.pathname.replace(/^\/+/, ""),
  connectionLimit: 5,
});

export const prisma = new PrismaClient({ adapter });
