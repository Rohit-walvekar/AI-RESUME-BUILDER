import mongoose from 'mongoose';
import Resume from './models/Resume.js';
import dotenv from 'dotenv';
dotenv.config();

async function checkResume() {
  await mongoose.connect(process.env.MONGODB_URI);
  const resumes = await Resume.find().limit(5);
  console.log(`Found ${resumes.length} resumes.`);
  resumes.forEach(r => {
    console.log(`ID: ${r._id}, Title: ${r.title}, Image: ${r.personal_info?.image}`);
  });
  await mongoose.disconnect();
}

checkResume();
