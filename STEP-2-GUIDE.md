# Step 2: Configure Database Connection - Simple Guide

## 📍 What You Need to Do

Open the file: `api/config/database.php`

## ✅ For XAMPP (Default Settings - Usually No Changes Needed!)

If you're using XAMPP with default settings, you probably **don't need to change anything** except maybe the APP_URL. Here's what each line means:

### Lines 9-13: Database Settings (Usually OK as-is for XAMPP)

```php
define('DB_HOST', 'localhost');        // ✅ Keep this - XAMPP uses localhost
define('DB_NAME', 'ocean_love');       // ✅ Keep this - matches your database name
define('DB_USER', 'root');             // ✅ Keep this - XAMPP default username
define('DB_PASS', '');                 // ✅ Keep this - XAMPP default (empty password)
define('DB_CHARSET', 'utf8mb4');       // ✅ Keep this - don't change
```

**For XAMPP, these are usually correct!** Only change if:
- You set a custom MySQL username (unlikely)
- You set a custom MySQL password (unlikely for local development)

### Line 16: Application URL (MIGHT NEED TO CHANGE)

```php
define('APP_URL', 'http://localhost/ocean-love');
```

**Check this:** 
- If your project is at `http://localhost/ocean-love` → ✅ Keep it
- If your project is at `http://localhost/ocean-love/` → ✅ Keep it  
- If your project is in a different folder → Change it!

**Examples:**
- If your project is at `http://localhost/my-project/ocean-love` → Change to:
  ```php
  define('APP_URL', 'http://localhost/my-project/ocean-love');
  ```

### Line 21: Security Key (Optional for now, but recommended)

```php
define('JWT_SECRET', 'your-secret-key-change-this-in-production');
```

You can change this to any random string, but it's not critical for testing. For example:
```php
define('JWT_SECRET', 'my-random-secret-key-12345');
```

## 🎯 Quick Checklist

1. ✅ Open `api/config/database.php`
2. ✅ Check line 10: `DB_NAME` should be `'ocean_love'` (matches your database)
3. ✅ Check line 16: `APP_URL` should match your browser URL
4. ⚠️ Only change `DB_USER` and `DB_PASS` if you customized XAMPP MySQL settings

## 🧪 How to Test if It's Working

After checking the file, you can test by:
1. Going to `http://localhost/ocean-love/signup.html`
2. Try creating an account
3. If it works, the database connection is correct! ✅

## ❓ Still Not Sure?

**For XAMPP with default settings, you can literally just:**
1. Open the file
2. Check that line 10 says `'ocean_love'` (your database name)
3. Check that line 16 matches your URL
4. Save the file
5. You're done! 🎉

The other settings are already correct for XAMPP defaults.


