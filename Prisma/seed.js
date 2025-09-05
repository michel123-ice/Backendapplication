import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@loanapp.local";
  const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existing) {
    const hash = await bcrypt.hash("Admin123!", 10);
    await prisma.user.create({
      data: { name: "Admin", email: adminEmail, password: hash, role: "ADMIN" }
    });
    console.log("Seeded admin:", adminEmail, "password: Admin123!");
  } else {
    console.log("Admin already exists.");
  }
}
main().finally(() => prisma.$disconnect());
