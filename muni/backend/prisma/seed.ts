import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const datos = [
    { tipo: "ornato", anio: 2025, tarifa: "100.00", activo: true },
    { tipo: "canon_agua", anio: 2025, tarifa: "0.00", activo: true }
  ];

  for (const d of datos) {
    await prisma.service.upsert({
      where: { tipo_anio: { tipo: d.tipo, anio: d.anio } },
      update: { tarifa: d.tarifa, activo: d.activo },
      create: d
    });
  }
  console.log("✅ Seed aplicado");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
