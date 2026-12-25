// seed.js : loads the starting careers into MongoDB. Run with: npm run seed
// WARNING: it deletes all existing careers first, so it can be run again safely.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db");
const Career = require("./models/Career");

const careers = [
  { slug: "python", name: "Python Developer", roadmapUrl: "https://roadmap.sh/python", project: "Student Expense Tracker",
    degreeField: "Computer Science or Software Engineering",
    cert: "PCAP: Certified Associate in Python Programming",
    skills: ["Python basics", "HTML", "CSS", "SQL", "APIs", "Flask"] },
  { slug: "fullstack", name: "Full-Stack Developer", roadmapUrl: "https://roadmap.sh/full-stack", project: "Task Manager Web App",
    degreeField: "Computer Science or Software Engineering",
    cert: "Meta Full-Stack Developer certificate or freeCodeCamp Full-Stack",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git"] },
  { slug: "data", name: "Data Analyst", roadmapUrl: "https://roadmap.sh/data-analyst", project: "Sales Dashboard",
    degreeField: "Statistics, Data Science or Computer Science",
    cert: "Google Data Analytics Professional Certificate",
    skills: ["Excel", "SQL", "Python basics", "Statistics", "Data visualization"] }
];

(async () => {
  try {
    await connectDB();
    await Career.deleteMany({});
    await Career.syncIndexes();                 // make sure the unique index on slug exists
    const created = await Career.insertMany(careers);
    console.log(`Seeded ${created.length} careers`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
