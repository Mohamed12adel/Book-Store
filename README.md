# Book Store API

A RESTful API for managing an online bookstore built with Express.js and MongoDB.
The API includes authentication, authorization, email verification, Google OAuth, Two-Factor Authentication (2FA), book management, author management, and file uploads.

---

# Features

* User Authentication with JWT
* Email Verification
* Refresh Token Authentication
* Forgot / Reset Password
* Google OAuth 2.0 Login
* Two-Factor Authentication (TOTP)
* Role-Based Access Control (Admin/User)
* CRUD Operations for Books
* CRUD Operations for Authors
* User Management
* Image Uploads with Multer
* Secure Password Hashing with Bcrypt
* MongoDB Database Integration

---

# Tech Stack

| Technology     | Purpose                   |
| -------------- | ------------------------- |
| Node.js        | Runtime Environment       |
| Express.js     | Backend Framework         |
| MongoDB        | Database                  |
| Mongoose       | ODM                       |
| JSON Web Token | Authentication            |
| bcryptjs       | Password Hashing          |
| Nodemailer     | Email Service             |
| Multer         | File Uploads              |
| Passport.js    | Google OAuth              |
| OTPLib         | Two-Factor Authentication |

---

# Project Structure

```bash
src/
│
├── controllers/
├── models/
├── routes/
├── middlewares/
├── utils/
├── Images/
├── app.js
└── server.js
```

---

# Installation

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/book-store-api.git
cd book-store-api
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Create Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

EMAIL_USER=your_email
EMAIL_PASS=your_email_password

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

CLIENT_URL=http://localhost:3000
```

---

# Running the Application

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

---

# Authentication

The API uses JWT authentication.

After login, the server returns:

```json
{
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

Use the access token in protected routes:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

---

# API Endpoints

# Auth Routes

Base URL:

```http
/api/auth
```

| Method | Endpoint           | Description               |
| ------ | ------------------ | ------------------------- |
| POST   | `/register`        | Register new user         |
| POST   | `/login`           | Login user                |
| GET    | `/verify-email`    | Verify email              |
| POST   | `/refresh`         | Refresh access token      |
| POST   | `/logout`          | Logout user               |
| POST   | `/forgot-password` | Send reset password email |
| POST   | `/reset-password`  | Reset password            |
| GET    | `/google`          | Google OAuth Login        |
| GET    | `/google/callback` | Google OAuth Callback     |
| POST   | `/2fa/setup`       | Setup 2FA                 |
| POST   | `/2fa/verify`      | Verify 2FA                |

---

# Books Routes

Base URL:

```http
/api/books
```

| Method | Endpoint   | Access |
| ------ | ---------- | ------ |
| GET    | `/`        | Public |
| GET    | `/:bookId` | Public |
| POST   | `/`        | Admin  |
| PUT    | `/:bookId` | Admin  |
| DELETE | `/:bookId` | Admin  |

## Example Book Object

```json
{
  "title": "Clean Code",
  "author": "author_id",
  "description": "A handbook of agile software craftsmanship",
  "price": 35,
  "coverType": "hard"
}
```

---

# Authors Routes

Base URL:

```http
/api/authors
```

| Method | Endpoint     | Access |
| ------ | ------------ | ------ |
| GET    | `/`          | Public |
| GET    | `/:authorId` | Public |
| POST   | `/`          | Admin  |
| PUT    | `/:authorId` | Admin  |
| DELETE | `/:authorId` | Admin  |

## Example Author Object

```json
{
  "firstName": "Robert",
  "lastName": "Martin",
  "nationality": "American",
  "image": "author-image.jpg"
}
```

---

# User Routes

Base URL:

```http
/api/user
```

| Method | Endpoint   | Access        |
| ------ | ---------- | ------------- |
| GET    | `/me`      | Authenticated |
| GET    | `/`        | Admin         |
| GET    | `/:userId` | Authenticated |
| PUT    | `/:userId` | Authenticated |
| DELETE | `/:userId` | Authenticated |

---

# Admin Routes

Base URL:

```http
/api/admin
```

| Method | Endpoint | Access |
| ------ | -------- | ------ |
| GET    | `/users` | Admin  |

---

# Upload Routes

Base URL:

```http
/api/upload
```

| Method | Endpoint | Description  |
| ------ | -------- | ------------ |
| POST   | `/`      | Upload image |

---

# Two-Factor Authentication (2FA)

The API supports TOTP-based 2FA.

## Setup Flow

1. Login normally
2. Call:

```http
POST /api/auth/2fa/setup
```

3. Scan the generated QR code using:

   * Google Authenticator
   * Authy

4. Verify using:

```http
POST /api/auth/2fa/verify
```

---

# Google OAuth

Authentication using Google OAuth 2.0 is supported.

Start authentication:

```http
GET /api/auth/google
```

---

# Security Features

* Password hashing using bcrypt
* JWT authentication
* Refresh token rotation
* Email verification
* Password reset tokens
* Two-Factor Authentication
* Role-based authorization
* Protected admin routes

---

# Error Handling

Example error response:

```json
{
  "message": "Unauthorized"
}
```
