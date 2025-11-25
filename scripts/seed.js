const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');

// Environment setup
require('dotenv').config({ path: '.env.local' });

// Note: This is a simplified seed script. 
// For production, you'd want to compile TypeScript files or use a different approach

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lms-database';

// Define schemas inline for the seed script
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  name: { type: String, required: true },
  role: { type: String, enum: ['student', 'instructor', 'admin'], default: 'student' },
  avatar: { type: String, default: '' },
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  createdCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
}, { timestamps: true });

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  instructorName: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, min: 0 },
  category: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  thumbnail: { type: String, default: '' },
  videoUrl: { type: String, default: '' },
  duration: { type: Number, default: 0 },
  lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewsCount: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: false },
  badge: { type: String, default: '' },
  tags: [{ type: String }],
}, { timestamps: true });

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  videoUrl: { type: String, required: true },
  duration: { type: Number, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  order: { type: Number, required: true },
  isPreview: { type: Boolean, default: false },
  materials: [{
    name: String,
    url: String,
    type: { type: String, enum: ['pdf', 'document', 'image', 'link'] },
  }],
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Course = mongoose.model('Course', courseSchema);
const Lesson = mongoose.model('Lesson', lessonSchema);

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Lesson.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 12);

    const users = await User.create([
      {
        email: 'admin@example.com',
        password: hashedPassword,
        name: 'Admin User',
        role: 'admin',
      },
      {
        email: 'instructor1@example.com',
        password: hashedPassword,
        name: 'Alex Morgan',
        role: 'instructor',
      },
      {
        email: 'instructor2@example.com',
        password: hashedPassword,
        name: 'Riley Chen',
        role: 'instructor',
      },
      {
        email: 'student1@example.com',
        password: hashedPassword,
        name: 'John Doe',
        role: 'student',
      },
      {
        email: 'student2@example.com',
        password: hashedPassword,
        name: 'Jane Smith',
        role: 'student',
      },
    ]);

    console.log('👥 Created sample users');

    // Create sample courses
    const courses = await Course.create([
      {
        title: 'TypeScript for Beginners',
        description: 'Learn TypeScript from the ground up. This comprehensive course covers all the fundamentals you need to start building type-safe applications with confidence.',
        instructor: users[1]._id, // Alex Morgan
        instructorName: 'Alex Morgan',
        price: 49,
        originalPrice: 79,
        category: 'Development',
        level: 'Beginner',
        duration: 480, // 8 hours
        rating: 4.8,
        reviewsCount: 124,
        isPublished: true,
        badge: 'Bestseller',
        tags: ['typescript', 'programming', 'javascript'],
      },
      {
        title: 'UI/UX Design Foundations',
        description: 'Master the principles of user interface and user experience design. Learn design thinking, prototyping, and create stunning user interfaces.',
        instructor: users[2]._id, // Riley Chen
        instructorName: 'Riley Chen',
        price: 59,
        originalPrice: 89,
        category: 'Design',
        level: 'Beginner',
        duration: 360, // 6 hours
        rating: 4.6,
        reviewsCount: 89,
        isPublished: true,
        tags: ['design', 'ui', 'ux', 'figma'],
      },
      {
        title: 'Advanced React Patterns',
        description: 'Master advanced composition techniques, render props, and state machines in React. Take your React skills to the professional level.',
        instructor: users[1]._id, // Alex Morgan
        instructorName: 'Alex Morgan',
        price: 79,
        originalPrice: 99,
        category: 'Development',
        level: 'Advanced',
        duration: 720, // 12 hours
        rating: 4.9,
        reviewsCount: 67,
        isPublished: true,
        badge: 'New',
        tags: ['react', 'javascript', 'frontend', 'patterns'],
      },
      {
        title: 'Marketing Analytics',
        description: 'Learn to measure, analyze, and optimize your marketing campaigns using data-driven approaches and modern analytics tools.',
        instructor: users[2]._id, // Riley Chen
        instructorName: 'Riley Chen',
        price: 69,
        category: 'Marketing',
        level: 'Intermediate',
        duration: 540, // 9 hours
        rating: 4.7,
        reviewsCount: 152,
        isPublished: true,
        tags: ['marketing', 'analytics', 'data', 'growth'],
      },
      {
        title: 'Business Strategy 101',
        description: 'Understand the fundamentals of business strategy, competitive analysis, and strategic planning for modern businesses.',
        instructor: users[1]._id, // Alex Morgan
        instructorName: 'Alex Morgan',
        price: 39,
        category: 'Business',
        level: 'Beginner',
        duration: 300, // 5 hours
        rating: 4.5,
        reviewsCount: 203,
        isPublished: true,
        tags: ['business', 'strategy', 'planning', 'management'],
      },
    ]);

    console.log('📚 Created sample courses');

    // Create sample lessons for the first course
    const lessons = await Lesson.create([
      {
        title: 'Introduction to TypeScript',
        description: 'Overview of TypeScript and its benefits',
        videoUrl: 'https://example.com/video1.mp4',
        duration: 900, // 15 minutes in seconds
        course: courses[0]._id,
        order: 1,
        isPreview: true,
      },
      {
        title: 'Basic Types and Variables',
        description: 'Learn about TypeScript basic types',
        videoUrl: 'https://example.com/video2.mp4',
        duration: 1200, // 20 minutes
        course: courses[0]._id,
        order: 2,
        isPreview: false,
      },
      {
        title: 'Functions and Interfaces',
        description: 'Working with functions and interfaces in TypeScript',
        videoUrl: 'https://example.com/video3.mp4',
        duration: 1800, // 30 minutes
        course: courses[0]._id,
        order: 3,
        isPreview: false,
      },
    ]);

    console.log('🎬 Created sample lessons');

    // Update course with lessons
    await Course.findByIdAndUpdate(courses[0]._id, {
      $push: { lessons: { $each: lessons.map(l => l._id) } }
    });

    // Enroll some students in courses
    await User.findByIdAndUpdate(users[3]._id, {
      $push: { enrolledCourses: { $each: [courses[0]._id, courses[1]._id] } }
    });

    await User.findByIdAndUpdate(users[4]._id, {
      $push: { enrolledCourses: courses[2]._id }
    });

    // Update courses with enrolled students
    await Course.findByIdAndUpdate(courses[0]._id, {
      $push: { enrolledStudents: { $each: [users[3]._id, users[4]._id] } }
    });

    console.log('📝 Enrolled students in courses');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nSample login credentials:');
    console.log('Admin: admin@example.com / password123');
    console.log('Instructor: instructor1@example.com / password123');
    console.log('Student: student1@example.com / password123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the seed function
seedDatabase();