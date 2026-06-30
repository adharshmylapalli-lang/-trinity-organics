# TRINITY ORGANICS - eCommerce Platform

Welcome to the official eCommerce platform for **TRINITY ORGANICS**, a premium natural food brand selling 100% pure, wood-pressed cold-pressed oils.

This project is built using a modern full-stack JavaScript architecture:
- **Frontend**: React.js, Vite, Tailwind CSS, Lucide Icons, and React Router.
- **Backend**: Node.js, Express, MongoDB (via Mongoose), JSON Web Tokens (JWT), and Razorpay payment SDK integration.

---

## 🏗️ Folder Structure

```
TRINITY ORGANICS/
├── backend/
│   ├── config/            # DB connection settings
│   ├── controllers/       # Route business logic (Auth, Products, Orders)
│   ├── middleware/        # Authentication & Role verification checks
│   ├── models/            # Mongoose schemas (User, Product, Order)
│   ├── routes/            # Express endpoint maps
│   ├── utils/             # Database seeding scripts
│   ├── .env               # Server configuration variables
│   ├── server.js          # Main entry point
│   └── package.json
├── frontend/
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable UI (Navbar, Footer, ProductCard, ReviewCard)
│   │   ├── context/       # State contexts (AuthContext, CartContext)
│   │   ├── pages/         # Page components (Home, Shop, Detail, Cart, Checkout, About, Contact, Admin)
│   │   ├── App.jsx        # Routing tree container
│   │   ├── index.css      # Core Tailwind styling & custom fonts
│   │   └── main.jsx       # DOM mounting root
│   ├── index.html         # SEO optimized base HTML
│   ├── tailwind.config.js # Brand tokens configurations
│   ├── vite.config.js
│   ├── .env               # Client env configs
│   └── package.json
└── README.md              # Setup and execution guide
```

---

## 🚀 Quick Start Guide

### Prerequisites
Make sure you have the following installed on your machine:
- **Node.js** (v16.x or higher)
- **npm** (v8.x or higher)
- **MongoDB** (Ensure local MongoDB is running at `mongodb://localhost:27017` or configure your remote connection URI in the `.env` files)

---

### Step 1: Backend Setup & Database Seeding

1. Open your terminal in the `backend/` directory:
   ```bash
   cd backend
   ```
2. The dependencies are already preloaded. Seed the database with default organic products and sample user credentials by running:
   ```bash
   npm run seed
   ```
   *This command will seed 3 premium oils (Groundnut, Coconut, Sesame) and create both standard customer and admin accounts.*

3. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend will start running at **`http://localhost:5000`**.

---

### Step 2: Frontend Setup & Running the Site

1. Open a new terminal in the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. The dependencies are already preloaded. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   Vite will compile assets and serve the site locally, usually at **`http://localhost:5173`** (check terminal output for the exact port).

---

## 👥 Default Test Accounts

To test the system immediately, you can log in using these seeded credentials:

### 1. Store Administrator Account
- **Email**: `admin@trinityorganics.com`
- **Password**: `adminpassword123`
- **Access**: Full permissions to access the **Admin Dashboard** route, modify products (CRUD), update order states, and adjust shipping.

### 2. Standard Customer Account
- **Email**: `rahul@gmail.com`
- **Password**: `customerpassword123`
- **Access**: Add products to cart, enter custom shipping details, place COD or Online mock orders, and track order progress in the **My Orders** screen.

---

## 💳 Testing Razorpay Payments

1. When checking out, select **Pay Online (Razorpay)**.
2. In the local development environment, if you use the default credentials in `.env`, the system runs a **safe mock checkout simulation**. It automatically verifies the payment and records a mock transaction ID without prompting for actual cards.
3. To test actual payments, replace `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in `backend/.env` and `VITE_RAZORPAY_KEY_ID` in `frontend/.env` with your active Razorpay Test Keys.

---

## 🛠️ Verification Checklist
- [x] **Home Page**: Renders tagline, sliding banners, process comparisons, and customer reviews.
- [x] **Shop Page**: Support real-time search, oil category filtering, and price bounds sorting.
- [x] **Product Detail**: Supports volume selections (500ml/1L/5L) with price scaling and benefits lists.
- [x] **Cart Page**: Enables quantity incrementing/decrementing and shipping threshold computations.
- [x] **Checkout Page**: Securely processes Cash on Delivery (COD) and Online Payments.
- [x] **Admin Panel**: Supports product stock replenishments, order status adjustments, and product removals.
