# OTP-Based Authentication Implementation

## Overview

This document describes the complete implementation of OTP (One-Time Password) based email verification for account creation and OTP-based login with support for both email and account number identifiers.

## Features Implemented

### 1. Email Verification During Account Creation

- Users must verify their email address via OTP before creating an account
- OTP is sent to the user's email after entering it
- OTP is valid for 10 minutes
- Users can resend OTP if needed
- Maximum 3 attempts to enter the correct OTP

### 2. OTP-Based Login

- Users can login using either:
  - **Account Number + Password** (existing method)
  - **Email/Account Number + OTP** (new method)
- OTP is sent to the registered email address
- OTP is valid for 10 minutes
- Toggle between password and OTP login methods on the login page

### 3. Email Notifications

- Account creation verification emails with OTP
- Login verification emails with OTP
- Professional HTML email templates
- Secure email sending via Nodemailer

## Backend Implementation

### New Dependencies

```bash
npm install nodemailer
```

### Database Changes

#### New Table: `otp_verifications`

```sql
CREATE TABLE otp_verifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  otp VARCHAR(6) NOT NULL,
  purpose VARCHAR(50) NOT NULL,  -- 'REGISTRATION' or 'LOGIN'
  account_number VARCHAR(32),
  is_verified BOOLEAN DEFAULT FALSE,
  attempts INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME DEFAULT NULL,
  temp_account_data JSON,
  UNIQUE KEY unique_email_purpose (email, purpose, created_at)
)
```

### Environment Configuration

Create a `.env` file in the backend directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASS=Sandeepreddy@123
DB_NAME=banking_simulator

# Server Configuration
PORT=5000
JWT_SECRET=your-secret-key

# Email Configuration (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

#### Gmail Setup Instructions

1. Enable 2-factor authentication on your Google account
2. Visit [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Create an App password for Mail
4. Use that password as `EMAIL_PASSWORD` in `.env`

### New API Endpoints

#### 1. Send Registration OTP

- **POST** `/api/auth/send-otp`
- **Request:**
  ```json
  {
    "email": "user@example.com"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "OTP sent successfully to your email",
    "expiresIn": 600
  }
  ```

#### 2. Verify Registration OTP

- **POST** `/api/auth/verify-otp`
- **Request:**
  ```json
  {
    "email": "user@example.com",
    "otp": "123456"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Email verified successfully. You can now create your account.",
    "verified": true
  }
  ```

#### 3. Send Login OTP

- **POST** `/api/auth/send-login-otp`
- **Request:**
  ```json
  {
    "identifier": "user@example.com" // or account number
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "OTP sent to your registered email",
    "email": "user@example.com",
    "expiresIn": 600
  }
  ```

#### 4. Verify Login OTP

- **POST** `/api/auth/verify-login-otp`
- **Request:**
  ```json
  {
    "identifier": "user@example.com", // or account number
    "otp": "123456"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "user": { ... },
    "token": "jwt-token"
  }
  ```

### Modified Endpoints

#### Create Account Registration

- **POST** `/api/auth/register`
- **Changes:** Now requires `email` to be verified via OTP before account creation
- **Validation:** Checks if email has a verified OTP record

## Frontend Implementation

### New Auth Service Methods

```javascript
// Send OTP for account registration
sendRegistrationOTP(email);

// Verify OTP for account registration
verifyRegistrationOTP(email, otp);

// Send OTP for login
sendLoginOTP(identifier); // identifier can be email or account number

// Verify OTP for login
verifyLoginOTP(identifier, otp);
```

### Updated Components

#### 1. CreateAccount Component (`CreateAccount.js`)

- **Changes:**

  - Added OTP verification step before account details form
  - Multi-step form: Email → OTP Verification → Account Details
  - OTP timer with countdown
  - Resend OTP functionality
  - Visual indicator for email verification status

- **States:**

  - `otpStep`: 'initial' | 'otp-sent' | 'verified'
  - `otp`: User-entered OTP value
  - `otpTimer`: Countdown timer for OTP expiration

- **Features:**
  - Send OTP to email
  - Verify OTP with validation
  - Resend OTP if expired
  - Lock account details form until email is verified

#### 2. Login Component (`Login.js`)

- **Changes:**

  - Toggle between Password Login and OTP Login
  - Two login methods side-by-side
  - OTP-based login flow with email/account number support

- **States:**

  - `loginMethod`: 'password' | 'otp'
  - `loginStep`: 'initial' | 'otp-sent' | for OTP method
  - `otpFormData`: identifier (email or account number)
  - `otp`: User-entered OTP

- **Features:**
  - Login with account number + password (existing)
  - Login with email/account number + OTP (new)
  - Easy switch between login methods
  - OTP timer with resend option
  - Back button to change email/account number

### Updated Validators (`validators.js`)

```javascript
// New validators
isValidOTP(otp); // Validates 6-digit OTP
isValidEmailOrAccountNumber(identifier); // Validates email or account number
validateOTPLogin(identifier, otp); // Validates OTP login form
```

## User Flows

### Account Creation Flow

1. User enters email address
2. System sends OTP to email
3. User enters OTP (6 digits)
4. System verifies OTP and marks email as verified
5. User fills in account details (name, phone, password, etc.)
6. User submits form to create account
7. Account created successfully with verified email

### Login with Password (Existing)

1. User enters account number and password
2. System validates credentials
3. User logged in

### Login with OTP (New)

1. User selects "OTP Login" tab
2. User enters email or account number
3. System sends OTP to registered email
4. User enters OTP (6 digits)
5. System verifies OTP and logs user in
6. User redirected to dashboard

## Security Features

1. **OTP Expiration:** OTPs expire after 10 minutes
2. **Attempt Limiting:** Maximum 3 failed attempts before OTP needs to be resent
3. **Email Verification:** Account creation requires verified email
4. **JWT Authentication:** Secure token-based authentication
5. **Password Hashing:** Bcrypt for password storage
6. **Email Confirmation:** Users can only create accounts with emails they own

## Error Handling

### OTP Errors

- "Email already registered" - Email already has an account
- "OTP has expired. Please request a new one." - OTP is no longer valid
- "Invalid OTP" - Incorrect OTP entered
- "Failed to send OTP email" - Email service issue

### Login Errors

- "Account not found" - Email/Account number doesn't exist
- "Invalid OTP" - Wrong OTP entered
- "Account is frozen" - Account status is frozen

## Testing the Implementation

### Test Account Creation with OTP

1. Navigate to Create Account page
2. Enter email address
3. Click "Send OTP"
4. Check email for OTP (or check backend logs if email not working)
5. Enter OTP
6. Fill in remaining account details
7. Create account

### Test OTP Login

1. Navigate to Login page
2. Click "OTP Login" tab
3. Enter email or account number
4. Click "Send OTP to Email"
5. Enter received OTP
6. Click "Verify OTP & Login"

### Test Password Login (Existing)

1. Navigate to Login page
2. Keep "Password Login" selected
3. Enter account number and password
4. Click "Login with Password"

## Troubleshooting

### Emails Not Being Sent

1. Check `.env` file configuration for EMAIL_USER and EMAIL_PASSWORD
2. Verify Gmail App Password is correct (not regular password)
3. Check backend server logs for email errors
4. Ensure 2FA is enabled on Gmail account

### OTP Not Received

1. Check spam folder
2. Verify email address is correct
3. Check backend logs for email sending errors
4. Wait a few seconds, OTP might be delayed

### OTP Expired Too Quickly

1. OTP expiration is set to 10 minutes
2. Timer on frontend counts down to 0
3. After expiration, click "Resend OTP" to get a new one

## Files Modified

### Backend

- `backend/server.js` - Added OTP endpoints and functions
- `backend/package.json` - Added nodemailer dependency
- `backend/.env.example` - Environment configuration template

### Frontend

- `banking-system-ui/src/components/auth/CreateAccount.js` - OTP verification flow
- `banking-system-ui/src/components/auth/Login.js` - Dual login methods
- `banking-system-ui/src/services/auth.js` - OTP service methods
- `banking-system-ui/src/utils/validators.js` - OTP validators

## Future Enhancements

1. **SMS OTP:** Option to send OTP via SMS
2. **Email Templates:** Customizable HTML email templates
3. **OTP History:** Track OTP verification history
4. **Device Fingerprinting:** Additional security for login
5. **Backup Codes:** Generate backup codes for account recovery
6. **Two-Factor Authentication:** Add 2FA for additional security

## Support

For issues or questions:

1. Check the backend logs for API errors
2. Check browser console for frontend errors
3. Verify `.env` configuration
4. Test email sending separately
5. Check database for OTP records
