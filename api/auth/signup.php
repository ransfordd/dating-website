<?php
/**
 * Signup Endpoint
 * POST /api/auth/signup.php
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
$required = ['fullName', 'email', 'password', 'age', 'gender'];
$missing = validateRequired($input, $required);
if ($missing) {
    sendError('Missing required fields: ' . implode(', ', $missing), 400);
}

$fullName = trim($input['fullName']);
$email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
$password = $input['password'];
$age = (int)$input['age'];
$gender = $input['gender'];

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendError('Invalid email format', 400);
}

// Validate age
if ($age < 18 || $age > 100) {
    sendError('Age must be between 18 and 100', 400);
}

// Validate gender
if (!in_array($gender, ['male', 'female', 'other'])) {
    sendError('Invalid gender', 400);
}

// Validate password strength
if (strlen($password) < 8) {
    sendError('Password must be at least 8 characters', 400);
}

try {
    $pdo = getDBConnection();
    
    // Check if email already exists
    $checkStmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $checkStmt->execute([$email]);
    if ($checkStmt->fetch()) {
        sendError('Email already registered', 409);
    }
    
    // Hash password
    $passwordHash = hashPassword($password);
    
    // Generate email verification token
    $verificationToken = generateRandomToken();
    
    // Start transaction
    $pdo->beginTransaction();
    
    try {
        // Insert user
        $stmt = $pdo->prepare("
            INSERT INTO users (email, password_hash, full_name, age, gender, email_verification_token) 
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$email, $passwordHash, $fullName, $age, $gender, $verificationToken]);
        $userId = $pdo->lastInsertId();
        
        // Create default profile
        $profileStmt = $pdo->prepare("
            INSERT INTO user_profiles (user_id) 
            VALUES (?)
        ");
        $profileStmt->execute([$userId]);
        
        // Commit transaction
        $pdo->commit();
        
        // Generate token for immediate login
        $token = generateToken($userId);
        
        // Store session
        $expiresAt = date('Y-m-d H:i:s', time() + JWT_EXPIRY);
        $sessionStmt = $pdo->prepare("INSERT INTO user_sessions (user_id, token, ip_address, user_agent, expires_at) VALUES (?, ?, ?, ?, ?)");
        $sessionStmt->execute([
            $userId,
            $token,
            $_SERVER['REMOTE_ADDR'] ?? null,
            $_SERVER['HTTP_USER_AGENT'] ?? null,
            $expiresAt
        ]);
        
        // TODO: Send verification email (implement email service)
        // For now, we'll just return the token in development
        
        // Return success response
        sendSuccess([
            'user' => [
                'id' => $userId,
                'email' => $email,
                'name' => $fullName,
                'age' => $age,
                'gender' => $gender,
                'email_verified' => false
            ],
            'token' => $token,
            'expiresIn' => JWT_EXPIRY,
            'requiresVerification' => true,
            'verificationToken' => $verificationToken // Remove in production, send via email instead
        ], 'Account created successfully', 201);
        
    } catch (Exception $e) {
        $pdo->rollBack();
        throw $e;
    }
    
} catch (PDOException $e) {
    logException($e, [
        'action' => 'signup',
        'email' => $email ?? 'unknown',
        'endpoint' => '/api/auth/signup.php'
    ]);
    sendError('Signup failed. Please try again.', 500, null, $e);
} catch (Exception $e) {
    logException($e, [
        'action' => 'signup',
        'email' => $email ?? 'unknown',
        'endpoint' => '/api/auth/signup.php'
    ]);
    sendError('An error occurred', 500, null, $e);
}

