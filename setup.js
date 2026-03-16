/**
 * setup.js — Run this ONCE before npm start
 * It creates your .env file interactively.
 *
 * Usage:  node setup.js
 */

import { createInterface } from 'readline';
import { existsSync, writeFileSync } from 'fs';

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(res => rl.question(q, res));

console.log('\n🚀  Jobify Setup\n');

if (existsSync('.env')) {
  console.log('✅  .env file already exists. Delete it and re-run if you want to reconfigure.\n');
  rl.close();
  process.exit(0);
}

console.log('This will create your .env file.\n');
console.log('You need:');
console.log('  1. A MongoDB connection string (from cloud.mongodb.com)');
console.log('  2. A JWT secret — any random string you make up\n');

try {
  const mongo = await ask('Paste your MongoDB connection string:\n> ');
  if (!mongo.startsWith('mongodb')) {
    console.error('\n❌  That does not look like a MongoDB URL. It should start with mongodb:// or mongodb+srv://');
    rl.close();
    process.exit(1);
  }

  const secret = await ask('\nEnter a JWT secret (press Enter to use a random one):\n> ');
  const jwtSecret = secret.trim() || Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + '!Abc9';

  const lifetime = await ask('\nHow long should login sessions last? (press Enter for 1d):\n> ');
  const jwtLifetime = lifetime.trim() || '1d';

  const env = [
    `MONGO_URL=${mongo.trim()}`,
    `JWT_SECRET=${jwtSecret}`,
    `JWT_LIFETIME=${jwtLifetime}`,
    `PORT=5000`,
    `NODE_ENV=development`,
  ].join('\n');

  writeFileSync('.env', env);

  console.log('\n✅  .env file created successfully!');
  console.log('\nNow run:  npm start\n');
} catch (e) {
  console.error('Setup failed:', e.message);
} finally {
  rl.close();
}
