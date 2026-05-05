# LUXE Brand Backend API

Corporate backend system for LUXE luxury brand e-commerce platform.

## Features

- ✅ User Authentication (Signup/Login with JWT)
- ✅ Product Management
- ✅ Order Processing
- ✅ Contact Form Handling
- ✅ SQLite Database
- ✅ RESTful API with FastAPI
- ✅ CORS Enabled
- ✅ Password Hashing with bcrypt
- ✅ Environment-based Configuration

## Tech Stack

- **Framework**: FastAPI
- **Database**: SQLite with SQLAlchemy ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt via passlib
- **Validation**: Pydantic

## Quick Start

### Development Mode

1. **Run the startup script:**
   ```bash
   start_server.bat
   ```

   This will:
   - Create a virtual environment (if needed)
   - Install all dependencies
   - Initialize the database
   - Start the development server with auto-reload

2. **Access the API:**
   - API Base: `http://127.0.0.1:8000`
   - Interactive Docs: `http://127.0.0.1:8000/docs`
   - Alternative Docs: `http://127.0.0.1:8000/redoc`

### Production Mode

```bash
start_production.bat
```

This runs the server with multiple workers for better performance.

## Manual Setup

If you prefer manual setup:

```bash
# Create virtual environment
python -m venv .venv

# Activate virtual environment
.venv\Scripts\activate  # Windows
source .venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Run the server
python -m uvicorn main:app --reload
```

## API Endpoints

### Authentication

#### Signup
- **POST** `/api/auth/signup`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "full_name": "John Doe",
    "password": "securepassword"
  }
  ```
- **Response:**
  ```json
  {
    "user": {
      "email": "user@example.com",
      "full_name": "John Doe",
      "id": 1
    },
    "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "token_type": "bearer"
  }
  ```

#### Login
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```
- **Response:**
  ```json
  {
    "user": {
      "email": "user@example.com",
      "full_name": "John Doe",
      "id": 1
    },
    "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "token_type": "bearer"
  }
  ```

### Products

#### Get All Products
- **GET** `/api/products`
- **Query Params:** `category` (optional)
- **Response:** Array of products

#### Get Single Product
- **GET** `/api/products/{product_id}`
- **Response:** Product details

### Orders

#### Create Order (Requires Authentication)
- **POST** `/api/orders`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "items": [
      {"product_id": "prod1", "quantity": 2}
    ],
    "total_amount": 299.99
  }
  ```

### Contact

#### Submit Contact Form
- **POST** `/api/contact`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry",
    "message": "Hello..."
  }
  ```

## Configuration

Configuration is managed through environment variables in `.env` file:

```env
# Security
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Database
DATABASE_URL=sqlite:///./luxe_brand.db

# CORS - Update with your frontend domain
ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:5500

# Server
HOST=0.0.0.0
PORT=8000
DEBUG=True
```

### Production Configuration

For production deployment:

1. **Generate a secure SECRET_KEY:**
   ```python
   import secrets
   print(secrets.token_urlsafe(32))
   ```

2. **Update ALLOWED_ORIGINS** with your actual frontend domain:
   ```env
   ALLOWED_ORIGINS=https://yourdomain.com
   ```

3. **Set DEBUG to False:**
   ```env
   DEBUG=False
   ```

4. **Consider using PostgreSQL instead of SQLite:**
   ```env
   DATABASE_URL=postgresql://user:password@localhost/luxe_db
   ```

## Database Schema

### Users
- `id`: Integer (Primary Key)
- `email`: String (Unique)
- `full_name`: String
- `hashed_password`: String
- `is_active`: Boolean
- `created_at`: DateTime

### Products
- `id`: String (Primary Key)
- `name`: String
- `category`: String
- `price`: Float
- `badge`: String (Optional)
- `rating`: Float
- `review_count`: Integer
- `images`: JSON
- `short_desc`: String
- `full_desc`: String
- `features`: JSON
- `specifications`: JSON
- `sizes`: JSON
- `colors`: JSON
- `related_products`: JSON

### Orders
- `id`: Integer (Primary Key)
- `user_id`: Integer (Foreign Key)
- `total_amount`: Float
- `status`: String
- `items`: JSON
- `created_at`: DateTime

### Contact Messages
- `id`: Integer (Primary Key)
- `name`: String
- `email`: String
- `subject`: String
- `message`: String
- `created_at`: DateTime

## Testing

Run the authentication tests:

```bash
# Make sure server is running first
python test_auth.py
```

Check database status:

```bash
python test_db.py
```

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ CORS protection
- ✅ SQL injection protection (via SQLAlchemy ORM)
- ✅ Input validation (via Pydantic)
- ✅ Environment-based secrets

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 8000
netstat -ano | findstr :8000

# Kill the process
taskkill /PID <process_id> /F
```

### Database Issues
```bash
# Delete and recreate database
del luxe_brand.db
python test_db.py
```

### Import Errors
```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

## Development

### Adding New Endpoints

1. Define schema in `schemas.py`
2. Create model in `models.py`
3. Add endpoint in `main.py`

### Database Migrations

For schema changes:

1. Update models in `models.py`
2. Delete `luxe_brand.db`
3. Restart server (tables will be recreated)

For production, use Alembic for proper migrations.

## License

Proprietary - LUXE Brand © 2026

## Support

For issues or questions, contact the development team.
