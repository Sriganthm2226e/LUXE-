# LUXE Application - Integration Testing Guide

## Overview

This document provides comprehensive testing procedures to verify the complete integration between the LUXE frontend and backend systems.

## Prerequisites

Before testing, ensure:

1. ✅ Backend server is running on `http://127.0.0.1:8000`
2. ✅ Frontend is accessible on `http://127.0.0.1:5500` (or your local server)
3. ✅ Database is initialized with tables
4. ✅ All dependencies are installed

## Quick Start Testing

### Option 1: Use Master Startup Script

```bash
# From the LUXE root directory
START_LUXE.bat
```

This will:
- Start the backend server
- Start the frontend server
- Open the application in your browser

### Option 2: Manual Startup

**Terminal 1 - Backend:**
```bash
cd backend
start_server.bat
```

**Terminal 2 - Frontend:**
```bash
cd LUXE
python -m http.server 5500
```

## Test Scenarios

### 1. User Registration (Signup) Flow

**Steps:**
1. Navigate to `http://127.0.0.1:5500/signup.html`
2. Fill in the form:
   - Full Name: `Test User`
   - Email: `test@luxe.com`
   - Mobile: `+1 (555) 123-4567`
   - Password: `TestPassword123`
   - Confirm Password: `TestPassword123`
3. Complete the CAPTCHA
4. Click "Create Account"

**Expected Results:**
- ✅ Success message: "Account created successfully! Welcome to LUXE, Test User!"
- ✅ Automatic redirect to `shop.html`
- ✅ User data stored in database
- ✅ Session storage contains:
  - `isLoggedIn`: "true"
  - `userEmail`: "test@luxe.com"
  - `userName`: "Test User"
  - `userId`: (numeric ID)
  - `accessToken`: (JWT token)

**Backend Verification:**
```bash
cd backend
python test_db.py
```
Should show: `Users count: 1`

**API Test:**
```bash
curl -X POST http://127.0.0.1:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test2@luxe.com\",\"full_name\":\"Test User 2\",\"password\":\"password123\"}"
```

### 2. User Login Flow

**Steps:**
1. Log out if logged in (clear session storage)
2. Navigate to `http://127.0.0.1:5500/login.html`
3. Enter credentials:
   - Email: `test@luxe.com`
   - Password: `TestPassword123`
4. Click "Login"

**Expected Results:**
- ✅ Success message: "Login successful! Welcome back, Test User!"
- ✅ Automatic redirect to `shop.html`
- ✅ Session storage populated with user data
- ✅ Access token received

**API Test:**
```bash
curl -X POST http://127.0.0.1:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@luxe.com\",\"password\":\"TestPassword123\"}"
```

### 3. Error Handling Tests

#### Test 3.1: Duplicate Email Registration

**Steps:**
1. Try to register with an existing email
2. Use: `test@luxe.com`

**Expected Results:**
- ✅ Error message: "Email already registered"
- ✅ No redirect
- ✅ User remains on signup page

#### Test 3.2: Wrong Password Login

**Steps:**
1. Try to login with wrong password
2. Email: `test@luxe.com`
3. Password: `wrongpassword`

**Expected Results:**
- ✅ Error message: "Incorrect email or password"
- ✅ No redirect
- ✅ No session data stored

#### Test 3.3: Non-existent User Login

**Steps:**
1. Try to login with non-existent email
2. Email: `nonexistent@luxe.com`
3. Password: `anypassword`

**Expected Results:**
- ✅ Error message: "Incorrect email or password"
- ✅ No redirect

#### Test 3.4: Password Mismatch on Signup

**Steps:**
1. Fill signup form
2. Password: `password123`
3. Confirm Password: `password456`
4. Submit

**Expected Results:**
- ✅ Error message: "Passwords do not match!"
- ✅ No API call made
- ✅ User remains on signup page

#### Test 3.5: Invalid CAPTCHA

**Steps:**
1. Fill signup form correctly
2. Enter wrong CAPTCHA code
3. Submit

**Expected Results:**
- ✅ Error message: "CAPTCHA verification failed"
- ✅ CAPTCHA refreshes
- ✅ No API call made

### 4. Session Persistence Tests

**Steps:**
1. Login successfully
2. Navigate to different pages
3. Refresh the page
4. Check session storage

**Expected Results:**
- ✅ Session data persists across page navigation
- ✅ Session data persists after page refresh
- ✅ User remains logged in

### 5. API Endpoint Tests

#### Test 5.1: Get Products

```bash
curl http://127.0.0.1:8000/api/products
```

**Expected:** List of products in JSON format

#### Test 5.2: Get Products by Category

```bash
curl http://127.0.0.1:8000/api/products?category=hoodies
```

**Expected:** Filtered list of hoodies

#### Test 5.3: Get Single Product

```bash
curl http://127.0.0.1:8000/api/products/prod1
```

**Expected:** Single product details

#### Test 5.4: Create Order (Authenticated)

```bash
# First, get token from login
TOKEN="your_access_token_here"

curl -X POST http://127.0.0.1:8000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{\"items\":[{\"product_id\":\"prod1\",\"quantity\":2}],\"total_amount\":299.99}"
```

**Expected:** Order created successfully

#### Test 5.5: Submit Contact Form

```bash
curl -X POST http://127.0.0.1:8000/api/contact \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"subject\":\"Test\",\"message\":\"Hello\"}"
```

**Expected:** Contact message saved

### 6. CORS Tests

**Steps:**
1. Open browser console on frontend
2. Make API calls from JavaScript
3. Check for CORS errors

**Expected Results:**
- ✅ No CORS errors
- ✅ API calls succeed from frontend
- ✅ Proper headers in responses

### 7. Database Integrity Tests

**Run after several operations:**

```bash
cd backend
python test_db.py
```

**Check:**
- ✅ User count matches registrations
- ✅ No duplicate emails
- ✅ Passwords are hashed (not plain text)
- ✅ Timestamps are correct

### 8. Security Tests

#### Test 8.1: Password Hashing

**Verify:**
1. Check database directly
2. Passwords should be hashed (bcrypt format)
3. Should start with `$2b$`

```bash
python -c "import sqlite3; conn = sqlite3.connect('luxe_brand.db'); cursor = conn.cursor(); cursor.execute('SELECT email, hashed_password FROM users LIMIT 1'); print(cursor.fetchone())"
```

#### Test 8.2: JWT Token Validation

**Steps:**
1. Login and get token
2. Try to access protected endpoint without token
3. Try with invalid token
4. Try with valid token

**Expected:**
- ✅ No token = 401 Unauthorized
- ✅ Invalid token = 401 Unauthorized
- ✅ Valid token = Success

#### Test 8.3: SQL Injection Prevention

**Try malicious inputs:**
- Email: `test@test.com' OR '1'='1`
- Password: `' OR '1'='1' --`

**Expected:**
- ✅ No SQL injection
- ✅ Proper error handling
- ✅ Invalid credentials message

### 9. Performance Tests

#### Test 9.1: Response Time

**Measure API response times:**

```bash
# Windows PowerShell
Measure-Command { curl http://127.0.0.1:8000/api/products }
```

**Expected:**
- ✅ Response time < 200ms for simple queries
- ✅ No timeout errors

#### Test 9.2: Concurrent Users

**Use test script:**

```bash
cd backend
python test_auth.py
```

**Expected:**
- ✅ All tests pass
- ✅ No race conditions
- ✅ Proper error handling

### 10. Frontend-Backend Integration

#### Test 10.1: Data Flow

**Verify complete flow:**
1. User fills form → Frontend validation
2. Frontend sends request → Backend receives
3. Backend validates → Database operation
4. Backend responds → Frontend receives
5. Frontend updates UI → User sees result

**Check each step:**
- ✅ Form validation works
- ✅ API request formatted correctly
- ✅ Backend receives correct data
- ✅ Database updated correctly
- ✅ Response format matches expected
- ✅ Frontend handles response correctly
- ✅ UI updates appropriately

## Automated Testing

### Run All Backend Tests

```bash
cd backend
python test_auth.py
python test_db.py
```

### Browser Console Tests

Open browser console and run:

```javascript
// Test signup
fetch('http://127.0.0.1:8000/api/auth/signup', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
        email: 'console@test.com',
        full_name: 'Console Test',
        password: 'test123'
    })
}).then(r => r.json()).then(console.log);

// Test login
fetch('http://127.0.0.1:8000/api/auth/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
        email: 'console@test.com',
        password: 'test123'
    })
}).then(r => r.json()).then(console.log);

// Test products
fetch('http://127.0.0.1:8000/api/products')
    .then(r => r.json())
    .then(console.log);
```

## Common Issues & Solutions

### Issue 1: CORS Error

**Symptom:** "Access-Control-Allow-Origin" error in console

**Solution:**
1. Check backend is running
2. Verify ALLOWED_ORIGINS in .env
3. Restart backend server

### Issue 2: Connection Refused

**Symptom:** "Failed to fetch" or "Connection refused"

**Solution:**
1. Ensure backend is running on port 8000
2. Check firewall settings
3. Verify URL in frontend code

### Issue 3: 422 Validation Error

**Symptom:** "Unprocessable Entity" error

**Solution:**
1. Check request body format
2. Verify all required fields are present
3. Check data types match schema

### Issue 4: Token Expired

**Symptom:** 401 error on protected endpoints

**Solution:**
1. Login again to get new token
2. Check ACCESS_TOKEN_EXPIRE_MINUTES setting
3. Implement token refresh logic

## Test Checklist

Before declaring the system production-ready:

- [ ] All signup scenarios work
- [ ] All login scenarios work
- [ ] Error handling is proper
- [ ] Session management works
- [ ] Database operations are correct
- [ ] API endpoints respond correctly
- [ ] CORS is configured properly
- [ ] Security measures are in place
- [ ] Performance is acceptable
- [ ] Frontend-backend integration is seamless
- [ ] No console errors
- [ ] No network errors
- [ ] Data validation works
- [ ] Password hashing is secure
- [ ] JWT tokens work correctly

## Success Criteria

✅ **System is production-ready when:**

1. All test scenarios pass
2. No critical errors in console
3. Database integrity maintained
4. Security measures verified
5. Performance meets requirements
6. User experience is smooth
7. Error messages are user-friendly
8. Session management is reliable

## Next Steps

After successful testing:

1. Review PRODUCTION_CHECKLIST.md
2. Update environment variables for production
3. Set up monitoring and logging
4. Prepare deployment documentation
5. Create backup procedures
6. Set up CI/CD pipeline

---

**Last Updated:** 2026-02-12
**Version:** 1.0.0
