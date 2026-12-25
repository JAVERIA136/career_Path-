// db.js : connects Mongoose to MongoDB.
const mongoose = require("mongoose");

const DB_NAME = "CareerPath";   // always use this database, whatever the URI says

async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: DB_NAME,
    serverSelectionTimeoutMS: 8000
  });
  console.log(`Database connected (database: ${mongoose.connection.name})`);
}

module.exports = connectDB;