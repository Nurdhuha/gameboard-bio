import 'pg';
import knex, { Knex } from 'knex';
import dotenv from 'dotenv';

import path from 'path';

dotenv.config();

const rawConnectionString = process.env.DATABASE_URL;

// Di Vercel Serverless + Supabase Pooler, otomatis arahkan port 5432 (Session Mode, maks 15 koneksi)
// ke port 6543 (Transaction Mode, mendukung ratusan klien serverless bersamaan)
const connectionString =
  rawConnectionString && process.env.VERCEL
    ? rawConnectionString.replace(/(\.pooler\.supabase\.com):5432(\/|\?|$)/i, '$1:6543$2')
    : rawConnectionString;

// Konfigurasi koneksi Knex ke PostgreSQL (Supabase)
const knexConfig: Knex.Config = {
  client: 'pg',
  connection: connectionString
    ? {
        connectionString,
        ssl:
          process.env.DB_SSL === 'false' || connectionString.includes('sslmode=disable')
            ? false
            : process.env.NODE_ENV === 'production' ||
              connectionString.includes('supabase') ||
              connectionString.includes('pooler') ||
              connectionString.includes('neon.tech') ||
              connectionString.includes('render.com') ||
              connectionString.includes('sslmode=require') ||
              (!connectionString.includes('localhost') && !connectionString.includes('127.0.0.1'))
            ? { rejectUnauthorized: false }
            : false,
      }
    : {
        host: process.env.DB_HOST || '127.0.0.1',
        port: Number(process.env.DB_PORT) || 5432,
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        database: process.env.DB_NAME || 'ecoplay',
      },
  pool: {
    min: 0,
    max: process.env.VERCEL ? 2 : 10,
    idleTimeoutMillis: process.env.VERCEL ? 5000 : 30000,
    acquireTimeoutMillis: 15000,
  },
};

export const db = knex(knexConfig);

export async function testDatabaseConnection(): Promise<boolean> {
  try {
    await db.raw('SELECT 1');
    console.log('✅ Koneksi database berhasil terhubung.');
    return true;
  } catch (error: any) {
    console.warn('⚠️  Peringatan database: Belum dapat terhubung ke database. Detail error:', error?.message || error);
    console.warn('👉 Pastikan DATABASE_URL di file .env sudah sesuai dengan kredensial Supabase Anda.');
    return false;
  }
}
