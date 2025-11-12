<?php
/**
 * Database Configuration and Connection
 * 
 * IMPORTANT: Update these credentials with your actual database details
 */

// Database configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'ocean_love');
define('DB_USER', 'root'); // Change this to your MySQL username
define('DB_PASS', ''); // Change this to your MySQL password
define('DB_CHARSET', 'utf8mb4');

// Application configuration
define('APP_URL', 'http://localhost/ocean-love'); // Update with your actual URL
define('UPLOAD_DIR', __DIR__ . '/../../uploads/');
define('UPLOAD_URL', APP_URL . '/uploads/');

// Development mode - set to false in production
define('DEBUG_MODE', true); // Set to false in production

// Security settings
define('JWT_SECRET', 'your-secret-key-change-this-in-production'); // Change this to a random string
define('JWT_EXPIRY', 86400); // 24 hours in seconds
define('PASSWORD_RESET_EXPIRY', 3600); // 1 hour in seconds
define('EMAIL_VERIFICATION_EXPIRY', 86400); // 24 hours in seconds

// File upload settings
define('MAX_FILE_SIZE', 5242880); // 5MB in bytes
define('ALLOWED_IMAGE_TYPES', ['image/jpeg', 'image/png', 'image/gif', 'image/webp']);

/**
 * Get database connection
 * @return PDO
 */
function getDBConnection() {
    static $pdo = null;
    
    if ($pdo === null) {
        try {
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];
            
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            // Load logger if available
            if (file_exists(__DIR__ . '/../utils/logger.php')) {
                require_once __DIR__ . '/../utils/logger.php';
                logException($e, [
                    'action' => 'database_connection',
                    'host' => DB_HOST,
                    'database' => DB_NAME
                ]);
            } else {
                error_log("Database connection failed: " . $e->getMessage());
            }
            
            http_response_code(500);
            $response = [
                'success' => false,
                'message' => 'Database connection failed'
            ];
            
            // Include detailed error in debug mode
            if (defined('DEBUG_MODE') && DEBUG_MODE) {
                $response['debug'] = [
                    'error' => $e->getMessage(),
                    'code' => $e->getCode(),
                    'host' => DB_HOST,
                    'database' => DB_NAME
                ];
            }
            
            echo json_encode($response);
            exit;
        }
    }
    
    return $pdo;
}

/**
 * Create upload directory if it doesn't exist
 */
function ensureUploadDirectory() {
    if (!file_exists(UPLOAD_DIR)) {
        mkdir(UPLOAD_DIR, 0755, true);
    }
    if (!file_exists(UPLOAD_DIR . 'profiles/')) {
        mkdir(UPLOAD_DIR . 'profiles/', 0755, true);
    }
}

// Initialize upload directory
ensureUploadDirectory();

