# 🚀 Quick Start Guide

## Backend Setup (5 minutes)

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure MongoDB
Create `.env` file with:
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB
```bash
mongod
```

### 4. Seed Database
```bash
node seed.js
```

### 5. Start Server
```bash
npm run dev
```

✅ Backend running on `http://localhost:5000`

---

## Frontend Setup (1 minute)

### Option 1: Live Server (VS Code)
1. Install "Live Server" extension
2. Right-click `frontend/index.html` → "Open with Live Server"

### Option 2: Python
```bash
cd frontend
python -m http.server 8000
```

✅ Frontend running on `http://localhost:8000`

---

## Test the App

### 1. Create Account
- Go to Signup page
- Enter name, email, password
- Click "Create Account"

### 2. Browse Products
- Products auto-load on home page
- Use search bar to find products
- Filter by category or price

### 3. Add to Cart
- Click "Add to Cart" on any product
- View cart by clicking cart icon
- Update quantities or remove items

### 4. Save Favorites
- Click heart icon on any product
- View favorites in "Favorites" page
- (Must be logged in)

---

## API Testing with cURL

### Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"123456"}'
```

### Get Products
```bash
curl http://localhost:5000/api/products
```

### Get Cart (with token)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/cart
```

---

## Project Files

### Backend Files
```
backend/
  ├── server.js              # Main server
  ├── seed.js                # Add sample data
  ├── models/                # Database schemas
  ├── controllers/           # Business logic
  ├── routes/                # API endpoints
  ├── middleware/            # Auth middleware
  ├── package.json           # Dependencies
  └── .env                   # Configuration
```

### Frontend Files
```
frontend/
  ├── index.html             # Home page
  ├── product.html           # Product detail
  ├── cart.html              # Shopping cart
  ├── favorites.html         # Saved products
  ├── about.html             # About page
  ├── login.html             # Login form
  ├── signup.html            # Sign up form
  ├── css/styles.css         # All styling
  └── js/                    # JavaScript files
     ├── api.js              # API calls
     ├── main.js             # Home logic
     ├── cart.js             # Cart logic
     ├── favorites.js        # Favorites logic
     ├── auth.js             # Login/Signup
     └── nav.js              # Navigation
```

---

## Common Issues & Solutions

### MongoDB not running?
```bash
# Start MongoDB
mongod
```

### Port 5000 already in use?
```bash
# Kill process
lsof -i :5000
kill -9 <PID>
```

### API calls not working?
1. Check backend is running (`http://localhost:5000/api/health`)
2. Check browser console for errors
3. Verify token is stored in localStorage

### Frontend not loading products?
1. Check backend is running
2. Check MongoDB has data
3. Open browser console to see errors

---

## Customization

### Change Colors
Edit `frontend/css/styles.css`:
```css
--primary-color: #2563eb;      /* Blue */
--secondary-color: #64748b;    /* Gray */
```

### Add More Products
Edit `backend/seed.js` and add products array, then run:
```bash
node seed.js
```

### Change API URL
Edit `frontend/js/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

---

## Next Steps

1. ✅ Backend working
2. ✅ Frontend working
3. 🔄 Add payment processing (Stripe)
4. 🔄 Add admin dashboard
5. 🔄 Add order history
6. 🔄 Add product reviews
7. 🔄 Deploy to production

---

## Need Help?

- Check README.md for detailed documentation
- Review browser console for error messages
- Check server logs for backend errors
- Test API endpoints with curl/Postman

Happy coding! 🎉
