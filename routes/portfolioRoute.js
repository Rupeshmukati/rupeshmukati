require("dotenv").config();
const router = require("express").Router();
const { Resend } = require("resend");

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const {
  Intro,
  About,
  Project,
  Contact,
  Experience,
  Course,
  Socialurl,
  Enquiry,
} = require("../models/portfolioModel");

const User = require("../models/userModel");
const upload = require("../middlewares/upload"); // Aapka middleware
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

//* get all portfolio data
router.get("/get-portfolio-data", async (req, res) => {
  try {
    const intros = await Intro.find();
    const abouts = await About.find();
    const projects = await Project.find();
    const contacts = await Contact.find();
    const experiences = await Experience.find();
    const courses = await Course.find();
    const socialurls = await Socialurl.find();
    const enquiries = await Enquiry.find();

    res.status(200).send({
      intro: intros[0],
      about: abouts[0],
      project: projects,
      contact: contacts[0],
      experience: experiences,
      course: courses,
      socialurl: socialurls[0],
      enquiry: enquiries,
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* Update Introduction
router.post("/update-intro", upload.single("image"), async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      // Agar user ne nayi image upload ki hai
      updateData.image = req.file.filename;
    } else if (req.body.image === "null" || !req.body.image) {
      // Agar user ne admin se image delete kar di hai
      updateData.image = "";
    }

    const intro = await Intro.findOneAndUpdate(
      { _id: req.body._id },
      updateData,
      { new: true },
    );

    res.status(200).send({
      data: intro,
      success: true,
      message: "Introduction updated successfully",
    });
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

//* Update Contact
router.post("/update-contact", async (req, res) => {
  try {
    const contact = await Contact.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true },
    );
    res.status(200).send({
      data: contact,
      success: true,
      message: "Contact Updated Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* Update Social URLs
router.post("/update-socialurl", async (req, res) => {
  try {
    const { _id, ...updateData } = req.body;
    const socialurl = await Socialurl.findOneAndUpdate(
      { _id },
      updateData,
      { new: true, runValidators: true },
    );

    if (!socialurl) {
      return res.status(404).send({
        success: false,
        message: "Social URLs not found",
      });
    }

    res.status(200).send({
      data: socialurl,
      success: true,
      message: "Social URLs Updated Successfully",
    });
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

//* Update About
router.post("/update-about", async (req, res) => {
  try {
    const about = await About.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true },
    );
    res.status(200).send({
      data: about,
      success: true,
      message: "Abouts Updated Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* ADD Experience
router.post("/add-experience", async (req, res) => {
  try {
    const experience = new Experience(req.body);
    await experience.save();
    res.status(200).send({
      data: experience,
      success: true,
      message: "Experience Added Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* Update Experience
router.post("/update-experience", async (req, res) => {
  try {
    const experience = await Experience.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true },
    );
    res.status(200).send({
      data: experience,
      success: true,
      message: "Experience Updated Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* Delete Experience
router.post("/delete-experience", async (req, res) => {
  try {
    const experience = await Experience.findOneAndDelete({ _id: req.body._id });
    res.status(200).send({
      data: experience,
      success: true,
      message: "Experience Deleted Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* ADD Project
router.post("/add-project", upload.single("image"), async (req, res) => {
  try {
    const {
      title,
      description,
      link,
      technologies,
      category,
      imageUrl,
      imageBackground,
    } = req.body;
    const externalImage = imageUrl ? new URL(imageUrl) : null;
    if (externalImage && !["http:", "https:"].includes(externalImage.protocol)) {
      return res.status(400).send({
        success: false,
        message: "Project image URL must use HTTP or HTTPS",
      });
    }

    const project = new Project({
      title,
      description,
      link,
      technologies: technologies ? JSON.parse(technologies) : [],
      image: req.file ? req.file.filename : externalImage?.href || "",
      category: category || "Business & Services",
      imageBackground: imageBackground || "auto",
    });

    await project.save();

    res.status(200).send({
      data: project,
      success: true,
      message: "Project added successfully",
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
});

//* UPDATE Project
router.post("/update-project", upload.single("image"), async (req, res) => {
  try {
    const {
      title,
      description,
      link,
      technologies,
      category,
      imageUrl,
      imageBackground,
      _id,
    } = req.body;
    const externalImage = imageUrl ? new URL(imageUrl) : null;
    if (externalImage && !["http:", "https:"].includes(externalImage.protocol)) {
      return res.status(400).send({
        success: false,
        message: "Project image URL must use HTTP or HTTPS",
      });
    }

    const updateData = {
      title,
      description,
      link,
      technologies: technologies ? JSON.parse(technologies) : [],
      category: category || "Business & Services",
      imageBackground: imageBackground || "auto",
    };

    if (req.file) {
      updateData.image = req.file.filename;
    } else if (externalImage) {
      updateData.image = externalImage.href;
    }

    const project = await Project.findOneAndUpdate({ _id }, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).send({
      data: project,
      success: true,
      message: "Project updated successfully",
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
});

//* Delete Project
router.post("/delete-project", async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({ _id: req.body._id });
    res.status(200).send({
      data: project,
      success: true,
      message: "Project Deleted Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* ADD Course
router.post("/add-course", upload.single("image"), async (req, res) => {
  try {
    const { title, description, link, category } = req.body;

    const course = new Course({
      title,
      description,
      link,
      image: req.file ? req.file.filename : "",
      category,
    });

    await course.save();
    res.status(200).send({
      data: course,
      success: true,
      message: "Course Added Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* Update Course
router.post("/update-course", upload.single("image"), async (req, res) => {
  try {
    const { title, description, link, category, _id } = req.body;

    const updateData = {
      title,
      description,
      link,
      category: category || "Web Foundations",
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const course = await Course.findOneAndUpdate({ _id }, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).send({
      data: course,
      success: true,
      message: "Course Updated Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* Delete Course
router.post("/delete-course", async (req, res) => {
  try {
    const course = await Course.findOneAndDelete({ _id: req.body._id });
    res.status(200).send({
      data: course,
      success: true,
      message: "Course Deleted Successfully",
    });
  } catch (error) {
    res.status(500).send(error);
  }
});

//* admin login
router.post("/admin-login", async (req, res) => {
  try {
    const user = await User.findOne({
      username: req.body.username,
      password: req.body.password,
    });
    if (user) {
      user.password = "";
      res.status(200).send({
        data: user,
        success: true,
        message: "Login Successfully",
      });
    } else {
      res.status(200).send({
        data: user,
        success: false,
        message: "Invalid username or password",
      });
    }
  } catch (error) {
    res.status(500).send(error);
  }
});

//* Add Enquiry
router.post("/add-enquiry", async (req, res) => {
  try {
    const { name, email, phone, projectDetails } = req.body;

    // 1. Database mein data save karein
    const newEnquiry = new Enquiry({
      name,
      email,
      phone,
      projectDetails,
    });
    await newEnquiry.save();

    let emailSent = true;
    if (!resend) {
      emailSent = false;
      console.error("Enquiry email notification skipped: RESEND_API_KEY is missing");
    } else {
      try {
        const { data, error } = await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [process.env.EMAIL_TO || "rupeshmukati0101@gmail.com"],
          replyTo: email,
          subject: `New Portfolio Inquiry from ${String(name).replace(/[\r\n]/g, " ")}`,
          html: `
            <h3>New Inquiry Received</h3>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone || "N/A")}</p>
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(projectDetails).replace(/\r?\n/g, "<br>")}</p>
          `,
        });

        if (error) {
          emailSent = false;
          console.error("Resend email notification failed:", error.message);
        } else {
          console.log("Enquiry email notification sent:", data?.id);
        }
      } catch (emailError) {
        emailSent = false;
        console.error("Resend email notification failed:", emailError.message);
      }
    }

    return res.status(200).send({
      success: true,
      emailSent,
      message: emailSent
        ? "Your enquiry was submitted successfully."
        : "Your enquiry was saved, but the email notification could not be sent. Please contact me directly if you need a quick reply.",
    });
  } catch (error) {
    console.error("Enquiry submission failed:", error);
    return res.status(500).send({
      success: false,
      message: "We couldn't submit your enquiry. Please try again.",
    });
  }
});

//* delete Enquiry
router.post("/delete-enquiry", async (req, res) => {
  try {
    await Enquiry.findOneAndDelete({ _id: req.body._id });
    res.status(200).send({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

module.exports = router;
