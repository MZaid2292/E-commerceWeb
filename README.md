# ShopHub - Full Stack E-Commerce Website

A professional, beginner-friendly full-stack e-commerce website built with modern technologies. This project features a clean UI, responsive design, and smooth user experience.

## 🎯 Project Overview

**ShopHub** is a single-vendor e-commerce platform with:
- User authentication (signup/login)
- Product catalog with search and filters
- Shopping cart management
- Favorites/Wishlist
- Responsive design (mobile + desktop)
- Professional UI with smooth animations

## 📚 Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox & Grid
- **Vanilla JavaScript** - No frameworks, pure DOM manipulation
- **Fetch API** - For backend communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing

## 📁 Project Structure

```
E-commerceWeb/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema
│   │   ├── Product.js       # Product schema
│   │   └── Cart.js          # Cart schema
│   ├── controllers/
│   │   ├── authController.js       # Auth logic
│   │   ├── productController.js    # Product logic
│   │   ├── cartController.js       # Cart logic
│   │   └── favoritesController.js  # Favorites logic
│   ├── routes/
│   │   ├── auth.js          # Auth routes
│   │   ├── products.js      # Product routes
│   │   ├── cart.js          # Cart routes
│   │   └── favorites.js     # Favorites routes
│   ├── middleware/
│   │   └── auth.js          # JWT verification
│   ├── server.js            # Express server setup
│   ├── seed.js              # Database seeding script
│   ├── package.json         # Dependencies
│   └── .env                 # Environment variables
│
├── frontend/
│   ├── css/
│   │   └── styles.css       # Main stylesheet (responsive)
│   ├── js/
│   │   ├── api.js           # API helper functions
│   │   ├── nav.js           # Navigation utilities
│   │   ├── auth.js          # Authentication logic
│   │   ├── main.js          # Home page logic
│   │   ├── product-detail.js # Product detail logic
│   │   ├── cart.js          # Cart page logic
│   │   └── favorites.js     # Favorites page logic
│   ├── images/              # Product images folder
│   ├── index.html           # Home page
│   ├── product.html         # Product detail page
│   ├── cart.html            # Shopping cart page
│   ├── favorites.html       # Favorites page
│   ├── about.html           # About page
│   ├── login.html           # Login page
│   └── signup.html          # Sign up page
│
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local or Atlas) - [Download](https://www.mongodb.com/try/download/community)
- **Code Editor** - VS Code recommended

### Backend Setup

#### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- nodemon (dev)

#### Step 2: Configure Environment Variables

Create a `.env` file in the `backend` folder with:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ecommerce

# JWT Secret (change this in production!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Port
PORT=5000

# Node Environment
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
```

#### Step 3: Start MongoDB

**If using local MongoDB:**
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
```

**Or use MongoDB Atlas** - Create a free cluster at [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

#### Step 4: Seed the Database

Add sample products to MongoDB:

```bash
node seed.js
```

You should see: "Sample products added successfully!"

#### Step 5: Start the Backend Server

```bash
# Development mode (with auto-restart)
npm run dev

# Or production mode
npm start
```

You should see: "Server is running on port 5000"

#### API Health Check

Visit: `http://localhost:5000/api/health`

### Frontend Setup

The frontend is ready to use! Just open the HTML files in your browser.

#### Option 1: Live Server (VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. Server will run on `http://127.0.0.1:5500`

#### Option 2: Python HTTP Server

```bash
cd frontend
python -m http.server 8000
```

Visit: `http://localhost:8000`

#### Option 3: Node HTTP Server

```bash
cd frontend
npx http-server
```

## 📝 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Routes

#### Sign Up
```
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

### Product Routes

#### Get All Products
```
GET /products
GET /products?category=Electronics&minPrice=10&maxPrice=100&sort=price_asc

Response:
{
  "success": true,
  "count": 10,
  "data": [ ... ]
}
```

#### Get Single Product
```
GET /products/:id

Response:
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Wireless Headphones",
    "description": "...",
    "price": 79.99,
    "image": "...",
    "category": "Electronics"
  }
}
```

#### Search Products
```
GET /products/search?q=headphones

Response:
{
  "success": true,
  "count": 5,
  "data": [ ... ]
}
```

### Cart Routes (Requires Authentication)

#### Add to Cart
```
POST /cart/add
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "productId": "...",
  "quantity": 2
}
```

#### Get Cart
```
GET /cart
Authorization: Bearer TOKEN

Response:
{
  "success": true,
  "data": {
    "items": [
      {
        "productId": { ... },
        "quantity": 2
      }
    ],
    "total": 159.98
  }
}
```

#### Update Cart Item
```
PUT /cart/update
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "productId": "...",
  "quantity": 3
}
```

#### Remove from Cart
```
DELETE /cart/remove/:productId
Authorization: Bearer TOKEN
```

### Favorites Routes (Requires Authentication)

#### Toggle Favorite
```
POST /favorites/toggle
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "productId": "..."
}
```

#### Get Favorites
```
GET /favorites
Authorization: Bearer TOKEN

Response:
{
  "success": true,
  "count": 3,
  "data": [ ... ]
}
```

#### Check if Product is Favorite
```
GET /favorites/check/:productId
Authorization: Bearer TOKEN

Response:
{
  "success": true,
  "isFavorite": true
}
```

## 🎨 Features

### Frontend Features
- ✅ **Responsive Design** - Works on mobile, tablet, desktop
- ✅ **Product Grid** - Modern card layout with shadows
- ✅ **Search Functionality** - Real-time search
- ✅ **Filters** - Category, price range, sorting
- ✅ **User Authentication** - Signup/Login with JWT
- ✅ **Shopping Cart** - Add, update, remove items
- ✅ **Favorites** - Save favorite products
- ✅ **Product Details** - Full product information
- ✅ **About Page** - Business information
- ✅ **Smooth Animations** - Hover effects, transitions

### Backend Features
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Password Hashing** - bcryptjs encryption
- ✅ **RESTful API** - Clean API design
- ✅ **Error Handling** - Comprehensive error messages
- ✅ **Data Validation** - Input validation
- ✅ **MVC Architecture** - Clean code organization
- ✅ **Async/Await** - Modern JavaScript
- ✅ **CORS** - Cross-origin support

## 🔐 Security Features

- **JWT Tokens** - Secure authentication
- **Password Hashing** - bcryptjs with salt rounds
- **Protected Routes** - Middleware authentication
- **Input Validation** - Server-side validation
- **Email Verification** - Email format checking
- **CORS** - Cross-origin protection

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🎓 Code Quality

- **Clean Code** - Easy to read and understand
- **Well Commented** - Clear code explanations
- **Modular Structure** - Separated concerns
- **Consistent Naming** - Clear variable names
- **Error Handling** - Proper try-catch blocks
- **Beginner Friendly** - No unnecessary complexity

## 🐛 Troubleshooting

### Backend Won't Start

**Error: Cannot find module 'express'**
```bash
cd backend
npm install
```

**Error: MongoDB connection failed**
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Make sure port 27017 is available

### Frontend Issues

**Error: API calls failing**
- Check if backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled on backend

**Images not loading**
- Use placeholder URLs or add actual images to `frontend/images/`
- Update image URLs in product data

### Port Already in Use

```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

## 📖 Sample Test Cases

### Testing Login
1. Click "Login" in navbar
2. Enter email: test@example.com
3. Enter password: password123
4. Click "Login"

### Testing Add to Cart
1. Login first
2. Click "Add to Cart" on any product
3. Check cart count in navbar
4. Go to Cart page to verify

### Testing Favorites
1. Login first
2. Click heart icon on any product
3. Go to Favorites page
4. Should see saved products

## 🚀 Deployment

### Deploy Backend (Heroku)

1. Create Heroku account
2. Install Heroku CLI
3. Login: `heroku login`
4. Create app: `heroku create app-name`
5. Set environment variables: `heroku config:set JWT_SECRET=xxx`
6. Deploy: `git push heroku main`

### Deploy Frontend (Vercel/Netlify)

1. Update API_BASE_URL in `js/api.js`
2. Deploy folder to Vercel/Netlify

## 📊 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  favorites: [ObjectId],
  createdAt: Date
}
```

### Product
```javascript
{
  title: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  createdAt: Date
}
```

### Cart
```javascript
{
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    quantity: Number
  }],
  updatedAt: Date
}
```

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review console for error messages
3. Check API endpoint responses
4. Verify database connection

## 📝 License

This project is open source and available for learning purposes.

## 🎉 Happy Coding!

You now have a fully functional e-commerce website. Feel free to customize and extend it!

---

**Created with ❤️ for learning and development**
