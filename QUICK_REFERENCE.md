# Quick Reference Card - OTP Authentication

## 🚀 Quick Start (5 Minutes)

### 1. Gmail Setup
```
1. Go to myaccount.google.com
2. Enable 2-Factor Authentication
3. Go to myaccount.google.com/apppasswords
4. Select Mail → Windows Computer (or your device)
5. Google generates 16-character password
6. Copy password
```

### 2. Configure .env
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=app-password-from-step-1
```

### 3. Start Backend
```bash
cd backend
npm start
```

### 4. Start Frontend
```bash
cd banking-system-ui
npm start
```

### 5. Test It!
- Create account → Verify email → Login with OTP
- Or login with account number + password (original method)

---

## 📋 Feature Comparison

| Feature | Before | After |
|---------|--------|-------|
| Account Creation | Direct | Email OTP required ✓ |
| Login Methods | 1 (Password) | 2 (Password + OTP) ✓ |
| Email Verification | No | Yes ✓ |
| Security | Basic | Enhanced ✓ |

---

## 🔐 OTP Details

| Aspect | Value |
|--------|-------|
| OTP Length | 6 digits |
| Expiration | 10 minutes |
| Max Attempts | 3 |
| Resend Allowed | Yes |
| Purpose Tracking | REGISTRATION or LOGIN |

---

## 📧 Email Templates

### Account Creation Email
- Subject: "Banking System - Account Registration - OTP Code"
- Contains: 6-digit OTP, expiration time, security note

### Login Email
- Subject: "Banking System - Login Verification - OTP Code"  
- Contains: 6-digit OTP, expiration time, security note

---

## 🔌 New API Endpoints

```
POST /api/auth/send-otp
  → Sends OTP to email

POST /api/auth/verify-otp
  → Verifies OTP for registration

POST /api/auth/send-login-otp
  → Sends OTP for login

POST /api/auth/verify-login-otp
  → Verifies OTP for login
```

---

## 💾 Database Table

```sql
CREATE TABLE otp_verifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255),
  otp VARCHAR(6),
  purpose VARCHAR(50),  -- REGISTRATION or LOGIN
  is_verified BOOLEAN,
  attempts INT,
  created_at DATETIME,
  expires_at DATETIME,
  account_number VARCHAR(32)
)
```

---

## ✅ Checklist

- [ ] Gmail 2FA enabled
- [ ] App Password generated
- [ ] .env file updated
- [ ] nodemailer installed (`npm install nodemailer`)
- [ ] Backend running (`npm start` in /backend)
- [ ] Frontend running (`npm start` in /banking-system-ui)
- [ ] Can create account with OTP
- [ ] Can login with OTP
- [ ] Can login with password (original method)
- [ ] Email received for OTP

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| No emails sent | Check .env EMAIL_USER/PASSWORD |
| OTP expired | Wait 10 min or click "Resend OTP" |
| "Invalid OTP" | Re-check code, resend if needed |
| "Email already exists" | Use different email or login with OTP |
| Backend won't start | Check MySQL, .env DB credentials |
| Frontend 404 errors | Backend must be running on port 5000 |

---

## 🔗 User Flows

### Create Account Flow
```
Email → Send OTP → Enter OTP → Account Details → Created ✓
```

### OTP Login Flow
```
Email/Account# → Send OTP → Enter OTP → Logged In ✓
```

### Password Login Flow (Unchanged)
```
Account# + Password → Logged In ✓
```

---

## 📞 Support Files

1. **SETUP_GUIDE.md** - Detailed setup instructions
2. **OTP_IMPLEMENTATION.md** - Technical documentation
3. **TEST_CASES.md** - 20+ test scenarios
4. **IMPLEMENTATION_SUMMARY.md** - Overview of changes

---

## 📊 Files Modified

### Backend (3 files)
- `server.js` - +400 lines for OTP endpoints
- `package.json` - Added nodemailer
- `.env.example` - Configuration template

### Frontend (4 files)
- `CreateAccount.js` - Multi-step OTP flow
- `Login.js` - Dual login methods
- `auth.js` - OTP API methods
- `validators.js` - OTP validators

### Documentation (4 files)
- `SETUP_GUIDE.md` - Quick setup
- `OTP_IMPLEMENTATION.md` - Full technical docs
- `TEST_CASES.md` - Test scenarios
- `IMPLEMENTATION_SUMMARY.md` - Overview

---

## 🎯 Key Functions

### Backend
```javascript
generateOTP()              // Generates 6-digit OTP
sendOTPEmail()            // Sends OTP via email
// ... OTP verification logic
```

### Frontend
```javascript
sendRegistrationOTP()     // Request OTP for registration
verifyRegistrationOTP()   // Verify OTP and enable signup
sendLoginOTP()            // Request OTP for login
verifyLoginOTP()          // Verify OTP and login user
```

---

## 🌐 Endpoints Summary

| Method | Path | Body | Response |
|--------|------|------|----------|
| POST | `/api/auth/send-otp` | `{email}` | `{success, message, expiresIn}` |
| POST | `/api/auth/verify-otp` | `{email, otp}` | `{success, verified}` |
| POST | `/api/auth/send-login-otp` | `{identifier}` | `{success, email, expiresIn}` |
| POST | `/api/auth/verify-login-otp` | `{identifier, otp}` | `{success, user, token}` |
| POST | `/api/auth/register` | `{...details}` | `{success, accountNumber}` |

---

## ⚙️ Configuration Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `EMAIL_SERVICE` | Email provider | `gmail` |
| `EMAIL_USER` | Sender email | `my@gmail.com` |
| `EMAIL_PASSWORD` | App password | `abcd efgh ijkl mnop` |
| `PORT` | Backend port | `5000` |
| `JWT_SECRET` | Token secret | `your-secret-key` |
| `DB_*` | Database config | See .env.example |

---

## 📱 UI Components

### CreateAccount.js Changes
- Added OTP input section
- Added countdown timer
- Multi-step form flow
- Email verification indicator

### Login.js Changes
- Added login method toggle
- Two separate form layouts
- OTP input with numeric formatting
- Resend/change email buttons

---

## 🔒 Security Considerations

✓ OTP not in URLs  
✓ OTP expires (10 min)  
✓ Attempt limiting (3 tries)  
✓ Email verification required  
✓ Password hashing (bcrypt)  
✓ JWT tokens for sessions  
✓ HTTPS ready (production)  

---

## 📈 Metrics

- **Setup Time:** 5 minutes
- **Implementation:** ~2000 lines of code
- **Test Cases:** 20+
- **API Endpoints:** 4 new
- **Database Tables:** 1 new
- **Components Modified:** 2
- **Services Modified:** 2
- **Validators Updated:** 1

---

## 🎓 Learning Resources

### Understand OTP Flow
1. Read SETUP_GUIDE.md (5 min)
2. Read OTP_IMPLEMENTATION.md (15 min)
3. Review TEST_CASES.md (10 min)
4. Test the system (15 min)

**Total:** ~45 minutes to fully understand

---

## ✨ What's New

🎯 Email verification for account creation  
🎯 OTP-based login option  
🎯 Professional HTML emails  
🎯 Countdown timers  
🎯 Better security  
🎯 Two login methods  

---

## 🚀 You're All Set!

Everything is implemented and ready to use. Just:
1. Setup Gmail
2. Configure .env
3. Start backend
4. Start frontend
5. Test and enjoy!

**Questions?** Check the documentation files or review the code comments.

Happy banking! 🏦
