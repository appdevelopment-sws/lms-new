const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Role = require("./models/role.model");
const Permission = require("./models/permission.model");
const User = require("./models/user.model");
const CourseCategory = require("./models/courseCategory.model");
const Course = require("./models/course.model");
const Settings = require("./models/setting.model");

const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/lms";

async function seed() {
  try {
    await mongoose.connect(mongoURI);
    console.log(" Connected to MongoDB for seeding...");

    // 1. Permissions & Roles
    const permissionNames = [
      "create_course",
      "view_course",
      "delete_course",
      "update_course",
    ];

    const permissions = [];
    for (const name of permissionNames) {
      let p = await Permission.findOne({ name });
      if (!p) {
        p = await Permission.create({ name });
      }
      permissions.push(p);
    }

    const allPermIds = permissions.map((p) => p._id);
    const viewCoursePerm = permissions.find((p) => p.name === "view_course");
    const createCoursePerm = permissions.find((p) => p.name === "create_course");

    let adminRole = await Role.findOne({ name: "admin" });
    if (!adminRole) {
      adminRole = await Role.create({ name: "admin", permissions: allPermIds });
    }

    let instructorRole = await Role.findOne({ name: "instructor" });
    if (!instructorRole) {
      instructorRole = await Role.create({
        name: "instructor",
        permissions: [createCoursePerm._id, viewCoursePerm._id],
      });
    }

    let userRole = await Role.findOne({ name: "user" });
    if (!userRole) {
      userRole = await Role.create({
        name: "user",
        permissions: [viewCoursePerm._id],
      });
    }

    console.log(" Roles & Permissions verified.");

    // 2. Admin & Instructor Users
    const hashedPassword = await bcrypt.hash("admin@123", 10);

    let adminUser = await User.findOne({ email: "admin@lms.com" });
    if (!adminUser) {
      adminUser = await User.create({
        name: "Super Admin",
        email: "admin@lms.com",
        password: hashedPassword,
        isVerified: true,
        role: adminRole._id,
      });
      console.log(" Admin created: admin@lms.com / admin@123");
    }

    let instructorUser = await User.findOne({ email: "instructor@lms.com" });
    if (!instructorUser) {
      instructorUser = await User.create({
        name: "Prof. Arvind Sharma",
        email: "instructor@lms.com",
        password: hashedPassword,
        isVerified: true,
        role: instructorRole._id,
      });
      console.log(" Instructor created: instructor@lms.com / admin@123");
    }

    let studentUser = await User.findOne({ email: "student@lms.com" });
    if (!studentUser) {
      studentUser = await User.create({
        name: "Rahul Sharma (Student)",
        email: "student@lms.com",
        password: hashedPassword,
        isVerified: true,
        role: userRole._id,
      });
      console.log(" Student created: student@lms.com / admin@123");
    }

    // 3. Course Categories
    const categoriesList = [
      { name: "Medical (NEET-UG)", slug: "medical-neet", icon: "🩺" },
      { name: "Engineering (JEE)", slug: "engineering-jee", icon: "⚙️" },
      { name: "Foundation (Class 9-10)", slug: "foundation", icon: "📚" },
      { name: "Junior (Class 6-8)", slug: "junior-classes", icon: "🎒" },
      { name: "Free Online Series", slug: "free-series", icon: "💻" },
    ];

    const categoryMap = {};
    for (const cat of categoriesList) {
      const savedCat = await CourseCategory.findOneAndUpdate(
        { slug: cat.slug },
        cat,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      categoryMap[cat.slug] = savedCat._id;
    }
    console.log(" Categories verified.");

    // 4. Sample Courses from Admin
    const sampleCourses = [
      {
        title: "NEET Masterclass 2026: Complete Biology & Chemistry",
        slug: "neet-masterclass-2026-biology-chemistry",
        description:
          "High-yield comprehensive NEET classroom coaching with NCERT breakdown, 3D animated video explanations, and chapter-wise DPPs.",
        thumbnail: "/uploads/sample_neet.jpg",
        category: categoryMap["medical-neet"],
        price: 9999,
        discountPrice: 4999,
        isFree: false,
        isPublished: true,
        level: "advanced",
        language: "english",
        tags: ["NEET", "Biology", "Chemistry", "Medical"],
        instructor: instructorUser._id,
        createdBy: adminUser._id,
        rating: { average: 4.9, count: 184 },
        totalDuration: 1800,
        whatYouWillLearn: [
          "Complete NCERT Line-by-Line Botany & Zoology Coverage",
          "Organic and Physical Chemistry Reaction Mechanisms",
          "OMR-Based Speed Drills and Time Management Techniques",
          "5000+ Previous 15 Years NEET Solved MCQs",
        ],
        requirements: [
          "Basic understanding of Class 10/11 Science",
          "Notebook and scientific motivation",
        ],
        sections: [
          {
            title: "Cell Biology & Genetics",
            order: 1,
            lessons: [
              {
                title: "Cell: The Fundamental Unit of Life",
                videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                duration: 45,
                isFree: true,
                order: 1,
              },
              {
                title: "Mendelian Principles of Inheritance",
                videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                duration: 55,
                isFree: false,
                order: 2,
              },
            ],
          },
          {
            title: "Human Physiology Master Modules",
            order: 2,
            lessons: [
              {
                title: "Neural Control & Coordination",
                videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                duration: 60,
                isFree: false,
                order: 1,
              },
            ],
          },
        ],
      },
      {
        title: "JEE Main & Advanced: Mechanics & Calculus Intensive",
        slug: "jee-mechanics-calculus-intensive",
        description:
          "Conquer advanced multi-concept problem solving with veteran IITian faculties. Daily doubt counter support and test analytics.",
        thumbnail: "/uploads/sample_jee.jpg",
        category: categoryMap["engineering-jee"],
        price: 8499,
        discountPrice: 3999,
        isFree: false,
        isPublished: true,
        level: "advanced",
        language: "english",
        tags: ["JEE Main", "JEE Advanced", "Physics", "Maths"],
        instructor: instructorUser._id,
        createdBy: adminUser._id,
        rating: { average: 4.8, count: 142 },
        totalDuration: 2400,
        whatYouWillLearn: [
          "Rotational Dynamics and Conservation Laws Masterclass",
          "Differential & Integral Calculus Multi-variable Techniques",
          "NTA Real Exam Interface Mock CBT Testing",
        ],
        requirements: ["Class 10 Mathematics proficiency"],
        sections: [
          {
            title: "Newton's Laws & Rotational Motion",
            order: 1,
            lessons: [
              {
                title: "Free Body Diagrams & Pseudo Forces",
                videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                duration: 50,
                isFree: true,
                order: 1,
              },
            ],
          },
        ],
      },
      {
        title: "Free Foundation Science & Mental Ability Accelerator",
        slug: "free-foundation-science-mental-ability",
        description:
          "Free foundational crash series for Class 8th, 9th & 10th students to eliminate science fear and strengthen analytical speed.",
        thumbnail: "/uploads/sample_foundation.jpg",
        category: categoryMap["free-series"],
        price: 0,
        discountPrice: 0,
        isFree: true,
        isPublished: true,
        level: "beginner",
        language: "english",
        tags: ["Free", "Foundation", "Science", "Mental Ability"],
        instructor: instructorUser._id,
        createdBy: adminUser._id,
        rating: { average: 4.9, count: 520 },
        totalDuration: 600,
        whatYouWillLearn: [
          "Practical scientific principles with everyday demonstrations",
          "Logical reasoning shortcuts for NTSE & Olympiad exams",
          "Vedic Math speed tricks for faster mental calculation",
        ],
        requirements: ["Open to all school students"],
        sections: [
          {
            title: "Physics Fundamentals: Motion & Light",
            order: 1,
            lessons: [
              {
                title: "Laws of Motion in Daily Life",
                videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                duration: 30,
                isFree: true,
                order: 1,
              },
            ],
          },
        ],
      },
    ];

    for (const cData of sampleCourses) {
      await Course.findOneAndUpdate({ slug: cData.slug }, cData, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      });
    }

    console.log(" Sample published courses seeded successfully!");
    console.log("\n Seeding completed successfully. Press Ctrl+C or process will exit.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
}

seed();
