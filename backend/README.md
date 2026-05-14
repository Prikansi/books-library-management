# Backend - Library Management System

This backend implements JWT authentication, role-based access control, and CRUD operations for book management using Express and MongoDB.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the backend folder and add:
   ```env
   MONGO_URI=mongodb://localhost:27017/library
   JWT_SECRET=your_secret_here
   FRONTEND_URL=http://localhost:5173
   PORT=5000
   ```
3. Run in development:
   ```bash
   npm run dev
   ```
4. Run tests:
   ```bash
   npm test
   ```

## API Endpoints

- `POST /auth/register` - register new user
- `POST /auth/login` - login and receive JWT
- `GET /books` - list books (authenticated users)
- `POST /books` - create book (admin only)
- `PUT /books/:id` - update book (admin only)
- `DELETE /books/:id` - delete book (admin only)
- `PATCH /books/:id/status` - update book status (authenticated users)
