<?php
/**
 * Logout Endpoint
 * POST /api/auth/logout.php
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../utils/auth.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed', 405);
}

try {
    $user = getCurrentUser();
    
    if ($user) {
        // Get token from header
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
        $token = '';
        
        if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            $token = $matches[1];
        } else {
            $token = $authHeader;
        }
        
        // Delete session from database
        if ($token) {
            $pdo = getDBConnection();
            $stmt = $pdo->prepare("DELETE FROM user_sessions WHERE token = ?");
            $stmt->execute([$token]);
        }
    }
    
    sendSuccess(null, 'Logged out successfully');
    
} catch (Exception $e) {
    error_log("Logout error: " . $e->getMessage());
    sendSuccess(null, 'Logged out successfully'); // Always return success for logout
}


