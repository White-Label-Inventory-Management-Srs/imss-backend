import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client/extension';
import dotenv from 'dotenv';
import { Pool } from 'pg';
// import logger from '../logger/winston.logger';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

// export const connectDB = async () => {
//     try {
//     await prisma
//     logger.info('🐘 PostgreSQL connected via Prisma');
//   } catch (error) {
//     logger.error(`❌ Database connection error: ${error}`);
//   }
// };

export default prisma;
