# Ocean Love Backend Setup Checklist

## ✅ Quick Setup Steps

### 1. Database Setup
- [ ] Open phpMyAdmin (`http://localhost/phpmyadmin`)
- [ ] Create database `ocean_love` (or use existing)
- [ ] Import `database/schema.sql` file
- [ ] Verify tables were created (should see: users, user_profiles, user_photos, etc.)

### 2. Configure Database Connection
- [ ] Open `api/config/database.php`
- [ ] Update `DB_USER` (default: 'root')
- [ ] Update `DB_PASS` (default: '' for XAMPP)
- [ ] Update `APP_URL` to match your local path
- [ ] Change `JWT_SECRET` to a random string

### 3. Create Upload Directory
- [ ] Create `uploads/` folder in project root
- [ ] Create `uploads/profiles/` subfolder
- [ ] Set folder permissions (755 or 777)

### 4. Update Frontend Config
- [ ] Open `js/config.js`
- [ ] Verify `BASE_URL` matches your setup: `http://localhost/ocean-love/api`
- [ ] Adjust if your path is different

### 5. Test the Setup
- [ ] Start Apache and MySQL in XAMPP
- [ ] Visit `http://localhost/ocean-love/signup.html`
- [ ] Try creating an account
- [ ] Check if data appears in `users` table in phpMyAdmin

## 🔧 Troubleshooting

### "Database connection failed"
- Check MySQL is running in XAMPP
- Verify credentials in `api/config/database.php`
- Check database name matches

### "Method not allowed" errors
- This is normal for GET requests to POST endpoints
- Test with POST requests (use Postman or the frontend)

### File upload errors
- Check `uploads/profiles/` folder exists
- Verify folder has write permissions
- Check PHP `upload_max_filesize` in php.ini

### CORS errors
- Update `allowedOrigins` in `api/config/cors.php`
- Make sure your frontend URL is listed

## 📝 Next Steps After Setup

1. **Test Authentication**
   - Sign up a new account
   - Login with the account
   - Check database for user record

2. **Test Profile**
   - Update profile information
   - Upload a photo
   - View profile data

3. **Production Considerations**
   - Implement email service for verification
   - Use proper JWT library (firebase/php-jwt)
   - Add rate limiting
   - Set up proper error logging
   - Use environment variables for sensitive data

## 📁 File Structure Created

```
api/
├── config/
│   ├── database.php
│   ├── cors.php
│   └── .htaccess
├── utils/
│   ├── auth.php
│   ├── response.php
│   └── .htaccess
├── auth/
│   ├── login.php
│   ├── signup.php
│   ├── logout.php
│   ├── verify-email.php
│   ├── forgot-password.php
│   └── reset-password.php
├── profile/
│   ├── get.php
│   ├── update.php
│   ├── upload-photo.php
│   └── delete-photo.php
└── .htaccess

database/
└── schema.sql

uploads/
└── profiles/
```

## 🎯 What's Working Now

✅ User registration (signup)
✅ User login
✅ User logout
✅ Email verification (token-based, needs email service)
✅ Password reset (token-based, needs email service)
✅ Get user profile
✅ Update user profile
✅ Upload profile photos
✅ Delete profile photos
✅ Database session management
✅ JWT-like token authentication

## 🚧 Still To Do

- [ ] Implement email service (PHPMailer or similar)
- [ ] Add matches/browse endpoints
- [ ] Add messages endpoints
- [ ] Add likes/super likes endpoints
- [ ] Implement proper JWT library
- [ ] Add rate limiting
- [ ] Add input sanitization
- [ ] Add comprehensive error logging


