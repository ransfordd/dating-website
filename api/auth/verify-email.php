<?php
/**
 * Email Verification Endpoint
 * POST /api/auth/verify-email.php
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../utils/auth.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed', 405);
}

// Get request data
$input = json_decode(file_get_contents('php://input'), true);
$token = $input['token'] ?? '';

if (empty($token)) {
    sendError('Verification token is required', 400);
}

try {
    $pdo = getDBConnection();
    
    // Find user by verification token
    $stmt = $pdo->prepare("SELECT id, email FROM users WHERE email_verification_token = ? AND email_verified = 0");
    $stmt->execute([$token]);
    $user = $stmt->fetch();
    
    if (!$user) {
        sendError('Invalid or expired verification token', 400);
    }
    
    // Update user as verified
    $updateStmt = $pdo->prepare("UPDATE users SET email_verified = 1, email_verification_token = NULL WHERE id = ?");
    $updateStmt->execute([$user['id']]);
    
    sendSuccess([
        'user' => [
            'id' => $user['id'],
            'email' => $user['email'],
            'email_verified' => true
        ]
    ], 'Email verified successfully');
    
} catch (PDOException $e) {
    error_log("Email verification error: " . $e->getMessage());
    sendError('Verification failed. Please try again.', 500);
}


