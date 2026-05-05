# 🚀 QUICK START - Node.js Backend

## ✅ Your backend has been converted to Node.js!

---

## 📦 FIRST TIME SETUP

### 1. Install Node.js
Download and install from: https://nodejs.org/
(Recommended: LTS version v18 or v20)

### 2. Install Dependencies
```bash
cd backend
npm install
```

This will install:
- Express.js (web framework)
- Sequelize (database ORM)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- And more...

---

## 🚀 HOW TO RUN

### Option 1: Easy Way (Recommended)
```bash
# From project root
scripts\START_LUXE.bat
```
This starts both backend and frontend automatically!

### Option 2: Backend Only
```bash
cd backend\scripts
quick-start.bat
```

### Option 3: Development Mode (with auto-reload)
```bash
cd backend\scripts
start-dev.bat
```

---

## ✅ VERIFY IT'S WORKING

1. **Check server is running:**
   - Open: http://127.0.0.1:8000
   - You should see: `{"message": "Welcome to LUXE Brand API"}`

2. **Test signup:**
   - Open frontend: http://127.0.0.1:5500/pages/signup.html
   - Create an account
   - Should redirect to login page

3. **Test login:**
   - Login with your account
   - Should redirect to landing page

---

## 🔧 COMMON COMMANDS

```bash
# Install dependencies
npm install

# Start server
npm start

# Start with auto-reload (development)
npm run dev

# Initialize database
npm run init-db
```

---

## 📁 PROJECT STRUCTURE

```
backend/
├── app/
│   ├── server.js      # Main server file
│   ├── config.js      # Configuration
│   ├── database.js    # Database setup
│   ├── models.js      # Data models
│   └── auth.js        # Authentication
├── scripts/
│   ├── init-db.js     # Database initialization
│   ├── quick-start.bat
│   ├── start-dev.bat
│   └── start-prod.bat
├── package.json       # Dependencies
└── node_modules/      # Installed packages
```

---

## ⚠️ TROUBLESHOOTING

### "Cannot find module"
```bash
cd backend
npm install
```

### "Port 8000 already in use"
Kill the old Python process:
```bash
taskkill /F /IM python.exe
```
Or change PORT in `.env` file

### "npm not found"
Install Node.js from: https://nodejs.org/

---

## 📚 WHAT CHANGED?

| Old (Python) | New (Node.js) |
|--------------|---------------|
| FastAPI | Express.js |
| SQLAlchemy | Sequelize |
| Pydantic | express-validator |
| python-jose | jsonwebtoken |
| passlib | bcryptjs |
| requirements.txt | package.json |
| `python main.py` | `node server.js` |

---

## ✅ ALL APIS WORK THE SAME!

No changes to frontend needed!
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/products
- POST /api/orders
- POST /api/contact

---

**Ready to go!** Run `scripts\START_LUXE.bat` to start! 🚀
