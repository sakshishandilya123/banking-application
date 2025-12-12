# Test Cases - OTP Authentication System

## Test Case 1: Create Account with OTP Verification

### Scenario: New user creates account with email verification

**Steps:**

1. Navigate to "Create New Account" page
2. In the "Step 1: Verify Your Email" section, enter email: `test@example.com`
3. Click "Send OTP" button
4. Verify button changes to "Sending..."
5. Message appears: "OTP sent successfully to your email"
6. OTP countdown timer starts (10:00)

**Expected Results:**

- ✅ OTP is sent to the email address
- ✅ Email is received with subject "Banking System - Account Registration"
- ✅ OTP code is 6 digits
- ✅ Frontend shows countdown timer

### Continuing the flow:

7. Retrieve OTP from email (e.g., "123456")
8. Enter OTP in the "Enter OTP (6 digits)" field
9. Click "Verify" button
10. Message shows: "Email verified successfully!"
11. Email field shows green checkmark "✓ Verified"
12. Account details form appears below

**Expected Results:**

- ✅ OTP is validated correctly
- ✅ Full account creation form is now visible
- ✅ User can proceed to enter account details

### Final Step:

13. Fill in all required fields:
    - Full Name: `John Doe`
    - Phone: `9876543210`
    - Account Type: `SAVINGS`
    - Initial Deposit: `1000.00`
    - Password: `SecurePass@123`
    - Confirm Password: `SecurePass@123`
14. Click "Create Account"
15. Success message displays with account details
16. Account number is visible (e.g., `123456789012`)
17. IFSC code is visible (e.g., `SBIN0001`)

**Expected Results:**

- ✅ Account created successfully
- ✅ Account number generated
- ✅ IFSC code generated
- ✅ Initial deposit recorded
- ✅ Email verified in database

---

## Test Case 2: OTP Expiration and Resend

### Scenario: User waits for OTP to expire and requests new one

**Steps:**

1. Click "Send OTP" for email verification
2. Wait for 10 minutes (or frontend timer to count down to 0:00)
3. Try to enter expired OTP
4. Click "Verify"

**Expected Results:**

- ✅ Error message: "Invalid OTP" appears
- ✅ User can click "Resend OTP"

### Resend Flow:

5. Click "Resend OTP" button
6. New OTP is sent to email
7. Timer resets to 10:00

**Expected Results:**

- ✅ New OTP received in email
- ✅ Timer countdown restarts
- ✅ Old OTP is invalidated

---

## Test Case 3: OTP Login with Email

### Scenario: User logs in using email and OTP

**Steps:**

1. Navigate to "User Login" page
2. Click "OTP Login" tab
3. Enter: `test@example.com` (registered email)
4. Click "Send OTP to Email"
5. Success message: "OTP sent to your registered email"
6. Message shows email: "OTP has been sent to test@example.com"

**Expected Results:**

- ✅ OTP is sent to registered email
- ✅ Frontend shows OTP input field
- ✅ Timer starts (10:00)

### Verify OTP:

7. Enter received OTP (6 digits)
8. Click "Verify OTP & Login"
9. User is logged in
10. Redirected to dashboard

**Expected Results:**

- ✅ OTP is validated
- ✅ JWT token is generated
- ✅ User data is loaded
- ✅ Redirected to dashboard
- ✅ Session is active

---

## Test Case 4: OTP Login with Account Number

### Scenario: User logs in using account number and OTP

**Steps:**

1. Navigate to "User Login" page
2. Click "OTP Login" tab
3. Enter account number: `123456789012`
4. Click "Send OTP to Email"
5. OTP is sent to registered email

**Expected Results:**

- ✅ System finds account by account number
- ✅ OTP is sent to associated email
- ✅ Email shown in confirmation message

### Complete Login:

6. Enter OTP from email
7. Click "Verify OTP & Login"

**Expected Results:**

- ✅ Login successful
- ✅ Dashboard loads with user data

---

## Test Case 5: Invalid OTP Attempts

### Scenario: User enters wrong OTP multiple times

**Steps:**

1. Request OTP for login/registration
2. Enter incorrect OTP: `000000`
3. Click "Verify"
4. Error: "Invalid OTP"
5. Try 2 more times with wrong OTP
6. After 3 failed attempts, message: "Invalid OTP"

**Expected Results:**

- ✅ Each attempt increments counter
- ✅ After 3 attempts, system requires resend
- ✅ User can click "Resend OTP" for new code

---

## Test Case 6: Duplicate Email Prevention

### Scenario: User tries to register with already registered email

**Steps:**

1. Navigate to "Create Account"
2. Enter email: `existing@example.com` (already registered)
3. Click "Send OTP"

**Expected Results:**

- ✅ Error message: "Email already exists"
- ✅ No OTP is sent
- ✅ User must use different email

---

## Test Case 7: Password Login (Unchanged)

### Scenario: User logs in with existing password method

**Steps:**

1. Navigate to "User Login"
2. Keep "Password Login" selected
3. Enter account number: `123456789012`
4. Enter password: `SecurePass@123`
5. Click "Login with Password"

**Expected Results:**

- ✅ Login successful without OTP
- ✅ Existing functionality unchanged
- ✅ User redirected to dashboard

---

## Test Case 8: Switch Between Login Methods

### Scenario: User switches between password and OTP login

**Steps:**

1. Navigate to "User Login"
2. Select "OTP Login"
3. Enter email/account number
4. Click "Send OTP"
5. While waiting for OTP, click "Password Login" tab

**Expected Results:**

- ✅ Form resets
- ✅ OTP state is cleared
- ✅ Password login form appears
- ✅ Can switch back to OTP login

---

## Test Case 9: Form Validation

### Scenario: Testing form validation during account creation

**Steps:**

1. Try to create account with invalid data:
   - Invalid email: `notanemail`
   - Invalid phone: `123` (not 10 digits)
   - Short password: `Pass@1`
   - Mismatched passwords

**Expected Results:**

- ✅ Each field shows error message
- ✅ Submit button is disabled
- ✅ Errors clear when user corrects input

---

## Test Case 10: Email Verification Status

### Scenario: Visual indicator of email verification

**Steps:**

1. Start account creation
2. Before OTP verification, email field shows red (not verified)
3. After OTP verification, email field shows green checkmark "✓ Verified"

**Expected Results:**

- ✅ Clear visual feedback of verification status
- ✅ User knows email is verified before creating account

---

## Test Case 11: OTP Countdown Timer

### Scenario: Timer counts down and shows when OTP expires

**Steps:**

1. Request OTP (login or registration)
2. Watch countdown timer below OTP input
3. Timer shows: "OTP expires in: 9:58"
4. Timer continues counting down
5. Timer reaches "OTP expires in: 0:00"
6. Resend button becomes enabled

**Expected Results:**

- ✅ Timer accurately counts down
- ✅ Shows minutes:seconds format
- ✅ Disables verify button after expiration
- ✅ Allows resend after expiration

---

## Test Case 12: Error Handling

### Scenario: Testing system error responses

**Steps 1: Account not found in OTP login**

1. Try to login with non-existent email: `nonexistent@example.com`
2. Click "Send OTP"

**Expected Results:**

- ✅ Error: "Account not found"

**Steps 2: Account frozen**

1. If account status is FROZEN
2. Try to login with OTP or password

**Expected Results:**

- ✅ Error: "Account is frozen. Please contact administrator."

**Steps 3: Network error**

1. Stop backend server
2. Try to login/register
3. Send OTP

**Expected Results:**

- ✅ Error: "An error occurred. Please try again."

---

## Test Case 13: Email Content Verification

### Scenario: Verify email content is correct

**Steps:**

1. Request OTP for account creation
2. Check received email
3. Verify email contains:
   - Subject: "Banking System - Account Registration - OTP Code"
   - Company info
   - OTP code (6 digits)
   - Expiration time (10 minutes)
   - Security notice

**Expected Results:**

- ✅ Email has professional formatting
- ✅ All required information present
- ✅ OTP clearly visible
- ✅ Instructions are clear

---

## Performance Test Cases

### Test Case 14: Load Testing

**Steps:**

1. Multiple users create accounts simultaneously
2. Multiple users login simultaneously
3. OTP requests sent in bulk

**Expected Results:**

- ✅ System handles concurrent requests
- ✅ All OTPs generated correctly
- ✅ No data corruption
- ✅ Database maintains integrity

### Test Case 15: OTP Database Records

**Steps:**

1. Create multiple accounts with OTP
2. Check database `otp_verifications` table

**Expected Results:**

- ✅ All OTP records stored correctly
- ✅ Verified records marked as `is_verified = TRUE`
- ✅ Expired OTPs have `expires_at` < NOW()
- ✅ Attempt counter increments correctly

---

## Edge Case Tests

### Test Case 16: Rapid Resend Attempts

**Steps:**

1. Request OTP
2. Immediately click "Resend OTP" multiple times
3. Check if system handles multiple requests

**Expected Results:**

- ✅ System generates new OTP each time
- ✅ Only latest OTP is valid
- ✅ Previous OTP is invalidated

### Test Case 17: Copy-Paste OTP

**Steps:**

1. Copy OTP from email
2. Paste into OTP field
3. Verify login/account creation

**Expected Results:**

- ✅ OTP works correctly even if pasted
- ✅ No validation errors with copy-paste

### Test Case 18: Maximum OTP Attempts Exceeded

**Steps:**

1. Enter wrong OTP 3 times
2. Try 4th attempt

**Expected Results:**

- ✅ 4th attempt fails
- ✅ User must resend OTP
- ✅ Attempt counter resets after resend

---

## Security Tests

### Test Case 19: OTP Not Reusable

**Steps:**

1. Use OTP successfully for account creation
2. Try to use same OTP again

**Expected Results:**

- ✅ OTP is marked as used
- ✅ Cannot reuse same OTP
- ✅ Must request new OTP

### Test Case 20: OTP Not Visible in URL

**Steps:**

1. Request OTP
2. Check browser URL
3. Check network requests (Developer Tools)

**Expected Results:**

- ✅ OTP not exposed in URL
- ✅ OTP sent securely in request body
- ✅ No OTP in browser history

---

## Summary

Total Test Cases: 20  
Categories:

- Basic Functionality: 8 tests
- Validation & Error Handling: 4 tests
- Performance & Load: 2 tests
- Edge Cases: 3 tests
- Security: 2 tests
- Email & Timer: 1 test

All tests should pass before deploying to production.
