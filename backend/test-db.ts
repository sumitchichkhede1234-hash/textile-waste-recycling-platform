import { prisma } from "./config/db";

async function main() {
  const users = await prisma.users.count();

  console.log("Database connected successfully!");
  console.log("Total users:", users);
}

main()
  .catch((error) => {
    console.error("Database connection failed:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });