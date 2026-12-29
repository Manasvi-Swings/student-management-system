# Student Management System

A MERN stack web app to manage student records. The admin can log in, add, edit, delete and search students, and see a dashboard with the numbers.

**Live demo:** coming soon

## Features

- Home page that shows what the app does, with screenshots
- Admin login with JWT (password is saved as a bcrypt hash)
- Add, edit, view and delete students
- Search by name, roll number or email
- Filter by course and semester, sorting and pagination
- Dashboard with total students, course mix, semester wise counts and recently added students
- Every course has its own colour, and each student's semester is shown as a progress track
- Form validation on both frontend and backend
- Confirm box before deleting, toast messages after saving and loading placeholders
- Sidebar layout that turns into a menu on mobile screens
- Keyboard friendly (visible focus, labels for icon buttons)

## Screenshots

**Home page**

![Home page](screenshots/home.jpg)

**Login**

![Login](screenshots/login.jpg)

**Dashboard**

![Dashboard](screenshots/dashboard.png)

**Students list**

![Students](screenshots/students.png)

**Add student**

![Add Student](screenshots/add-student.png)

**Student details**

![Student Details](screenshots/student-details.png)

**Mobile view**

<img src="screenshots/mobile.png" alt="Mobile view" width="300">

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios, Lucide icons
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Photos:** free photos from [Pexels](https://www.pexels.com) (home page and login page)
- **Deployment:** Render (frontend and backend), MongoDB Atlas (database)

## Folder Structure

```
student-management-system/
  client/                 React frontend
    src/
      api/                axios instance
      components/         Sidebar, Layout, StudentTable, StudentForm, Pagination, ConfirmDialog,
                          Toast, EmptyState, Avatar, CourseChip, SemesterTrack, ProtectedRoute
      context/            AuthContext (login state)
      hooks/              useTitle
      pages/              Landing, Login, Dashboard, Students, AddStudent, EditStudent,
                          StudentDetails, NotFound
      assets/             photos and screenshots used on the home page
      utils/              colour for each course
  server/                 Express backend
    config/               database connection
    controllers/          student and auth logic
    data/                 sample students for seeding
    middleware/           auth and error handlers
    models/               Student and Admin models
    routes/               api routes
    utils/                default admin
    seed.js               adds sample students
    createAdmin.js        creates the admin account
  render.yaml             Render deployment config
```

## Getting Started

### Requirements

- Node.js 20 or above
- MongoDB (local) or a MongoDB Atlas cluster

### 1. Clone the repo

```
git clone https://github.com/Manasvi-Swings/student-management-system.git
cd student-management-system
```

### 2. Backend

```
cd server
npm install
```

Create a `.env` file in the `server` folder (same as `.env.example`):

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
JWT_SECRET=any_long_random_text
CLIENT_URL=http://localhost:5173

ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_password
```

Then run:

```
npm run create-admin   # creates the admin from .env
npm run seed           # optional - adds 12 sample students (old students are removed)
npm run dev            # starts the server on http://localhost:5000
```

### 3. Frontend

Open a new terminal:

```
cd client
npm install
npm run dev
```

The app runs on http://localhost:5173. The home page has a **Log in** button; use the admin email and password from the `.env` file. After login the dashboard opens at `/dashboard`.

If the backend runs on a different url, create `client/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

All `/api/students` routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | Admin login, returns a token |
| GET | /api/auth/me | Details of the logged in admin |
| GET | /api/students | List students (query: search, course, semester, sortBy, order, page, limit) |
| POST | /api/students | Add a student |
| GET | /api/students/:id | Get one student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |
| GET | /api/students/courses | List of courses |
| GET | /api/students/stats | Numbers for the dashboard |

Example body for adding a student:

```json
{
  "name": "Aman Verma",
  "rollNo": "CS101",
  "email": "aman.verma@example.com",
  "phone": "9876543210",
  "course": "B.Tech CSE",
  "semester": 3,
  "gender": "Male",
  "city": "Delhi"
}
```

## Deployment (Render + MongoDB Atlas)

1. Create a free cluster on MongoDB Atlas, add a database user and allow access from anywhere (`0.0.0.0/0`). Copy the connection string and add `/student_management` after `.mongodb.net`.
2. On Render, click **New > Blueprint** and select this repo. Render reads `render.yaml` and creates two services: `sms-server` and `sms-client`.
3. Fill the environment variables:
   - `sms-server`: `MONGO_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `CLIENT_URL` (url of `sms-client`)
   - `sms-client`: `VITE_API_URL` (url of `sms-server` + `/api`)
4. If `VITE_API_URL` is changed later, redeploy `sms-client`, because Vite adds it to the build.

The admin account is created automatically on the first start using `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

Note: the free Render server sleeps after 15 minutes without requests, so the first request after that can take up to a minute.
