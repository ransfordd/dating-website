<?php
/**
 * Login Endpoint
 * POST /api/auth/login.php
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/logger.php';
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../utils/auth.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed', 405);
}

// Get request data
$input = json_decode(file_get_contents('php://input'), true);

// Validate required fields
$required = ['email', 'password'];
$missing = validateRequired($input, $required);
if ($missing) {
    sendError('Missing required fields: ' . implode(', ', $missing), 400);
}

$email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
$password = $input['password'];

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendError('Invalid email format', 400);
}

try {
    $pdo = getDBConnection();
    
    // Get user by email
    $stmt = $pdo->prepare("SELECT id, email, password_hash, full_name, age, gender, email_verified, account_status FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    // Check if user exists and password is correct
    if (!$user || !verifyPassword($password, $user['password_hash'])) {
        sendError('Invalid email or password', 401);
    }
    
    // Check account status
    if ($user['account_status'] !== 'active') {
        sendError('Account is ' . $user['account_status'], 403);
    }
    
    // Update last login
    $updateStmt = $pdo->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
    $updateStmt->execute([$user['id']]);
    
    // Generate token
    $token = generateToken($user['id']);
    
    // Store session in database (optional, for server-side session management)
    $expiresAt = date('Y-m-d H:i:s', time() + JWT_EXPIRY);
    $sessionStmt = $pdo->prepare("INSERT INTO user_sessions (user_id, token, ip_address, user_agent, expires_at) VALUES (?, ?, ?, ?, ?)");
    $sessionStmt->execute([
        $user['id'],
        $token,
        $_SERVER['REMOTE_ADDR'] ?? null,
        $_SERVER['HTTP_USER_AGENT'] ?? null,
        $expiresAt
    ]);
    
    // Return success response
    sendSuccess([
        'user' => [
            'id' => $user['id'],
            'email' => $user['email'],
            'name' => $user['full_name'],
            'age' => $user['age'],
            'gender' => $user['gender'],
            'email_verified' => (bool)$user['email_verified']
        ],
        'token' => $token,
        'expiresIn' => JWT_EXPIRY
    ], 'Login successful');
    
} catch (PDOException $e) {
    logException($e, ['action' => 'login', 'email' => $email ?? 'unknown']);
    sendError('Login failed. Please try again.', 500, null, $e);
} catch (Exception $e) {
    logException($e, ['action' => 'login', 'email' => $email ?? 'unknown']);
    sendError('An error occurred', 500, null, $e);
}

