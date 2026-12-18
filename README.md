<img width="1888" height="984" alt="admin dashboard 3" src="https://github.com/user-attachments/assets/ecbaf4d7-b84e-4ecc-a672-ce8210ef43b1" /><img width="1899" height="909" alt="my reports" src="https://github.com/user-attachments/assets/283acc16-1ee6-4009-925a-d0d49fec0146" /># Smart Waste Management System

A full-stack MERN web application that allows citizens to report uncollected waste in their area and track cleanup progress, while enabling administrators to monitor, filter, and update report statuses in real time.

Live Application

Live URL: https://smart-waste-management-1-b3zd.onrender.com/login

Features

## Citizen (User)

* Register and log in securely with JWT authentication and bcrypt password hashing.

* Submit new waste reports with Area, Landmark, Description (min. 10 characters), and Waste Type.

* View personal submitted reports in My Reports with live status tracking (Reported, In Progress, Collected).

* Edit or delete own reports only while the status is Reported.

## Administrator (Admin)

* Secure role-based access to the Admin Dashboard.

* View all waste reports submitted across all users.

* View status summary counts (Reported, In Progress, Collected).

* Filter reports by status.

* Update report statuses (Reported → In Progress → Collected) and delete reports.

# Technologies Used

* Frontend: React (Vite), React Router, CSS

* Backend: Node.js, Express.js

* Database: MongoDB Atlas, Mongoose

* Authentication & Security: JWT (JSON Web Tokens), bcrypt

* Deployment: Render (Backend & Frontend), MongoDB Atlas (Cloud Database)
 
# Project Structure

smart-waste-management/
├── client/          # React (Vite) frontend
├── server/          # Node.js + Express backend
├── .gitignore       # Excludes node_modules and .env
└── README.md        # Project documentation


## Setup & Installation Steps

git clone https://github.com/Ramyabreaksit/smart-waste-management.git
cd smart-waste-management

## 1. Start Backend (Terminal 1)
cd server
npm install
## Create server/.env with PORT, MONGO_URI, and JWT_SECRET
npm start

## 2. Start Frontend (Terminal 2)
cd client
npm install
## Create client/.env with VITE_API_URL=http://localhost:5000/api
npm run dev


# Environment Variables (Names Only — Do Not Commit .env)

## Backend (server/.env)

* PORT (e.g., 5000)

* MONGO_URI (MongoDB Atlas connection string)

* JWT_SECRET (Secret key for signing JWT tokens)

## Frontend (client/.env)

* VITE_API_URL (e.g., http://localhost:5000/api for local testing or your Render backend URL + /api for production)

## API Endpoints

* Base URL (Local): http://localhost:5000/api

* Base URL (Production): https://smart-waste-management-1-b3zd.onrender.com/api

* POST /api/auth/register — Register a new citizen account (Public)

* POST /api/auth/login — Log in User or Admin and return JWT token (Public)

* POST /api/reports — Create a new waste report with initial status "Reported" (Protected - Bearer Token)

* GET /api/reports/my — Get all reports submitted by the logged-in citizen (Protected - Bearer Token)

* PUT /api/reports/:id — Edit own report while status is "Reported" (Protected - Bearer Token)

* GET /api/reports — Get all reports and status counts; supports ?status= filter (Protected - Admin Only)

* PATCH /api/reports/:id/status — Update report status (Reported → In Progress → Collected) (Protected - Admin Only)

* DELETE /api/reports/:id — Delete a waste report (Protected - Admin Only)

## Test Credentials

Citizen (User): xxx@gmail.com/07042007

Administrator (Admin): admin@test.com/ 123456

AI Prompts Used

1. Prompt: "Design Mongoose schemas for a Smart Waste Management System with User roles and WasteReport status tracking."

Verified/Changed: Confirmed password hashing with bcrypt and linked reportedBy to the User model ObjectId.

2. Prompt: "Write Express middleware to enforce JWT authentication and restrict admin routes by role."

Verified/Changed: Tested protected endpoints in Postman without a token (401 Unauthorized) and with a user token on admin routes (403 Forbidden).

3. Prompt: "Debug ECONNREFUSED and MongoDB Atlas connection failed errors when testing the Express backend locally."

Verified/Changed: Configured real MONGO_URI in local server/.env, added IP access in Atlas, and kept .env ignored by .gitignore.

Screenshots
<img width="1919" height="949" alt="login of smart waste" src="https://github.com/user-attachments/assets/cd5fbfe4-a889-4b44-af0e-9351bcca6de3" />
<img width="1900" height="901" alt="report garbage 1" src="https://github.com/user-attachments/assets/6aad8a30-a0af-46f2-8d21-c27e63b8aba5" />
<img width="1899" height="909" alt="my reports" src="https://github.com/user-attachments/assets/744232b2-2edd-4bb7-993f-b878da80a651" />
<img width="1899" height="909" alt="my reports" src="https://github.com/user-attachments/assets/3640da9c-255e-43cb-b271-8e632e1a9bcc" />
<img width="1858" height="908" alt="admin dashboard 2" src="https://github.com/user-attachments/assets/d8a1c681-f7e4-4b88-875a-7a78b57158a1" />
<img width="1888" height="984" alt="admin dashboard 3" src="https://github.com/user-attachments/assets/059c253e-2538-4ba0-aab5-d57989979d23" />





