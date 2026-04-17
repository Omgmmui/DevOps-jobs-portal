require('dotenv').config();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

let useMongoDB = false;
let Job, User;

try {
  const mongoose = require('mongoose');
  Job = require('./models/Job');
  User = require('./models/User');
  useMongoDB = true;
} catch (e) {
  console.log('Using local database');
  const db = require('./db');
  Job = db.jobs;
  User = db.users;
}

const jobs = [
  {
    title: "Junior DevOps Engineer",
    company: "TechNova Solutions",
    location: "Hyderabad",
    salary: "4-6 LPA",
    skills: ["Linux", "Docker", "Git", "CI/CD"],
    experience: "0-2 years",
    type: "Full-time",
    description: "Assist in maintaining CI/CD pipelines and support containerized applications in development environments."
  },
  {
    title: "DevOps Engineer",
    company: "Infosys",
    location: "Bangalore",
    salary: "6-10 LPA",
    skills: ["AWS", "Docker", "Kubernetes", "Jenkins"],
    experience: "2-4 years",
    type: "Full-time",
    description: "Design and manage cloud infrastructure, automate deployments, and monitor production systems."
  },
  {
    title: "Site Reliability Engineer",
    company: "TCS",
    location: "Pune",
    salary: "8-14 LPA",
    skills: ["Kubernetes", "Prometheus", "Grafana", "Linux"],
    experience: "3-6 years",
    type: "Full-time",
    description: "Ensure system reliability and uptime through monitoring, automation, and incident response."
  },
  {
    title: "Cloud DevOps Engineer",
    company: "Wipro",
    location: "Hyderabad",
    salary: "7-12 LPA",
    skills: ["AWS", "Terraform", "Docker", "CI/CD"],
    experience: "2-5 years",
    type: "Full-time",
    description: "Build and manage scalable cloud infrastructure using AWS and Infrastructure as Code tools."
  },
  {
    title: "Senior DevOps Engineer",
    company: "Accenture",
    location: "Bangalore",
    salary: "15-22 LPA",
    skills: ["Kubernetes", "Terraform", "AWS", "Helm"],
    experience: "5+ years",
    type: "Full-time",
    description: "Lead DevOps initiatives, manage Kubernetes clusters, and optimize deployment pipelines."
  },
  {
    title: "DevOps Intern",
    company: "CloudEdge Labs",
    location: "Remote",
    salary: "1-2 LPA",
    skills: ["Linux", "Git", "Docker"],
    experience: "Fresher",
    type: "Internship",
    description: "Work with senior engineers to learn CI/CD pipelines and containerization basics."
  },
  {
    title: "Platform Engineer",
    company: "Zoho",
    location: "Chennai",
    salary: "10-18 LPA",
    skills: ["Kubernetes", "Go", "Docker", "CI/CD"],
    experience: "3-6 years",
    type: "Full-time",
    description: "Develop internal platforms and tools to support scalable infrastructure and deployments."
  },
  {
    title: "AWS DevOps Engineer",
    company: "Capgemini",
    location: "Hyderabad",
    salary: "8-13 LPA",
    skills: ["AWS", "CloudFormation", "Docker", "Jenkins"],
    experience: "3-5 years",
    type: "Full-time",
    description: "Manage AWS infrastructure, automate deployments, and ensure system performance."
  },
  {
    title: "DevOps Engineer",
    company: "StartupX",
    location: "Remote",
    salary: "5-9 LPA",
    skills: ["Docker", "CI/CD", "GitHub Actions", "Linux"],
    experience: "1-3 years",
    type: "Full-time",
    description: "Automate deployment workflows and manage infrastructure for fast-growing startup applications."
  },
  {
    title: "Kubernetes Engineer",
    company: "RedHat India",
    location: "Pune",
    salary: "12-20 LPA",
    skills: ["Kubernetes", "Helm", "Docker", "Linux"],
    experience: "4-7 years",
    type: "Full-time",
    description: "Manage Kubernetes clusters and develop container orchestration solutions."
  },
  {
    title: "Junior Cloud Engineer",
    company: "Mindtree",
    location: "Bangalore",
    salary: "4-7 LPA",
    skills: ["AWS", "Linux", "Git"],
    experience: "0-2 years",
    type: "Full-time",
    description: "Support cloud deployments and assist in maintaining cloud infrastructure."
  },
  {
    title: "DevOps Engineer",
    company: "HCLTech",
    location: "Noida",
    salary: "6-11 LPA",
    skills: ["Azure", "Docker", "Jenkins", "Terraform"],
    experience: "2-5 years",
    type: "Full-time",
    description: "Work on Azure cloud infrastructure and automate CI/CD pipelines."
  },
  {
    title: "SRE Engineer",
    company: "Paytm",
    location: "Noida",
    salary: "10-18 LPA",
    skills: ["Monitoring", "Kubernetes", "AWS", "Linux"],
    experience: "3-6 years",
    type: "Full-time",
    description: "Maintain high availability systems and implement monitoring solutions."
  },
  {
    title: "Cloud Engineer",
    company: "Amazon",
    location: "Hyderabad",
    salary: "12-25 LPA",
    skills: ["AWS", "Python", "Docker", "Terraform"],
    experience: "2-5 years",
    type: "Full-time",
    description: "Design and manage scalable AWS infrastructure for enterprise applications."
  },
  {
    title: "DevOps Engineer",
    company: "Flipkart",
    location: "Bangalore",
    salary: "14-22 LPA",
    skills: ["Kubernetes", "Docker", "CI/CD", "AWS"],
    experience: "3-6 years",
    type: "Full-time",
    description: "Build and maintain deployment pipelines for large-scale e-commerce systems."
  },
  {
    title: "Infrastructure Engineer",
    company: "Oracle",
    location: "Bangalore",
    salary: "10-18 LPA",
    skills: ["Linux", "Terraform", "AWS", "Networking"],
    experience: "3-5 years",
    type: "Full-time",
    description: "Manage infrastructure and ensure high availability of enterprise systems."
  },
  {
    title: "DevOps Engineer",
    company: "Freshworks",
    location: "Chennai",
    salary: "8-14 LPA",
    skills: ["Docker", "Kubernetes", "CI/CD", "AWS"],
    experience: "2-5 years",
    type: "Full-time",
    description: "Automate deployments and manage scalable infrastructure for SaaS products."
  },
  {
    title: "Senior SRE",
    company: "Google India",
    location: "Bangalore",
    salary: "25-40 LPA",
    skills: ["Kubernetes", "GCP", "Monitoring", "Python"],
    experience: "5+ years",
    type: "Full-time",
    description: "Lead reliability engineering efforts and optimize large-scale distributed systems."
  },
  {
    title: "DevOps Engineer",
    company: "Razorpay",
    location: "Bangalore",
    salary: "12-20 LPA",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    experience: "3-5 years",
    type: "Full-time",
    description: "Work on payment infrastructure, ensuring scalability and reliability."
  },
  {
    title: "Cloud DevOps Engineer",
    company: "IBM India",
    location: "Pune",
    salary: "9-16 LPA",
    skills: ["AWS", "OpenShift", "Docker", "CI/CD"],
    experience: "3-6 years",
    type: "Full-time",
    description: "Manage hybrid cloud infrastructure and automate deployments using OpenShift."
  }
];

const seedJobs = async () => {
  try {
    let dummyUser;
    
    if (useMongoDB) {
      await require('mongoose').connect(process.env.MONGODB_URI);
      console.log('MongoDB connected');
      
      dummyUser = await User.findOne({ role: 'recruiter' });
      if (!dummyUser) {
        const hashedPassword = await bcrypt.hash('recruiter123', 10);
        dummyUser = new User({
          name: 'Demo Recruiter',
          email: 'recruiter@demo.com',
          password: hashedPassword,
          role: 'recruiter'
        });
        await dummyUser.save();
        console.log('Created demo recruiter user');
      }
      
      await Job.deleteMany({});
      console.log('Cleared existing jobs');
    } else {
      const db = require('./db');
      const data = db.readDB();
      data.jobs = [];
      data.applications = [];
      db.writeDB(data);
      
      dummyUser = { _id: 'demo-recruiter' };
    }

    const jobsWithRecruiter = jobs.map(job => ({
      ...job,
      postedBy: dummyUser._id
    }));

    if (useMongoDB) {
      await Job.insertMany(jobsWithRecruiter);
    } else {
      for (const job of jobsWithRecruiter) {
        await Job.create(job);
      }
    }

    console.log(`✅ Inserted ${jobs.length} jobs`);
    console.log('\n=== Demo Credentials ===');
    console.log('Recruiter: recruiter@demo.com / recruiter123');
    console.log('Job Seeker: Create new account at /register');

    process.exit();
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

seedJobs();