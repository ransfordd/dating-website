<?php
/**
 * Forgot Password Endpoint
 * POST /api/auth/forgot-password.php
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
$email = filter_var($input['email'] ?? '', FILTER_SANITIZE_EMAIL);

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendError('Valid email is required', 400);
}

try {
    $pdo = getDBConnection();
    
    // Find user by email
    $stmt = $pdo->prepare("SELECT id, email, full_name FROM users WHERE email = ? AND account_status = 'active'");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    // Always return success (don't reveal if email exists)
    if ($user) {
        // Generate reset token
        $resetToken = generateRandomToken();
        $expiresAt = date('Y-m-d H:i:s', time() + PASSWORD_RESET_EXPIRY);
        
        // Invalidate old tokens
        $invalidateStmt = $pdo->prepare("UPDATE password_resets SET used = 1 WHERE user_id = ? AND used = 0");
        $invalidateStmt->execute([$user['id']]);
        
        // Insert new reset token
        $insertStmt = $pdo->prepare("INSERT INTO password_resets (user_id, token, expires_at) VALUES (?, ?, ?)");
        $insertStmt->execute([$user['id'], $resetToken, $expiresAt]);
        
        // TODO: Send password reset email
        // For development, you might want to return the token
        // In production, remove this and send via email only
    }
    
    sendSuccess(null, 'If the email exists, a password reset link has been sent');
    
} catch (PDOException $e) {
    error_log("Forgot password error: " . $e->getMessage());
    sendError('An error occurred', 500);
}


