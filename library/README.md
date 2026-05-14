# Library Management System

This is a full-stack Library Management System consisting of a backend API built with Node.js, Express, and TypeScript, and a frontend built with React, Vite, and TypeScript. The system allows users to register, login, view books, borrow and return books, while administrators can manage the book inventory.

## Project Structure

### Backend
- **Technologies**: Node.js, Express, TypeScript, MongoDB (via Mongoose), JWT for authentication, bcrypt for password hashing.
- **Testing**: Jest for unit tests.
- **Structure**:
  - `src/app.ts`: Main Express app setup with CORS, routes, and error handling.
  - `src/server.ts`: Server startup and database connection.
  - `src/config/db.ts`: MongoDB connection configuration.
  - `src/controllers/`: Business logic for authentication and book management.
  - `src/middleware/`: Authentication and role-based access control middleware.
  - `src/models/`: Mongoose schemas for User and Book.
  - `src/routes/`: API route definitions.
  - `src/types/`: TypeScript type definitions.
  - `tests/`: Jest test files.

### Frontend
- **Technologies**: React, Vite, TypeScript, TailwindCSS for styling, Axios for API calls, React Router for navigation, React Query for data fetching, React Hot Toast for notifications.
- **Testing**: Vitest with Testing Library.
- **Structure**:
  - `src/App.tsx`: Main app component with routing.
  - `src/AuthContext.tsx`: Authentication context for managing user state.
  - `src/components/`: Reusable components like Navbar and ProtectedRoute.
  - `src/pages/`: Page components for different views (Login, Books, AddBook, etc.).
  - `src/config/`: API configuration and Axios setup.
  - `src/__tests__/`: Test files.

## How the Project Works

1. **Authentication**:
   - Users can register and login via the frontend.
   - JWT tokens are issued upon successful login and stored in the browser.
   - Authentication middleware on the backend verifies tokens for protected routes.

2. **Role-Based Access**:
   - Users have roles (regular user or admin).
   - Regular users can view books, borrow, and return books.
   - Admins can add, edit, delete books, and manage the inventory.

3. **Book Management**:
   - Books are stored in MongoDB with details like title, author, ISBN, etc.
   - Users can search and view available books.
   - Borrowing updates the book's status and associates it with the user.
   - Admins can perform CRUD operations on books.

4. **Frontend-Backend Communication**:
   - Frontend makes API calls to the backend using Axios.
   - Backend runs on `http://localhost:5000`, frontend on `http://localhost:5173`.
   - CORS is configured to allow requests from the frontend.

5. **Testing**:
   - Backend has Jest tests for controllers and routes.
   - Frontend has Vitest tests for components and functionality.

## API Routes

### Authentication Routes (Base: `/auth`)
- `POST /auth/login`: Login user (requires email and password, returns JWT token).
- `POST /auth/register`: Register new user (requires name, email, password, role).

### Book Routes (Base: `/books`)
- `GET /books`: Get all books (requires authentication).
- `POST /books`: Create a new book (requires authentication and admin role).
- `PUT /books/:id`: Update a book (requires authentication and admin role).
- `DELETE /books/:id`: Delete a book (requires authentication and admin role).
- `PATCH /books/:id/status`: Update book status (borrow/return) (requires authentication).

## Setup and Running the Project

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Run the backend in development mode:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000`.

5. To run tests:
   ```bash
   npm test
   ```

### Frontend Setup
1. Navigate to the library directory:
   ```bash
   cd library
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the frontend in development mode:
   ```bash
   npm run dev
   ```
   The app will start on `http://localhost:5173`.

4. To run tests:
   ```bash
   npm test
   ```

### Running Both Together
- Open two terminals:
  - Terminal 1: `cd backend && npm run dev`
  - Terminal 2: `cd library && npm run dev`
- Access the frontend at `http://localhost:5173` and interact with the system.

## Notes
- Ensure MongoDB is running before starting the backend.
- The frontend assumes the backend is running on port 5000.
- Regular users can only view and borrow/return books.
- Admin users have full CRUD access to books.
- TailwindCSS is used for responsive and clean UI design.
