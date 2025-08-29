# News Feed Backend

Backend API for News Feed application built with Express.js, PostgreSQL, and Prisma ORM following MVC architecture.

## 🚀 Technologies Used

- **Node.js** & **Express.js** - Server framework
- **PostgreSQL** - Database
- **Prisma ORM** - Database ORM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
backend/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── config/
│   │   └── database.js        # Database configuration
│   ├── controllers/
│   │   └── authController.js  # Authentication controller
│   ├── middleware/
│   │   ├── auth.js           # Authentication middleware
│   │   ├── validation.js     # Validation middleware
│   │   └── errorHandler.js   # Error handling middleware
│   ├── routes/
│   │   ├── authRoutes.js     # Authentication routes
│   │   └── index.js          # Main routes
│   ├── utils/
│   │   ├── jwt.js            # JWT utilities
│   │   └── bcrypt.js         # Password hashing utilities
│   └── server.js             # Main server file
├── package.json
├── .gitignore
└── env.sample                # Environment variables template
```

## 🛠️ Installation and Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp env.sample .env
   ```
   
   Edit the `.env` file with your database and JWT secret information:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/news_feed_db"
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=7d
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

3. **Initialize database:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

Server will run at `http://localhost:5000`

## 📚 API Endpoints

### Authentication

#### Register new user
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "emailOrUsername": "user@example.com",
  "password": "password123"
}
```

#### Logout
```
POST /api/auth/logout
Authorization: Bearer <token>
```

#### Get current user information
```
GET /api/auth/me
Authorization: Bearer <token>
```

#### Update profile
```
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "New First Name",
  "lastName": "New Last Name",
  "bio": "New bio"
}
```

#### Change password
```
PUT /api/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "password123",
  "newPassword": "newpassword123"
}
```

### Utility

#### Health check
```
GET /api/health
```

## 🔒 Authentication Flow

1. User registers or logs in
2. Server returns JWT token
3. Client stores token and sends it in header `Authorization: Bearer <token>`
4. Server verifies token and returns user information in `req.user`

## 🛡️ Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Request rate limiting
- **Password Hashing**: bcryptjs with salt rounds = 12
- **JWT**: Secure token-based authentication
- **Input Validation**: express-validator
- **Error Handling**: Structured error responses

## 📊 Database Schema

### User Model
- `id`: Unique identifier (cuid)
- `email`: Email address (unique)
- `username`: Username (unique)
- `password`: Hashed password
- `firstName`, `lastName`: User names
- `avatar`: Profile picture URL
- `bio`: User biography
- `isActive`: Account status
- `createdAt`, `updatedAt`: Timestamps

## 🚀 Production Deployment

1. Set `NODE_ENV=production`
2. Configure production database
3. Set strong JWT secret
4. Configure CORS for production frontend URL
5. Set up proper logging
6. Use process manager (PM2)

## 📝 Notes

- Passwords are hashed with bcryptjs (salt rounds: 12)
- JWT tokens have 7-day expiration (configurable)
- Database schema supports extended features (posts, comments, likes, follows)
- Error messages are in English
- API responses have consistent structure with `success`, `message`, `data`