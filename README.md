# Student Management System

A MERN stack web app to manage college student records. The admin can log in, add, edit, delete and search students, see charts on a dashboard, and print a student ID card.

**Live demo:** https://sms-client-473l.onrender.com

(The backend runs on Render's free plan, so the first request after some time without use can take up to a minute.)

## Features

**Dashboard**
- Summary sheet with total students, students added this month, average semester and gender split
- Charts for new admissions in the last 6 months, students by course, by semester and by city (made with Recharts)
- Click a course, a city or a semester bar to open the list of those students
- The admissions and semester charts can also be seen as a table

**Students**
- Add, edit, view and delete students
- Search by name, roll number, email or city
- Filter by course, semester and gender, and sort by clicking any column heading
- Filters are saved in the page address, so the back button and links keep them
- Table view with serial numbers, or card view
- Quick view panel to see a student without leaving the list
- Select many students and delete them together
- Download the list (with the current filters) as a CSV file

**Student profile**
- Profile page with contact details and a timeline of all 8 semesters
- Student ID card that can be printed
- The add / edit form shows a live preview of the ID card while typing

**Other**
- Home page with screenshots, and a login page with a photo
- Admin login with JWT (password is saved as a bcrypt hash)
- Settings page to change the admin name, password and theme
- Light and dark mode (or follow the computer setting)
- Quick search with **Ctrl + K** (Cmd + K on Mac) from any page
- Form validation on both frontend and backend
- Confirm box before deleting, toast messages, loading placeholders and empty states
- Works on phones: the sidebar turns into a menu
- Keyboard friendly (visible focus, labels for icon buttons, Esc closes popups)

## Design

The look is based on the student register that every college office keeps:

- The sidebar is the maroon cloth cover of the register, with a gold label for the app name and session
- Pages are white sheets with faint blue ruled lines
- The students table has serial numbers and a red margin line, like a register page
- Hovered and selected rows look marked with a yellow highlighter
- Course names look like rubber stamps, and the initials sit in a square photo box
- The profile page has an "Admitted" stamp with the date and a printable ID card
- Headings use Zilla Slab and the rest of the text uses Source Sans 3
- Charts are drawn in one blue ink colour, and the semester chart goes from light to dark ink for year 1 to year 4
- Dark mode uses the same idea with a darker cover and pages

## Screenshots

**Home page**

![Home page](screenshots/home.jpg)

**Login**

![Login](screenshots/login.jpg)

**Dashboard**

![Dashboard](screenshots/dashboard.png)

**Dashboard in dark mode**

![Dashboard in dark mode](screenshots/dashboard-dark.png)

**Students list**

![Students](screenshots/students.png)

**Card view**

![Card view](screenshots/students-cards.png)

**Quick view**

![Quick view](screenshots/quick-view.png)

**Quick search (Ctrl + K)**

![Quick search](screenshots/quick-search.png)

**Add student with ID card preview**

![Add Student](screenshots/add-student.png)

**Student profile**

![Student profile](screenshots/student-details.png)

**Settings**

![Settings](screenshots/settings.png)

**Mobile view**

<img src="screenshots/mobile-dashboard.png" alt="Dashboard on a phone" width="260"> <img src="screenshots/mobile-students.png" alt="Students on a phone" width="260">

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios, Recharts, Lucide icons
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Auth:** JSON Web Token, bcryptjs
- **Photos:** free photos from [Pexels](https://www.pexels.com) (home page and login page)
- **Deployment:** Render (frontend and backend), MongoDB Atlas (database)

## Folder Structure

```
student-management-system/
  client/                 React frontend
    src/
      api/                axios instance
      components/         Layout, Sidebar, Topbar, ProfileMenu, CommandPalette, StudentTable,
                          StudentGrid, StudentDrawer, StudentForm, IdCard, Pagination,
                          ConfirmDialog, Toast, EmptyState, TableSkeleton, Avatar, CourseChip,
                          SemesterTrack, ThemeToggle, ProtectedRoute
        charts/           ChartCard, AdmissionsChart, SemesterChart, Sparkline, RankedBars,
                          ChartTooltip
      context/            AuthContext (login state), ThemeContext (light / dark mode)
      hooks/              useTitle
      pages/              Landing, Login, Dashboard, Students, AddStudent, EditStudent,
                          StudentDetails, Settings, NotFound
      styles/             css files (theme.css has all the colours)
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
  screenshots/            images used in this README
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
npm run seed           # optional - adds 30 sample students (old students are removed)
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

All routes except login need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | Admin login, returns a token |
| GET | /api/auth/me | Details of the logged in admin |
| PUT | /api/auth/me | Change the admin name |
| PUT | /api/auth/password | Change the admin password |
| GET | /api/students | List students (query: search, course, semester, gender, sortBy, order, page, limit) |
| POST | /api/students | Add a student |
| GET | /api/students/:id | Get one student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |
| POST | /api/students/delete-many | Delete many students (body: `{ "ids": [...] }`) |
| GET | /api/students/export | Download students as a CSV file (same filters as the list) |
| GET | /api/students/courses | List of courses |
| GET | /api/students/stats | Numbers for the dashboard |

`search` looks in the name, roll number, email and city.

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
