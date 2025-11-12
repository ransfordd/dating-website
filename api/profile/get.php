<?php
/**
 * Get User Profile Endpoint
 * GET /api/profile/get.php
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../utils/auth.php';

// Only allow GET requests
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError('Method not allowed', 405);
}

try {
    $user = requireAuth();
    $pdo = getDBConnection();
    
    // Get user profile
    $stmt = $pdo->prepare("
        SELECT u.id, u.email, u.full_name, u.age, u.gender, u.email_verified, u.created_at,
               up.bio, up.location, up.city, up.state, up.country, up.height, up.body_type, 
               up.religion, up.ethnicity, up.looking_for, up.age_min, up.age_max, up.location_radius
        FROM users u
        LEFT JOIN user_profiles up ON u.id = up.user_id
        WHERE u.id = ?
    ");
    $stmt->execute([$user['id']]);
    $profile = $stmt->fetch();
    
    if (!$profile) {
        sendError('Profile not found', 404);
    }
    
    // Get photos
    $photosStmt = $pdo->prepare("
        SELECT id, photo_path, photo_url, is_primary, photo_order 
        FROM user_photos 
        WHERE user_id = ? 
        ORDER BY is_primary DESC, photo_order ASC
    ");
    $photosStmt->execute([$user['id']]);
    $photos = $photosStmt->fetchAll();
    
    // Get interests
    $interestsStmt = $pdo->prepare("
        SELECT i.id, i.name, i.category
        FROM user_interests ui
        JOIN interests i ON ui.interest_id = i.id
        WHERE ui.user_id = ?
        ORDER BY i.name
    ");
    $interestsStmt->execute([$user['id']]);
    $interests = $interestsStmt->fetchAll();
    
    $profile['photos'] = $photos;
    $profile['interests'] = $interests;
    
    sendSuccess($profile);
    
} catch (Exception $e) {
    error_log("Get profile error: " . $e->getMessage());
    sendError('Failed to fetch profile', 500);
}


