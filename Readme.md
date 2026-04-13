# 🛒 ShoppyGlobe Backend API

## 📌 Project Overview

ShoppyGlobe Backend is a RESTful API built using **Node.js, Express, and MongoDB**.
It provides backend functionality for an e-commerce application including product management, cart operations, and user authentication using JWT.

---

## 🚀 Features

* 🔐 User Authentication (Register & Login with JWT)
* 🛍️ Product Management (Fetch all products & single product)
* 🛒 Cart Management (Add, Update, Delete items)
* 🧠 MongoDB Database Integration
* ⚡ Express REST API
* 🛡️ Protected Routes using Middleware
* ❗ Error Handling & Validation

---

## 🏗️ Tech Stack

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* dotenv
* cors

---

## 📂 Project Structure

```
shoppyglobe-backend/
│── src/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── app.js
│
│── server.js
│── package.json
│── .env
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/shoppyglobe-backend.git
cd shoppyglobe-backend
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Setup Environment Variables

Create a `.env` file in root:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run the Server

```
node server.js
```

or (recommended):

```
npx nodemon server.js
```

---

## 🌐 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| POST   | /auth/register | Register new user |
| POST   | /auth/login    | Login user        |

---

### 🛍️ Product Routes

| Method | Endpoint      | Description       |
| ------ | ------------- | ----------------- |
| GET    | /products     | Get all products  |
| GET    | /products/:id | Get product by ID |

---

### 🛒 Cart Routes (Protected)

| Method | Endpoint  | Description      |
| ------ | --------- | ---------------- |
| POST   | /cart     | Add item to cart |
| PUT    | /cart/:id | Update cart item |
| DELETE | /cart/:id | Remove item      |

---

## 🔐 Authentication

* JWT Token is required for cart routes
* Pass token in headers:

```
Authorization: Bearer <your_token>
```

---

## 🧪 Testing

Test all APIs using:

* Thunder Client (VS Code)
* Postman

---

## 📸 Screenshots (Submission)

Include screenshots of:

* MongoDB Collections
* GET /products
* Register & Login
* Add to Cart
* Update Cart
* Delete Cart

---

## ❗ Error Handling

* 400 → Bad Request
* 401 → Unauthorized
* 404 → Not Found
* 500 → Server Error

---

## 🏁 Conclusion

This project demonstrates a complete backend system for an e-commerce application with authentication, database integration, and RESTful APIs.

---

## 👨‍💻 Author

* Vanya Triloka

---

## 🔗 GitHub Repository

Add your repo link here:
https://github.com/Vanya-tech279/shoppyglobe_backend

---
