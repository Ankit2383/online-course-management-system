# 🎓 Online Course Management System

A full-stack web project built with Node.js, Express, MongoDB, and plain HTML/CSS/Bootstrap.

---

## 📁 Folder Structure

```
course-management/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   ├── enrollController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   └── Enrollment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── enrollRoutes.js
│   │   └── userRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── index.html          ← Home page (all courses)
    └── pages/
        ├── login.html
        ├── signup.html
        ├── admin.html      ← Admin dashboard
        └── enrolled.html   ← My enrolled courses
```

---

## ⚙️ Prerequisites

Make sure these are installed:
- Node.js (v16 or higher)
- MongoDB (running locally on port 27017)
- A browser (Chrome recommended)

---

## 🚀 How to Run the Project

### Step 1: Start MongoDB
Make sure MongoDB is running on your machine.
- On Windows: Start "MongoDB" from Services or run `mongod`
- On Mac/Linux: `sudo systemctl start mongod` or just `mongod`

### Step 2: Setup Backend
```bash
cd course-management/backend
npm install
npm run dev
```
The server will start at: http://localhost:5000

You should see:
```
Server running on port 5000
MongoDB connected!
```

### Step 3: Open Frontend
- Just open `frontend/index.html` in your browser
- Or use VS Code Live Server extension for better experience

---

## 🔑 API Endpoints

| Method | Endpoint        | Description              | Auth Required |
|--------|-----------------|--------------------------|---------------|
| POST   | /api/signup     | Register new user        | No            |
| POST   | /api/login      | Login user               | No            |
| GET    | /api/courses    | Get all courses          | No            |
| POST   | /api/courses    | Add new course           | Admin only    |
| PUT    | /api/courses/:id| Update course            | Admin only    |
| DELETE | /api/courses/:id| Delete course            | Admin only    |
| POST   | /api/enroll     | Enroll in a course       | User/Admin    |
| GET    | /api/my-courses | Get my enrolled courses  | User/Admin    |
| GET    | /api/users      | Get all users            | Admin only    |

---

## 🗄️ Sample MongoDB Data

### Insert sample courses (run in MongoDB shell or Compass):
```js
db.courses.insertMany([
  {
    title: "Web Development Bootcamp",
    description: "Learn HTML, CSS, JS and build real projects from scratch.",
    price: 999,
    duration: "8 weeks"
  },
  {
    title: "Python for Beginners",
    description: "Complete Python course from basics to OOP and file handling.",
    price: 799,
    duration: "6 weeks"
  },
  {
    title: "React.js Complete Guide",
    description: "Build modern UIs with React, hooks, and state management.",
    price: 1299,
    duration: "10 weeks"
  },
  {
    title: "Data Science with Python",
    description: "Learn pandas, numpy, matplotlib and build ML models.",
    price: 1499,
    duration: "12 weeks"
  }
])
```

### Insert a sample admin user (password: admin123):
The password below is bcrypt hash of "admin123":
```js
db.users.insertOne({
  name: "Admin User",
  email: "admin@learnhub.com",
  password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhy",
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

---

## 👤 How to Test

1. **As Student:**
   - Go to signup page and create an account (role: Student)
   - Login with those credentials
   - Browse courses on home page
   - Click "Enroll Now" to enroll
   - Go to "My Courses" to see enrolled courses

2. **As Admin:**
   - Signup with role: Admin OR use sample admin above
   - Login → auto redirected to Admin Dashboard
   - Add/Edit/Delete courses from sidebar
   - View all users

---

## 📦 Dependencies Used

**Backend:**
- express - web server
- mongoose - MongoDB ODM
- bcryptjs - password hashing
- jsonwebtoken - JWT tokens
- cors - cross origin requests
- dotenv - environment variables

---

## ⚠️ Common Issues

- **MongoDB not connecting** → Make sure mongod is running
- **CORS error** → Backend has cors enabled, should be fine
- **Token errors** → Clear localStorage and login again
- **Port conflict** → Change PORT in .env file

---

Made for college project / resume 🎓
