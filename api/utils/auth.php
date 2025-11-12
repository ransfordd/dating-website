<?php
/**
 * Authentication Helper Functions
 */

require_once __DIR__ . '/../config/database.php';

/**
 * Generate JWT-like token (simple version)
 * In production, use a proper JWT library like firebase/php-jwt
 * @param int $userId
 * @return string
 */
function generateToken($userId) {
    $payload = [
        'user_id' => $userId,
        'exp' => time() + JWT_EXPIRY,
        'iat' => time()
    ];
    
    // Simple base64 encoding (use proper JWT in production)
    return base64_encode(json_encode($payload));
}

/**
 * Verify token
 * @param string $token
 * @return array|false User data or false if invalid
 */
function verifyToken($token) {
    try {
        $payload = json_decode(base64_decode($token), true);
        
        if (!$payload || !isset($payload['user_id']) || !isset($payload['exp'])) {
            return false;
        }
        
        // Check if token expired
        if ($payload['exp'] < time()) {
            return false;
        }
        
        return $payload;
    } catch (Exception $e) {
        return false;
    }
}

/**
 * Get current user from token
 * @return array|false User data or false if not authenticated
 */
function getCurrentUser() {
    $headers = getallheaders();
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    
    if (empty($authHeader)) {
        return false;
    }
    
    // Extract token from "Bearer <token>"
    if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
        $token = $matches[1];
    } else {
        $token = $authHeader;
    }
    
    $payload = verifyToken($token);
    if (!$payload) {
        return false;
    }
    
    $pdo = getDBConnection();
    $stmt = $pdo->prepare("SELECT id, email, full_name, age, gender, email_verified, account_status FROM users WHERE id = ? AND account_status = 'active'");
    $stmt->execute([$payload['user_id']]);
    $user = $stmt->fetch();
    
    return $user ?: false;
}

/**
 * Require authentication
 * @return array User data
 */
function requireAuth() {
    $user = getCurrentUser();
    if (!$user) {
        sendError('Authentication required', 401);
    }
    return $user;
}

/**
 * Hash password
 * @param string $password
 * @return string
 */
function hashPassword($password) {
    return password_hash($password, PASSWORD_BCRYPT);
}

/**
 * Verify password
 * @param string $password
 * @param string $hash
 * @return bool
 */
function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

/**
 * Generate random token for email verification/password reset
 * @param int $length
 * @return string
 */
function generateRandomToken($length = 32) {
    return bin2hex(random_bytes($length / 2));
}


