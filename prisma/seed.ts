import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultCategories = [
  { name: "Frutas", icon: "🍎", color: "#ef4444", sortOrder: 1 },
  { name: "Verduras e Legumes", icon: "🥦", color: "#22c55e", sortOrder: 2 },
  { name: "Laticínios", icon: "🧀", color: "#fbbf24", sortOrder: 3 },
  { name: "Carnes", icon: "🥩", color: "#dc2626", sortOrder: 4 },
  { name: "Padaria", icon: "🍞", color: "#d97706", sortOrder: 5 },
  { name: "Limpeza", icon: "🧹", color: "#3b82f6", sortOrder: 6 },
  { name: "Bebidas", icon: "🥤", color: "#8b5cf6", sortOrder: 7 },
  { name: "Higiene", icon: "🧴", color: "#06b6d4", sortOrder: 8 },
  { name: "Congelados", icon: "🧊", color: "#67e8f9", sortOrder: 9 },
  { name: "Mercearia", icon: "🏪", color: "#f97316", sortOrder: 10 },
  { name: "Temperos", icon: "🌶️", color: "#a3e635", sortOrder: 11 },
  { name: "Pet", icon: "🐾", color: "#a78bfa", sortOrder: 12 },
  { name: "Outros", icon: "📦", color: "#6b7280", sortOrder: 13 },
];

async function main() {
  console.log("Seeding default categories...");

  // Delete existing default categories and recreate
  await prisma.category.deleteMany({ where: { isDefault: true } });

  await prisma.category.createMany({
    data: defaultCategories.map((cat) => ({
      ...cat,
      isDefault: true,
    })),
  });

  console.log(`Seeded ${defaultCategories.length} default categories.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
