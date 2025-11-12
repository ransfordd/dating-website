<?php
/**
 * Upload Photo Endpoint
 * POST /api/profile/upload-photo.php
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
    $user = requireAuth();
    $pdo = getDBConnection();
    
    // Check if file was uploaded
    if (!isset($_FILES['photo']) || $_FILES['photo']['error'] !== UPLOAD_ERR_OK) {
        sendError('No file uploaded or upload error', 400);
    }
    
    $file = $_FILES['photo'];
    
    // Validate file size
    if ($file['size'] > MAX_FILE_SIZE) {
        sendError('File size exceeds maximum allowed size (5MB)', 400);
    }
    
    // Validate file type
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mimeType = finfo_file($finfo, $file['tmp_name']);
    finfo_close($finfo);
    
    if (!in_array($mimeType, ALLOWED_IMAGE_TYPES)) {
        sendError('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed', 400);
    }
    
    // Check photo count limit
    $countStmt = $pdo->prepare("SELECT COUNT(*) as count FROM user_photos WHERE user_id = ?");
    $countStmt->execute([$user['id']]);
    $count = $countStmt->fetch()['count'];
    
    if ($count >= 6) {
        sendError('Maximum 6 photos allowed', 400);
    }
    
    // Generate unique filename
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = uniqid('photo_', true) . '.' . $extension;
    $uploadPath = UPLOAD_DIR . 'profiles/' . $filename;
    
    // Move uploaded file
    if (!move_uploaded_file($file['tmp_name'], $uploadPath)) {
        sendError('Failed to save file', 500);
    }
    
    // Get next photo order
    $orderStmt = $pdo->prepare("SELECT COALESCE(MAX(photo_order), 0) + 1 as next_order FROM user_photos WHERE user_id = ?");
    $orderStmt->execute([$user['id']]);
    $nextOrder = $orderStmt->fetch()['next_order'];
    
    // Set as primary if it's the first photo
    $isPrimary = ($count == 0) ? 1 : 0;
    
    // If this is set as primary, unset others
    if ($isPrimary) {
        $unsetStmt = $pdo->prepare("UPDATE user_photos SET is_primary = 0 WHERE user_id = ?");
        $unsetStmt->execute([$user['id']]);
    }
    
    // Insert photo record
    $photoUrl = UPLOAD_URL . 'profiles/' . $filename;
    $insertStmt = $pdo->prepare("
        INSERT INTO user_photos (user_id, photo_path, photo_url, is_primary, photo_order) 
        VALUES (?, ?, ?, ?, ?)
    ");
    $insertStmt->execute([$user['id'], $uploadPath, $photoUrl, $isPrimary, $nextOrder]);
    $photoId = $pdo->lastInsertId();
    
    sendSuccess([
        'id' => $photoId,
        'photo_url' => $photoUrl,
        'is_primary' => (bool)$isPrimary,
        'photo_order' => $nextOrder
    ], 'Photo uploaded successfully', 201);
    
} catch (Exception $e) {
    error_log("Upload photo error: " . $e->getMessage());
    sendError('Failed to upload photo', 500);
}


