<?php
/**
 * Reset Password Endpoint
 * POST /api/auth/reset-password.php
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
$password = $input['password'] ?? '';

if (empty($token) || empty($password)) {
    sendError('Token and password are required', 400);
}

if (strlen($password) < 8) {
    sendError('Password must be at least 8 characters', 400);
}

try {
    $pdo = getDBConnection();
    
    // Find valid reset token
    $stmt = $pdo->prepare("
        SELECT pr.user_id, u.email 
        FROM password_resets pr
        JOIN users u ON pr.user_id = u.id
        WHERE pr.token = ? 
        AND pr.used = 0 
        AND pr.expires_at > NOW()
        AND u.account_status = 'active'
    ");
    $stmt->execute([$token]);
    $reset = $stmt->fetch();
    
    if (!$reset) {
        sendError('Invalid or expired reset token', 400);
    }
    
    // Hash new password
    $passwordHash = hashPassword($password);
    
    // Update password
    $updateStmt = $pdo->prepare("UPDATE users SET password_hash = ? WHERE id = ?");
    $updateStmt->execute([$passwordHash, $reset['user_id']]);
    
    // Mark token as used
    $markUsedStmt = $pdo->prepare("UPDATE password_resets SET used = 1 WHERE token = ?");
    $markUsedStmt->execute([$token]);
    
    sendSuccess(null, 'Password reset successfully');
    
} catch (PDOException $e) {
    error_log("Reset password error: " . $e->getMessage());
    sendError('Password reset failed. Please try again.', 500);
}


