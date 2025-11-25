# NovaLearn LMS

A modern Learning Management System built with Next.js 15, MongoDB, and comprehensive authentication.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Multi-Role System**: Student, instructor, and admin roles with different dashboards
- **Course Management**: Create, manage, and enroll in courses
- **Authentication**: Secure JWT-based authentication with bcrypt
- **MongoDB Integration**: Robust database with Mongoose ODM
- **Real-time Search**: Advanced course filtering and search
- **Responsive Design**: Mobile-first approach

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Backend**: Node.js API routes, MongoDB, Mongoose
- **Authentication**: JWT tokens, bcryptjs hashing
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS with custom components

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- MongoDB (local installation or cloud service like MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LMS-Admin-User-Panel-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/lms-database
   # For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/lms-database
   
   # Authentication
   JWT_SECRET=your-super-secure-jwt-secret-key
   NEXTAUTH_SECRET=your-nextauth-secret-key
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   
   If using local MongoDB:
   ```bash
   mongod
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

### User Model
- email, password, name, role (student/instructor/admin)
- enrolledCourses, createdCourses arrays
- Timestamps and avatar support

### Course Model
- title, description, instructor details
- pricing, category, level, rating
- lessons array, enrolled students
- Publication status and badges

### Lesson Model
- title, description, video URL
- duration, order, preview status
- Associated course and materials

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Courses
- `GET /api/courses` - Get all courses (with filtering)
- `POST /api/courses` - Create new course
- `GET /api/courses/[id]` - Get course details

## User Roles & Access

### Student
- Browse and enroll in courses
- Track learning progress
- Access enrolled course content

### Instructor
- Create and manage courses
- Upload content and materials
- View course analytics

### Admin
- Manage all users and courses
- System-wide analytics
- User role management

## Development Notes

- TypeScript is configured with strict mode
- ESLint and build errors are ignored in development for faster iteration
- Turbopack is enabled for faster development builds
- MongoDB connection is cached for optimal performance

## Environment Variables

Required environment variables:

```env
MONGODB_URI=mongodb://localhost:27017/lms-database
JWT_SECRET=your-jwt-secret-here
NEXTAUTH_SECRET=your-nextauth-secret-here
NEXTAUTH_URL=http://localhost:3000
```
