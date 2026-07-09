import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@rentnest.com" },
    update: {},
    create: {
      name: "RentNest Admin",
      email: "admin@rentnest.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  const categories = ["Apartment", "House", "Studio", "Room"];
  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log("Seeding done Admin: admin@rentnest.com / admin123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
