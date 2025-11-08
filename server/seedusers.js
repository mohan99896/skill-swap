const mongoose = require("mongoose");
require("dotenv").config();
const User = require("./models/User"); // your Mongoose User model

const users = [
  {
    name: "Aarav Mehta",
    email: "aarav@example.com",
    password: "123456",
    skills: ["Python", "Machine Learning"],
  },
  {
    name: "Priya Sharma",
    email: "priya@example.com",
    password: "123456",
    skills: ["UI/UX Design", "Figma", "Photoshop"],
  },
  {
    name: "Rohit Verma",
    email: "rohit@example.com",
    password: "123456",
    skills: ["JavaScript", "React", "Node.js"],
  },
  {
    name: "Neha Kapoor",
    email: "neha@example.com",
    password: "123456",
    skills: ["C++", "DSA", "Competitive Coding"],
  },
  {
    name: "Vikram Singh",
    email: "vikram@example.com",
    password: "123456",
    skills: ["Cybersecurity", "Networking"],
  },
  {
    name: "Simran Kaur",
    email: "simran@example.com",
    password: "123456",
    skills: ["Content Writing", "Public Speaking"],
  },
  {
    name: "Ravi Nair",
    email: "ravi@example.com",
    password: "123456",
    skills: ["Java", "Spring Boot"],
  },
  {
    name: "Ananya Iyer",
    email: "ananya@example.com",
    password: "123456",
    skills: ["Data Analysis", "Excel", "Power BI"],
  },
  {
    name: "Karan Patel",
    email: "karan@example.com",
    password: "123456",
    skills: ["Web Development", "MongoDB"],
  },
  {
    name: "Pooja Reddy",
    email: "pooja@example.com",
    password: "123456",
    skills: ["Android Development", "Kotlin"],
  },
  {
    name: "Nikhil Raj",
    email: "nikhil@example.com",
    password: "123456",
    skills: ["Finance", "Accounting"],
  },
  {
    name: "Sneha Das",
    email: "sneha@example.com",
    password: "123456",
    skills: ["Marketing", "SEO", "Social Media"],
  },
  {
    name: "Rahul Bansal",
    email: "rahul@example.com",
    password: "123456",
    skills: ["AI", "Deep Learning"],
  },
  {
    name: "Manisha Gupta",
    email: "manisha@example.com",
    password: "123456",
    skills: ["DevOps", "AWS", "Docker"],
  },
  {
    name: "Siddharth Rao",
    email: "sid@example.com",
    password: "123456",
    skills: ["Blockchain", "Solidity"],
  },
];

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB for seeding");

    await User.deleteMany({});
    await User.insertMany(users);

    console.log("🌱 20 Dummy Users Inserted Successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
  }
};

seedUsers();
