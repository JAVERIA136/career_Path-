// seed.js : loads the starting careers into MongoDB. Run with: npm run seed
// WARNING: it deletes all existing careers first, then inserts these.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db");
const Career = require("./models/Career");

const careers = [
  { slug: "python", name: "Python Developer", project: "Student Expense Tracker",
    degreeField: "Computer Science or Software Engineering",
    cert: "PCAP: Certified Associate in Python Programming",
    roadmapUrl: "https://roadmap.sh/python",
    skills: ["Python basics", "HTML", "CSS", "SQL", "APIs", "Flask"] },

  { slug: "fullstack", name: "Full-Stack Developer", project: "Task Manager Web App",
    degreeField: "Computer Science or Software Engineering",
    cert: "Meta Full-Stack Developer certificate or freeCodeCamp Full-Stack",
    roadmapUrl: "https://roadmap.sh/full-stack",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git"] },

  { slug: "data", name: "Data Analyst", project: "Sales Dashboard",
    degreeField: "Statistics, Data Science or Computer Science",
    cert: "Google Data Analytics Professional Certificate",
    roadmapUrl: "https://roadmap.sh/data-analyst",
    skills: ["Excel", "SQL", "Python basics", "Statistics", "Data visualization"] },

  { slug: "frontend", name: "Frontend Developer", project: "Personal Portfolio Website",
    degreeField: "Computer Science or Software Engineering",
    cert: "freeCodeCamp Responsive Web Design certificate",
    roadmapUrl: "https://roadmap.sh/frontend",
    skills: ["HTML", "CSS", "JavaScript", "Git", "React", "Responsive design", "Accessibility"] },

  { slug: "backend", name: "Backend Developer", project: "Library Management API",
    degreeField: "Computer Science or Software Engineering",
    cert: "freeCodeCamp Back End Development and APIs certificate",
    roadmapUrl: "https://roadmap.sh/backend",
    skills: ["Node.js", "SQL", "APIs", "Git", "Linux", "Docker"] },

  { slug: "cyber-security", name: "Cyber Security Analyst", project: "Password Strength Checker",
    degreeField: "Cyber Security or Computer Science",
    cert: "CompTIA Security+",
    roadmapUrl: "https://roadmap.sh/cyber-security",
    skills: ["Networking", "Linux", "Python basics", "Ethical hacking", "Cryptography"] },

  { slug: "machine-learning", name: "Machine Learning Engineer", project: "Spam Email Classifier",
    degreeField: "Computer Science, Data Science or Mathematics",
    cert: "Machine Learning Specialization (Coursera)",
    roadmapUrl: "https://roadmap.sh/machine-learning",
    skills: ["Python basics", "Statistics", "Machine learning", "SQL", "Git"] },

  { slug: "devops", name: "DevOps Engineer", project: "Automated Deployment Pipeline",
    degreeField: "Computer Science or Information Technology",
    cert: "AWS Certified Cloud Practitioner",
    roadmapUrl: "https://roadmap.sh/devops",
    skills: ["Linux", "Git", "Docker", "Networking", "CI/CD", "Cloud basics"] }
];

(async () => {
  try {
    await connectDB();
    await Career.deleteMany({});
    await Career.syncIndexes();
    const created = await Career.insertMany(careers);
    console.log(`Seeded ${created.length} careers`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();