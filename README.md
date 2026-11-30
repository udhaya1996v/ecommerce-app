#  MERN Stack E-Commerce Application

E-Commerce Application is a full-stack e-commerce web application built using the MERN stack. It allows customers to browse products, search by category, add products to their cart, place orders, and track their order status. Administrators can manage products and customer orders.

## 🚀 Features

### Customer Features
- User registration and login
- Secure authentication using JWT
- Browse all available products
- Search products by name
- Filter products by category
- View product images and details
- Add products to cart
- Increase or decrease product quantities
- Remove products from cart
- Checkout and place orders
- View order history
- Track order status
- Cancel pending orders

### Admin Features
- Admin authentication and role-based access
- View all customer orders
- View total orders and sales
- Update order status
- Manage product inventory through stock validation
- Automatically decrease product stock when orders are placed
- Restore product stock when pending orders are cancelled
- Add, update and delete products through protected backend REST API endpoints (admin only)
- Admin login authentication not provided due to security purpose. If required will be shared with reviewer 

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- express-validator

**Tools**
- Visual Studio Code
- MongoDB Atlas
- MongoDB Compass
- Postman
- Git and GitHub

## 📁 Project Structure

```text
ecommerce-app/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── api.js
│   ├── package.json
│   └── index.html
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/udhaya1996v/ecommerce-app.git
cd ecommerce-app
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
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your own MongoDB Atlas connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

Backend runs locally at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs locally at:

`http://localhost:5173`

## 🔗 API Routes

The backend provides the following API route groups:

| Route | Purpose |
|---|---|
| `/api/auth` | User registration, login and profile |
| `/api/products` | Product management |
| `/api/cart` | Shopping cart operations |
| `/api/orders` | Order management |

Protected routes require JWT authentication. Administrative operations require admin authorization.

## 🗄️ Database

MongoDB Atlas is used as the cloud database.

Main collections:
- Users
- Products
- Carts
- Orders

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes verify user tokens.
- Admin routes check user roles.
- Product stock is validated during order placement.

## 🌐 Deployment

- **Frontend:** Netlify
- **Backend:** Render
- **Database:** MongoDB Atlas

### Live Application Links

- Frontend URL: https://udhaya-ecommerce.netlify.app
- Backend URL:  https://ecommerce-backend-rtz2.onrender.com

### Source Code

- GitHub Repository: https://github.com/udhaya1996v/ecommerce-app

## 👩‍💻 Developer

**Udhaya**

MCA Graduate | Aspiring MERN Stack Developer

This project was developed as a full-stack e-commerce application to practise frontend development, backend API development, database management, authentication, and deployment.

---

**E-Commerce Application – Your Online Shopping Destination 🛒**