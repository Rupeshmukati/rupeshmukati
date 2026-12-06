const mongoose = require("mongoose");

const introSchema = new mongoose.Schema({
  welcomeText: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  caption: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: false }, // <-- Yeh field add karein
});

const aboutSchema = new mongoose.Schema({
  lottieURL: { type: String, required: true, trim: true },
  description1: { type: String, required: true, trim: true },
  description2: { type: String, required: true, trim: true },
  skills: { type: [String], required: true },
});

const experienceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  period: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
});

const projectsSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  image: { type: String, required: false, trim: true, default: "" },
  link: { type: String, required: false, trim: true, default: "" },
  technologies: {
    type: [String],
    required: true,
    validate: {
      validator: (technologies) =>
        technologies.some((technology) => technology.trim().length > 0),
      message: "At least one technology must be specified",
    },
  },
  category: {
    type: String,
    enum: [
      "Real Estate",
      "Education",
      "Healthcare",
      "E-commerce & Retail",
      "Hospitality & Food",
      "Technology & Digital",
      "Industrial & Manufacturing",
      "Sports & Fitness",
      "Professional Services",
      "Creative & Media",
      "Government & Community",
      "Business & Services",
    ],
    default: "Business & Services",
    trim: true,
  },
  imageBackground: {
    type: String,
    enum: ["auto", "dark", "light"],
    default: "auto",
  },
});

const coursesSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  image: { type: String, required: false, trim: true, default: "" },
  link: { type: String, required: false, trim: true, default: "" },
  category: {
    type: String,
    enum: [
      "Frontend Development",
      "Backend Development",
      "Web Foundations",
    ],
    default: "Web Foundations",
    trim: true,
  },
});

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email"],
  },
  mobile: { type: String, required: true, trim: true },
  country: { type: String, required: true, trim: true },
});

const socialurlSchema = new mongoose.Schema({
  facebook: { type: String, required: true, trim: true },
  emailid: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email"],
  },
  instagram: { type: String, trim: true, default: "" },
  linkedin: { type: String, required: true, trim: true },
  whatsapp: { type: String, required: true, trim: true },
});

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
    },
    projectDetails: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = {
  Intro: mongoose.model("intros", introSchema),
  About: mongoose.model("abouts", aboutSchema),
  Experience: mongoose.model("experiences", experienceSchema),
  Project: mongoose.model("projects", projectsSchema),
  Course: mongoose.model("courses", coursesSchema),
  Contact: mongoose.model("contacts", contactSchema),
  Socialurl: mongoose.model("socialurls", socialurlSchema),
  Enquiry: mongoose.model("enquiries", enquirySchema),
};
