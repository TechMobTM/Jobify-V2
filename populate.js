import { readFile } from 'fs/promises';
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './db/connect.js';
import Job from './models/Job.js';
import User from './models/User.js';

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URL);
    console.log('Connected to MongoDB...');

    // You need to provide a valid user ID here
    // Either create a user first via /api/v1/auth/register, then paste the _id below
    const TEST_USER_ID = process.env.SEED_USER_ID || '000000000000000000000001';

    const raw = await readFile(new URL('./mock-data.json', import.meta.url));
    const jobs = JSON.parse(raw);

    const jobsWithUser = jobs.map((job) => ({
      ...job,
      createdBy: TEST_USER_ID,
    }));

    await Job.deleteMany({ createdBy: TEST_USER_ID });
    await Job.create(jobsWithUser);

    console.log(`Successfully seeded ${jobsWithUser.length} jobs!`);
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

start();
