<?php
/**
 * Delete Photo Endpoint
 * DELETE /api/profile/delete-photo.php?id=:id
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../utils/auth.php';

// Only allow DELETE requests
if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    sendError('Method not allowed', 405);
}

try {
    $user = requireAuth();
    $pdo = getDBConnection();
    
    $photoId = $_GET['id'] ?? null;
    
    if (!$photoId) {
        sendError('Photo ID is required', 400);
    }
    
    // Get photo info
    $stmt = $pdo->prepare("SELECT id, user_id, photo_path, is_primary FROM user_photos WHERE id = ? AND user_id = ?");
    $stmt->execute([$photoId, $user['id']]);
    $photo = $stmt->fetch();
    
    if (!$photo) {
        sendError('Photo not found', 404);
    }
    
    // Delete file from filesystem
    if (file_exists($photo['photo_path'])) {
        unlink($photo['photo_path']);
    }
    
    // Delete from database
    $deleteStmt = $pdo->prepare("DELETE FROM user_photos WHERE id = ?");
    $deleteStmt->execute([$photoId]);
    
    // If it was primary, set another photo as primary
    if ($photo['is_primary']) {
        $newPrimaryStmt = $pdo->prepare("SELECT id FROM user_photos WHERE user_id = ? ORDER BY photo_order ASC LIMIT 1");
        $newPrimaryStmt->execute([$user['id']]);
        $newPrimary = $newPrimaryStmt->fetch();
        
        if ($newPrimary) {
            $updateStmt = $pdo->prepare("UPDATE user_photos SET is_primary = 1 WHERE id = ?");
            $updateStmt->execute([$newPrimary['id']]);
        }
    }
    
    sendSuccess(null, 'Photo deleted successfully');
    
} catch (Exception $e) {
    error_log("Delete photo error: " . $e->getMessage());
    sendError('Failed to delete photo', 500);
}


