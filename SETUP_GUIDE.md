# Quick Setup Guide - OTP Authentication

## Prerequisites

- Node.js and npm installed
- MySQL database running
- Gmail account (for email sending)

## Step 1: Backend Setup

### 1.1 Install Dependencies

```bash
cd backend
npm install
```

The `nodemailer` package has already been installed.

### 1.2 Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASS=Sandeepreddy@123
DB_NAME=banking_simulator

# Server Configuration
PORT=5000
JWT_SECRET=your-secret-key

# Email Configuration - IMPORTANT!
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### 1.3 Gmail Setup (IMPORTANT)

**You MUST do this to send emails:**

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Enable 2-Factor Authentication if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Select "Mail" and "Windows Computer" (or your device)
5. Google will generate a 16-character password
6. Copy this password and paste it as `EMAIL_PASSWORD` in your `.env` file

**Example:**

```env
EMAIL_USER=myemail@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

### 1.4 Start Backend Server

```bash
npm start
```

You should see:

```
Database initialized successfully!
Banking API server running on port 5000
Health check: http://localhost:5000/api/health
```

## Step 2: Frontend Setup

### 2.1 Navigate to Frontend Directory

```bash
cd banking-system-ui
```

### 2.2 Install Dependencies (if not already done)

```bash
npm install
```

### 2.3 Start Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## Step 3: Test the Implementation

### Test 1: Account Creation with OTP

1. Navigate to "Create New Account"
2. Enter your email address
3. Click "Send OTP"
4. **Check your email** for the OTP code
5. Enter the 6-digit OTP
6. Fill in remaining details
7. Click "Create Account"

### Test 2: OTP-Based Login

1. Navigate to "User Login"
2. Click "OTP Login" tab
3. Enter your email or account number
4. Click "Send OTP to Email"
5. **Check your email** for the OTP code
6. Enter the 6-digit OTP
7. Click "Verify OTP & Login"

### Test 3: Password Login (Original Method)

1. Navigate to "User Login"
2. Keep "Password Login" selected
3. Enter your account number and password
4. Click "Login with Password"

## Troubleshooting

### Problem: OTP emails not being sent

**Solution:**

1. Verify `.env` file has correct `EMAIL_USER` and `EMAIL_PASSWORD`
2. Make sure you generated App Password from Google (not using regular password)
3. Check backend console logs for error messages
4. Try testing email configuration by checking the health endpoint

### Problem: "Email already exists" when creating account

**Solution:**

- This email is already registered in the system
- Try using a different email address
- Or use the OTP login if you forgot your account details

### Problem: OTP expired message

**Solution:**

- OTP is valid for 10 minutes
- Click "Resend OTP" to get a new one
- New OTP will give you another 10 minutes

### Problem: "Invalid OTP" after entering correct code

**Solution:**

- Make sure you typed it correctly (6 digits)
- Check for extra spaces
- Try resending OTP and entering new code

### Problem: Email not received

**Solution:**

1. Check **Spam** folder in Gmail
2. Check **Promotions** tab
3. Wait 30 seconds, emails might be delayed
4. Resend OTP
5. Check backend logs for any errors

### Problem: Backend won't start

**Solution:**

1. Ensure MySQL is running
2. Check `.env` file database credentials
3. Verify port 5000 is not in use
4. Check for any error messages in terminal

## API Endpoints Reference

### Registration OTP

- `POST /api/auth/send-otp` - Send OTP to email
- `POST /api/auth/verify-otp` - Verify OTP and enable account creation

### Login OTP

- `POST /api/auth/send-login-otp` - Send OTP for login
- `POST /api/auth/verify-login-otp` - Verify OTP and login user

### Account Creation (Modified)

- `POST /api/auth/register` - Create account (now requires verified email)

### Regular Login (Unchanged)

- `POST /api/auth/login` - Login with account number and password

## Key Features Implemented

✅ Email verification via OTP during account creation  
✅ OTP-based login with email or account number support  
✅ OTP expires after 10 minutes  
✅ Maximum 3 attempts before resend required  
✅ Professional HTML emails  
✅ Timer countdown for OTP expiration  
✅ Resend OTP functionality  
✅ Mobile-responsive UI  
✅ Error handling and validation  
✅ Secure password hashing

## Next Steps

1. Complete Gmail setup if you haven't already
2. Update `.env` with your Gmail credentials
3. Start backend server
4. Start frontend server
5. Test account creation and login
6. Create a test account and log in

## Security Notes

- OTPs are stored in database with expiration time
- Failed attempts are tracked (max 3)
- Passwords are hashed using bcrypt
- JWT tokens are used for session management
- Email verification required for account creation
- All OTP communications are over HTTPS in production

## Support

For detailed documentation, see `OTP_IMPLEMENTATION.md`

Common issues and their solutions are documented in the Troubleshooting section above.
