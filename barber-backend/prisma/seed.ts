// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('❌ DATABASE_URL is required for seeding!');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting seeding services...');

  await prisma.barberService.deleteMany();

  await prisma.barberService.createMany({
    data: [
      { name: 'Hair Cut', points: 10 },
      { name: 'Beard', points: 5 },
      { name: 'Hair + Beard', points: 15 },
      { name: 'Hair premium', points: 20 },
    ],
  });

  console.log('✅ Seeding completed perfectly!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
