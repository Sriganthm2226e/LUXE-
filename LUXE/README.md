# 🏢 LUXE - Luxury E-Commerce Platform

**Professional, Production-Ready Structure**

---

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Development](#development)
- [Deployment](#deployment)
- [License](#license)

---

## 🎯 Overview

LUXE is a premium e-commerce platform for luxury products, featuring:

- ✅ **Modern Frontend** - Responsive HTML/CSS/JavaScript
- ✅ **Robust Backend** - FastAPI with SQLAlchemy
- ✅ **Secure Authentication** - JWT tokens with bcrypt
- ✅ **Professional Structure** - Industry-standard organization
- ✅ **Complete Documentation** - Comprehensive guides
- ✅ **Production Ready** - Tested and optimized

---

## 📁 Project Structure

```
LUXE/
├── 📁 docs/                    # Documentation
│   ├── guides/                 # User & API guides
│   ├── technical/              # Technical documentation
│   ├── development/            # Development guides
│   └── reports/                # Audit & status reports
│
├── 📁 backend/                 # Backend API
│   ├── app/                    # Core application
│   ├── scripts/                # Utility scripts
│   ├── tests/                  # Test files
│   ├── config/                 # Configuration
│   └── requirements.txt        # Dependencies
│
├── 📁 frontend/                # Frontend Application
│   ├── pages/                  # HTML pages
│   └── assets/                 # CSS, JS, images
│       ├── css/                # Stylesheets
│       └── js/                 # JavaScript
│           ├── core/           # Core functionality
│           ├── pages/          # Page-specific scripts
│           └── data/           # Data files
│
├── 📁 database/                # Database files
├── 📁 scripts/                 # Project scripts
└── README.md                   # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Modern web browser

### Installation

**Option 1: Automated (Recommended)**
```bash
# From project root
scripts\START_LUXE.bat
```

**Option 2: Manual**

1. **Start Backend:**
   ```bash
   cd backend\scripts
   start_dev.bat
   ```

2. **Start Frontend (new terminal):**
   ```bash
   cd frontend
   python -m http.server 5500
   ```

3. **Access Application:**
   - Frontend: http://127.0.0.1:5500/pages/index.html
   - Backend API: http://127.0.0.1:8000
   - API Docs: http://127.0.0.1:8000/docs

---

## 📚 Documentation

### User Guides
- **[API Documentation](docs/guides/API_DOCUMENTATION.md)** - Complete API reference
- **[Getting Started](docs/development/TESTING_GUIDE.md)** - Setup and testing

### Technical Documentation
- **[Architecture](docs/technical/ARCHITECTURE.md)** - System design
- **[Password Security](docs/technical/PASSWORD_SECURITY.md)** - Security implementation

### Reports
- **[Audit Report](docs/reports/AUDIT_REPORT.md)** - Complete system audit
- **[Current Status](docs/reports/CURRENT_STATUS.md)** - Latest status
- **[Production Checklist](docs/reports/PRODUCTION_CHECKLIST.md)** - Deployment guide

---

## 💻 Development

### Backend Development

**Structure:**
```
backend/
├── app/                # Application code
│   ├── main.py         # FastAPI app
│   ├── models.py       # Database models
│   ├── schemas.py      # Pydantic schemas
│   ├── auth.py         # Authentication
│   ├── config.py       # Configuration
│   └── database.py     # Database connection
├── scripts/            # Utility scripts
├── tests/              # Test files
└── config/             # Configuration files
```

**Running Tests:**
```bash
cd backend\tests
python test_auth.py
python test_database.py
```

**Database Management:**
```bash
cd backend\scripts
python init_db.py      # Initialize database
python seed_db.py      # Seed with data
```

### Frontend Development

**Structure:**
```
frontend/
├── pages/              # HTML pages
└── assets/
    ├── css/            # Stylesheets
    │   ├── main.css    # Main styles
    │   ├── cart.css    # Cart styles
    │   └── ...
    └── js/
        ├── core/       # Core JS
        ├── pages/      # Page scripts
        └── data/       # Data files
```

**File Naming:**
- CSS: `main.css`, `cart.css`, `product-details.css`
- JS Core: `main.js`, `config.js`, `auth.js`
- JS Pages: `login.js`, `signup.js`, `cart.js`

---

## 🚢 Deployment

### Pre-Deployment Checklist

See **[Production Checklist](docs/reports/PRODUCTION_CHECKLIST.md)** for complete guide.

**Key Steps:**
1. ✅ Generate secure SECRET_KEY
2. ✅ Update ALLOWED_ORIGINS
3. ✅ Set DEBUG=False
4. ✅ Configure production database
5. ✅ Set up SSL/HTTPS
6. ✅ Run all tests
7. ✅ Review security settings

### Environment Variables

Create `backend/config/.env`:
```env
SECRET_KEY=your-secure-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=sqlite:///../../../database/luxe_brand.db
ALLOWED_ORIGINS=https://yourdomain.com
HOST=0.0.0.0
PORT=8000
DEBUG=False
```

---

## 🔒 Security Features

- ✅ **Password Hashing** - bcrypt with salt
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Input Validation** - Pydantic schemas
- ✅ **CORS Protection** - Configurable origins
- ✅ **SQL Injection Prevention** - SQLAlchemy ORM
- ✅ **Password Requirements** - 8-15 characters

---

## 🧪 Testing

### Backend Tests
```bash
cd backend\tests
python test_auth.py         # Authentication tests
python test_database.py     # Database tests
```

### Manual Testing
1. Create account at `/pages/signup.html`
2. Login at `/pages/login.html`
3. Browse products at `/pages/shop.html`
4. Add to cart and checkout

---

## 📊 Technology Stack

### Backend
- **Framework:** FastAPI
- **Database:** SQLite (SQLAlchemy ORM)
- **Authentication:** JWT (python-jose)
- **Password Hashing:** bcrypt (passlib)
- **Validation:** Pydantic

### Frontend
- **Structure:** HTML5
- **Styling:** CSS3
- **Scripting:** Vanilla JavaScript
- **No frameworks** - Pure web technologies

---

## 🤝 Contributing

This is a professional production project. For modifications:

1. Review documentation in `docs/`
2. Follow existing code structure
3. Test thoroughly before deployment
4. Update documentation as needed

---

## 📞 Support

For issues or questions:
1. Check documentation in `docs/`
2. Review `docs/development/TESTING_GUIDE.md`
3. See `docs/reports/FIXES_APPLIED.md` for known issues

---

## 📝 Version History

- **v1.0.2** - Professional reorganization (2026-02-12)
- **v1.0.1** - Import fixes and password validation
- **v1.0.0** - Initial production release

---

## 📄 License

Proprietary - LUXE Brand © 2026

---

## ✨ Features

### User Features
- 🛍️ Product browsing and search
- 🛒 Shopping cart management
- 💳 Secure checkout process
- 👤 User authentication
- 📱 Responsive design

### Admin Features
- 📊 Product management
- 📦 Order tracking
- 👥 User management
- 📈 Analytics dashboard

### Technical Features
- ⚡ Fast API responses
- 🔒 Secure authentication
- 📱 Mobile-responsive
- 🎨 Modern UI/UX
- 📚 Complete documentation

---

**Built with ❤️ for luxury e-commerce**

For detailed information, see the documentation in the `docs/` folder.
