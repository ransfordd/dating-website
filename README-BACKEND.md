# Ocean Love Backend Setup Guide

This guide will help you set up the PHP backend for Ocean Love.

## Prerequisites

- XAMPP (or any PHP/MySQL environment)
- PHP 7.4 or higher
- MySQL 5.7 or higher
- phpMyAdmin (included with XAMPP)

## Step 1: Database Setup

1. Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
2. Create a new database or use the existing one
3. Import the database schema:
   - Click on your database
   - Go to the "Import" tab
   - Choose the file `database/schema.sql`
   - Click "Go"

Alternatively, you can run the SQL file directly:
```sql
-- Copy and paste the contents of database/schema.sql into phpMyAdmin SQL tab
```

## Step 2: Configure Database Connection

1. Open `api/config/database.php`
2. Update the database credentials:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'ocean_love');
   define('DB_USER', 'root');        // Your MySQL username
   define('DB_PASS', '');            // Your MySQL password
   ```
3. Update the application URL:
   ```php
   define('APP_URL', 'http://localhost/ocean-love'); // Your actual URL
   ```

## Step 3: Set Up File Uploads Directory

The uploads directory should be created automatically, but if not:

1. Create the following directories:
   - `uploads/`
   - `uploads/profiles/`
2. Set proper permissions (755 or 777 on some systems)

## Step 4: Update Frontend Configuration

1. Open `js/config.js`
2. Update the API base URL:
   ```javascript
   BASE_URL: 'http://localhost/ocean-love/api'
   ```
   Make sure this matches your actual project path.

## Step 5: Test the API

You can test the API endpoints using:

1. **Browser**: Visit `http://localhost/ocean-love/api/auth/login.php` (should show method not allowed for GET)
2. **Postman/Insomnia**: Test POST requests to the endpoints
3. **Frontend**: Try signing up/logging in from the website

## API Endpoints

### Authentication
- `POST /api/auth/login.php` - Login
- `POST /api/auth/signup.php` - Sign up
- `POST /api/auth/logout.php` - Logout
- `POST /api/auth/verify-email.php` - Verify email
- `POST /api/auth/forgot-password.php` - Request password reset
- `POST /api/auth/reset-password.php` - Reset password

### Profile
- `GET /api/profile/get.php` - Get user profile
- `PUT /api/profile/update.php` - Update profile
- `POST /api/profile/upload-photo.php` - Upload photo
- `DELETE /api/profile/delete-photo.php?id=:id` - Delete photo

## Security Notes

1. **Change JWT_SECRET**: In `api/config/database.php`, change the `JWT_SECRET` to a random string
2. **Email Verification**: Currently returns token in response (for development). In production, send via email.
3. **Password Reset**: Currently returns token in response (for development). In production, send via email.
4. **File Uploads**: Validate file types and sizes. Consider using cloud storage in production.

## Troubleshooting

### Database Connection Error
- Check your MySQL credentials in `api/config/database.php`
- Ensure MySQL is running in XAMPP
- Verify database name matches

### File Upload Errors
- Check `uploads/` directory exists and has write permissions
- Verify `MAX_FILE_SIZE` in `database.php` matches your PHP `upload_max_filesize`

### CORS Errors
- Update `allowedOrigins` in `api/config/cors.php`
- Check that your frontend URL matches

### 500 Internal Server Error
- Check PHP error logs (usually in XAMPP logs folder)
- Enable error reporting in PHP for development:
  ```php
  error_reporting(E_ALL);
  ini_set('display_errors', 1);
  ```

## Next Steps

1. Implement email service for verification and password reset
2. Add more profile endpoints (matches, messages, etc.)
3. Implement proper JWT library (firebase/php-jwt)
4. Add rate limiting
5. Add input sanitization and validation
6. Set up proper error logging

## File Structure

```
api/
├── config/
│   ├── database.php      # Database configuration
│   └── cors.php          # CORS configuration
├── utils/
│   ├── auth.php          # Authentication helpers
│   └── response.php      # Response helpers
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
└── schema.sql            # Database schema

uploads/
└── profiles/             # User uploaded photos
```


