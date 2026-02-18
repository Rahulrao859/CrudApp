# PrimeTrade — Backend Developer Intern Assignment

A production-quality full-stack application featuring a **scalable REST API** with JWT authentication, role-based access control, and a React frontend — built for the PrimeTrade Backend Developer Intern assignment.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | Node.js 20+ |
| **Framework** | Express 5 |
| **Database** | MongoDB Atlas (Mongoose 8) |
| **Auth** | JWT + bcryptjs |
| **Validation** | express-validator 7 |
| **API Docs** | Swagger UI (OpenAPI 3.0) |
| **Frontend** | React 19 + Vite + React Router |
| **HTTP Client** | Axios (with JWT interceptor) |

---

## 📁 Project Structure

```
PrimeTrade/
├── Backend/
│   ├── src/
│   │   ├── config/         # DB connection, Swagger config
│   │   ├── controllers/    # Business logic (auth, products)
│   │   ├── middleware/     # JWT auth, role guard, error handler
│   │   ├── models/         # Mongoose schemas (User, Product)
│   │   ├── routes/         # Express routers with Swagger JSDoc
│   │   └── server.js       # App entry point
│   ├── .env.example
│   └── package.json
└── Frontend/
    └── CrudApp/
        └── src/
            ├── components/ # Navbar, ProtectedRoute
            ├── context/    # AuthContext (global JWT state)
            ├── pages/      # Login, Register, Dashboard, Products
            └── services/   # Axios API client
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Backend

```bash
cd Backend
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/primetrade
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
NODE_ENV=development
```

```bash
npm start          # production
npm run dev        # development (nodemon)
```

### Frontend

```bash
cd Frontend/CrudApp
npm install
npm run dev
```

Open `http://localhost:5173`

---

## 🔐 Authentication Flow

1. **Register** → `POST /api/v1/auth/register` → returns JWT token
2. **Login** → `POST /api/v1/auth/login` → returns JWT token
3. **Protected routes** → send `Authorization: Bearer <token>` header
4. **Role check** → `admin` role required for create/update/delete products

---

## 📡 API Endpoints

### Auth

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/auth/register` | Public | Register new user |
| POST | `/api/v1/auth/login` | Public | Login & get JWT |
| GET | `/api/v1/auth/me` | 🔒 JWT | Get current user |

### Products

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/products` | Public | List all products (paginated) |
| GET | `/api/v1/products/:id` | Public | Get single product |
| POST | `/api/v1/products` | 🔒 Admin | Create product |
| PUT | `/api/v1/products/:id` | 🔒 Admin | Update product |
| DELETE | `/api/v1/products/:id` | 🔒 Admin | Delete product |

**Query params for GET /products:** `?category=crypto&page=1&limit=10`

---

## 📚 API Documentation

Swagger UI is available at:
```
http://localhost:5000/api-docs
```

All endpoints are documented with request/response schemas and authentication requirements.

---

## 🏗️ Scalability Notes

This project is designed with scalability in mind across several dimensions:

### 1. Microservices-Ready Architecture
The codebase is structured so that `auth` and `products` are completely decoupled modules — each with their own routes, controllers, and can be extracted into independent microservices with minimal refactoring. A future API Gateway (e.g., Kong or AWS API Gateway) can route between them.

### 2. Horizontal Scaling
- **Stateless JWT auth** — no server-side sessions, so any number of instances can handle any request
- **MongoDB Atlas** — managed, auto-scaling cloud database with replica sets and sharding support
- **Ready for load balancing** with Nginx or AWS ALB in front of multiple Node.js instances

### 3. Caching Layer
The products listing endpoint (`GET /api/v1/products`) is a prime candidate for **Redis caching**:
```
Client → Redis (cache hit) → Response
Client → Redis (miss) → MongoDB → Redis (store) → Response
```
Cache invalidation on `POST/PUT/DELETE` keeps data fresh.

### 4. API Versioning
All routes are prefixed with `/api/v1/` — enabling `/api/v2/` to be introduced without breaking existing clients.

### 5. Pagination
The products endpoint supports `page` and `limit` query params, preventing large data dumps and enabling efficient database queries with `.skip()` and `.limit()`.

### 6. Role-Based Access Control (RBAC)
The `authorize(...roles)` middleware factory makes it trivial to add new roles (e.g., `moderator`, `superadmin`) without changing route logic.

### 7. Future Enhancements
- **Docker + Docker Compose** for containerized deployment
- **Rate limiting** (express-rate-limit) to prevent abuse
- **Message queues** (RabbitMQ/Kafka) for async operations like email notifications
- **CI/CD** with GitHub Actions for automated testing and deployment

---

## 🧪 Testing the API

### Register as Admin
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Your Name","email":"you@example.com","password":"password123","role":"admin"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"password123"}'
```

### Create Product (Admin only)
```bash
curl -X POST http://localhost:5000/api/v1/products \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Bitcoin ETF","description":"Spot Bitcoin ETF","price":45000,"category":"crypto","stock":100}'
```

---

## 👤 Author

Built for the **PrimeTrade Backend Developer Intern** assignment.
