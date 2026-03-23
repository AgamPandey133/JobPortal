import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import { Company } from "../models/company.model.js";
import { Job } from "../models/job.model.js";
import { Application } from "../models/application.model.js";

dotenv.config();

const ensureUser = async (payload) => {
  const existing = await User.findOne({ email: payload.email });
  if (existing) return existing;

  const hashedPassword = await bcrypt.hash(payload.password, 10);
  return User.create({
    ...payload,
    password: hashedPassword,
  });
};

const ensureCompany = async (payload) => {
  const existing = await Company.findOne({ name: payload.name });
  if (existing) return existing;
  return Company.create(payload);
};

const ensureJob = async (payload) => {
  const existing = await Job.findOne({
    title: payload.title,
    company: payload.company,
  });
  if (existing) return existing;
  return Job.create(payload);
};

const ensureApplication = async (jobId, applicantId) => {
  const existing = await Application.findOne({
    job: jobId,
    applicant: applicantId,
  });
  if (existing) return existing;

  const application = await Application.create({
    job: jobId,
    applicant: applicantId,
    status: "pending",
  });

  await Job.updateOne(
    { _id: jobId },
    { $addToSet: { applications: application._id } },
  );

  return application;
};

const seed = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in backend/.env");
  }

  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  });

  const recruiter = await ensureUser({
    fullname: "Hiring Admin",
    email: "recruiter.demo@jobportal.dev",
    phoneNumber: 9876543210,
    password: "Demo@123",
    role: "recruiter",
    profile: {
      bio: "Demo recruiter account for seeded jobs",
      skills: ["Hiring", "Screening"],
      profilePhoto: "",
    },
  });

  const student = await ensureUser({
    fullname: "Student Demo",
    email: "student.demo@jobportal.dev",
    phoneNumber: 9123456789,
    password: "Demo@123",
    role: "student",
    profile: {
      bio: "Demo student account for applying to jobs",
      skills: ["React", "Node.js", "MongoDB"],
      profilePhoto: "",
    },
  });

  const companies = await Promise.all([
    ensureCompany({
      name: "CodeCrate Labs",
      description: "Product engineering team building SaaS tools.",
      website: "https://codecrate.example.com",
      location: "Bengaluru",
      userId: recruiter._id,
    }),
    ensureCompany({
      name: "PixelForge Studio",
      description: "Design-led startup focused on modern web products.",
      website: "https://pixelforge.example.com",
      location: "Pune",
      userId: recruiter._id,
    }),
    ensureCompany({
      name: "CloudNest Systems",
      description: "Cloud infrastructure and backend platform company.",
      website: "https://cloudnest.example.com",
      location: "Hyderabad",
      userId: recruiter._id,
    }),
  ]);

  const seededJobs = await Promise.all([
    ensureJob({
      title: "Frontend Developer (React)",
      description: "Build responsive user interfaces and reusable components.",
      requirements: ["React", "JavaScript", "Tailwind CSS"],
      salary: 10,
      experienceLevel: 1,
      location: "Bengaluru",
      jobType: "Full-time",
      position: 2,
      company: companies[0]._id,
      created_by: recruiter._id,
    }),
    ensureJob({
      title: "Backend Developer (Node.js)",
      description: "Develop REST APIs and scalable backend services.",
      requirements: ["Node.js", "Express", "MongoDB"],
      salary: 12,
      experienceLevel: 2,
      location: "Hyderabad",
      jobType: "Full-time",
      position: 2,
      company: companies[2]._id,
      created_by: recruiter._id,
    }),
    ensureJob({
      title: "MERN Stack Intern",
      description: "Work on full-stack features and debugging tasks.",
      requirements: ["React", "Node.js", "Git"],
      salary: 4,
      experienceLevel: 0,
      location: "Remote",
      jobType: "Internship",
      position: 5,
      company: companies[1]._id,
      created_by: recruiter._id,
    }),
    ensureJob({
      title: "UI Engineer",
      description: "Implement polished interfaces from Figma designs.",
      requirements: ["HTML", "CSS", "React"],
      salary: 9,
      experienceLevel: 1,
      location: "Pune",
      jobType: "Full-time",
      position: 1,
      company: companies[1]._id,
      created_by: recruiter._id,
    }),
    ensureJob({
      title: "Software Engineer (SDE-1)",
      description: "Build and maintain platform features across services.",
      requirements: ["JavaScript", "Node.js", "REST APIs"],
      salary: 11,
      experienceLevel: 1,
      location: "Bengaluru",
      jobType: "Full-time",
      position: 3,
      company: companies[0]._id,
      created_by: recruiter._id,
    }),
    ensureJob({
      title: "DevOps Trainee",
      description: "Assist with CI/CD, deployments, and environment setup.",
      requirements: ["Linux", "Docker", "GitHub Actions"],
      salary: 5,
      experienceLevel: 0,
      location: "Remote",
      jobType: "Internship",
      position: 2,
      company: companies[2]._id,
      created_by: recruiter._id,
    }),
  ]);

  await ensureApplication(seededJobs[0]._id, student._id);
  await ensureApplication(seededJobs[2]._id, student._id);

  console.log("Seed complete.");
  console.log("Recruiter login: recruiter.demo@jobportal.dev / Demo@123");
  console.log("Student login: student.demo@jobportal.dev / Demo@123");
  console.log(`Jobs available: ${seededJobs.length}`);
};

seed()
  .catch((error) => {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
