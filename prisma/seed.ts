import { PrismaClient } from "@prisma/client";
import { seedDatabase } from "./seed-runner";

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedDatabase(prisma);
    const counts = {
      categories: await prisma.category.count(),
      products: await prisma.product.count(),
      variants: await prisma.productVariant.count(),
      users: await prisma.user.count(),
      orders: await prisma.order.count(),
      enquiries: await prisma.enquiry.count(),
    };
    console.log("Seeded JeelFlow SQLite database:", counts);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
