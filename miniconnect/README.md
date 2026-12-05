# MiniConnect

A simple social media web app built for the CodeAlpha Internship (Task 2).

**Stack:** React (Vite) · Tailwind CSS · Node.js + Express · MongoDB + Mongoose · Lucide icons

## Features
- Register, log in, log out (JWT authentication, bcrypt-hashed passwords)
- Profile with username, picture URL, bio, and the user's posts (edit your own profile)
- Create text posts, view the feed, delete your own posts
- Like / unlike posts with a live like count
- Comment on posts; comments appear below each post

## Prerequisites
- [Node.js](https://nodejs.org) 18 or newer
- MongoDB running locally ([install guide](https://www.mongodb.com/docs/manual/installation/)) **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

## Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env     # on Windows: copy .env.example .env
```
Open `server/.env` and set `JWT_SECRET` to any long random string. Change `MONGO_URI` if you use Atlas.
```bash
npm run dev              # starts the API on http://localhost:5000
```
You should see `MongoDB connected` and `Server running on port 5000`.

### 2. Frontend (new terminal)
```bash
cd client
npm install
npm run dev              # opens on http://localhost:5173
```
Open http://localhost:5173, create an account, and start posting.

The Vite dev server proxies `/api` requests to port 5000, so no extra frontend config is needed.

## Project structure
```
miniconnect/
├── server/
│   ├── config/db.js            MongoDB connection
│   ├── models/                 User, Post, Comment (Mongoose)
│   ├── controllers/            Logic for auth, posts, users
│   ├── routes/                 URL -> controller mapping
│   ├── middleware/auth.js      JWT check for protected routes
│   ├── utils/                  Small helpers
│   └── server.js               App entry point
└── client/src/
    ├── components/             Navbar, PostForm, PostCard, CommentSection, Avatar
    ├── pages/                  Login, Register, Home, Profile
    ├── context/AuthContext.jsx Logged-in user state
    └── utils/api.js            fetch wrapper for the backend
```

## API overview
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Current user |
| GET | `/api/posts` | Feed |
| POST | `/api/posts` | Create post |
| DELETE | `/api/posts/:id` | Delete own post |
| PUT | `/api/posts/:id/like` | Toggle like |
| POST | `/api/posts/:id/comments` | Add comment |
| GET | `/api/users/:id` | Profile + posts |
| PUT | `/api/users/me` | Update bio / picture |

## Troubleshooting
- **MongoDB connection failed:** make sure MongoDB is running or fix `MONGO_URI`.
- **Network errors in the browser:** make sure the backend is running on port 5000.
- **Port already in use:** change `PORT` in `server/.env` and the proxy target in `client/vite.config.js`.
