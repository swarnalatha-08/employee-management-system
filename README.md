# Employee Management System (Backend)

A RESTful Employee Management System backend built with **Node.js**, **Express.js**, and **MongoDB Atlas**. This project follows a layered architecture using Controllers, Services, and Models to keep the code clean and maintainable.

## Features

- Create a new employee
- Get all employees
- Get employee by ID
- Update employee details
- Delete an employee
- MongoDB Atlas integration
- Global error handling
- Clean project architecture
- Environment variable support using `dotenv`

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Dotenv
- Nodemon

## Project Structure

```text
employee-management-system/
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── README.md
```

## API Endpoints

| Method | Endpoint             | Description           |
| ------ | -------------------- | --------------------- |
| POST   | `/api/employees`     | Create a new employee |
| GET    | `/api/employees`     | Get all employees     |
| GET    | `/api/employees/:id` | Get employee by ID    |
| PUT    | `/api/employees/:id` | Update employee       |
| DELETE | `/api/employees/:id` | Delete employee       |

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Go to the project

```bash
cd employee-management-system/server
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

### 5. Start the development server

```bash
npm run dev
```

The server will start on:

```text
http://localhost:5000
```

## Testing

Use any API client such as:

- Thunder Client
- Postman
- Insomnia

## Concepts Practiced

- REST API development
- Express Routing
- Controllers
- Services
- Mongoose Models
- CRUD Operations
- MongoDB Atlas
- Environment Variables
- Async/Await
- Global Error Handling
- HTTP Status Codes

## Upcoming Features

- Request Validation
- JWT Authentication
- Password Hashing
- Role-Based Authorization
- Pagination
- Search
- Filtering
- File Uploads
- React Frontend
- Deployment

## Author

**Swarna Latha**

This project is part of my MERN Stack learning journey and will continue to evolve with additional backend and frontend features.
