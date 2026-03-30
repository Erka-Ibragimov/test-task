import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.POSTGRES_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.promoActivation.deleteMany();
  await prisma.promoCode.deleteMany();
  await prisma.user.deleteMany();

  const users = [
    {
      email: 'alice@example.com',
      password: 'password123',
    },
    {
      email: 'bob@example.com',
      password: 'password123',
    },
    {
      email: 'carol@example.com',
      password: 'password123',
    },
  ];

  await prisma.user.createMany({
    data: users,
  });

  const now = Date.now();
  const inDays = (days: number) => new Date(now + days * 24 * 60 * 60 * 1000);

  const promos = [
    {
      code: 'PROMO10',
      discountPercent: 10,
      activationLimit: 3,
      currentActivations: 0,
      expiresAt: inDays(30),
    },
    {
      code: 'PROMO15',
      discountPercent: 15,
      activationLimit: 2,
      currentActivations: 0,
      expiresAt: inDays(20),
    },
    {
      code: 'PROMO20',
      discountPercent: 20,
      activationLimit: 5,
      currentActivations: 0,
      expiresAt: inDays(60),
    },
    {
      code: 'PROMO25',
      discountPercent: 25,
      activationLimit: 1,
      currentActivations: 0,
      expiresAt: inDays(10),
    },
    {
      code: 'PROMO30',
      discountPercent: 30,
      activationLimit: 4,
      currentActivations: 0,
      expiresAt: inDays(45),
    },
  ];

  await prisma.promoCode.createMany({
    data: promos,
  });
}

main()
  .then(() => {
    console.log('Seed completed');
  })
  .catch((e: any) => {
    console.error('Seed failed', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

