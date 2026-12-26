# 🛒 DailyMart – E-Commerce Web Application

**DailyMart** is a full-stack e-commerce web application developed as part of an internship project. It provides a convenient online shopping experience with product browsing, cart management, order tracking and administration features.

## 🚀 Features

### User Features
- User registration and login
- Browse products across multiple categories
- Search and filter products
- Add products to shopping cart
- Manage cart quantities
- Checkout with Cash on Delivery (COD)
- View order history
- Track order status
- Cancel eligible pending orders

### Admin Features
- Admin authentication
- Dashboard overview
- Add, edit and delete products
- Manage customer orders
- Update order statuses
- View registered users

## 🛠️ Tech Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Icons | Lucide React |
| API Communication | Axios |
| Payment Method | Cash on Delivery |

## 📁 Project Structure

```text
DailyMart/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd DailyMart
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Add any other environment variables required by your backend configuration.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🗄️ Database

DailyMart uses MongoDB Atlas to store application data, including:

- User accounts
- Product information
- Shopping orders

Configure your MongoDB connection string in the backend `.env` file.

## 💳 Payment Method

The application currently supports **Cash on Delivery (COD)**.

## 🔐 Security

- Password hashing using bcryptjs
- JWT-based authentication
- Protected routes for authenticated users
- Role-based admin access
- Environment variables for sensitive configuration

## 🎯 Project Objective

The objective of DailyMart is to develop a practical full-stack e-commerce application that demonstrates frontend development, REST API integration, database management, authentication and order processing.

## 👩‍💻 Developer

**Padmapriya Srinivasarangan**

B.E. Computer Science and Engineering

---

*Developed as an internship project.*