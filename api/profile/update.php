<?php
/**
 * Update User Profile Endpoint
 * PUT /api/profile/update.php
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../utils/auth.php';

// Only allow PUT requests
if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    sendError('Method not allowed', 405);
}

try {
    $user = requireAuth();
    $pdo = getDBConnection();
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Start transaction
    $pdo->beginTransaction();
    
    try {
        // Update user table fields
        $userUpdates = [];
        $userParams = [];
        
        if (isset($input['fullName'])) {
            $userUpdates[] = "full_name = ?";
            $userParams[] = trim($input['fullName']);
        }
        
        if (isset($input['age'])) {
            $age = (int)$input['age'];
            if ($age >= 18 && $age <= 100) {
                $userUpdates[] = "age = ?";
                $userParams[] = $age;
            }
        }
        
        if (isset($input['gender']) && in_array($input['gender'], ['male', 'female', 'other'])) {
            $userUpdates[] = "gender = ?";
            $userParams[] = $input['gender'];
        }
        
        if (!empty($userUpdates)) {
            $userParams[] = $user['id'];
            $userStmt = $pdo->prepare("UPDATE users SET " . implode(', ', $userUpdates) . " WHERE id = ?");
            $userStmt->execute($userParams);
        }
        
        // Update or insert profile
        $profileUpdates = [];
        $profileParams = [];
        
        $profileFields = ['bio', 'location', 'city', 'state', 'country', 'height', 'body_type', 'religion', 'ethnicity', 'looking_for', 'age_min', 'age_max', 'location_radius'];
        
        foreach ($profileFields as $field) {
            if (isset($input[$field])) {
                $profileUpdates[] = "$field = ?";
                $profileParams[] = $input[$field];
            }
        }
        
        if (!empty($profileUpdates)) {
            // Check if profile exists
            $checkStmt = $pdo->prepare("SELECT id FROM user_profiles WHERE user_id = ?");
            $checkStmt->execute([$user['id']]);
            
            if ($checkStmt->fetch()) {
                // Update existing profile
                $profileParams[] = $user['id'];
                $profileStmt = $pdo->prepare("UPDATE user_profiles SET " . implode(', ', $profileUpdates) . " WHERE user_id = ?");
                $profileStmt->execute($profileParams);
            } else {
                // Insert new profile
                $profileParams[] = $user['id'];
                $profileStmt = $pdo->prepare("INSERT INTO user_profiles (user_id, " . implode(', ', array_map(function($u) { return explode(' = ', $u)[0]; }, $profileUpdates)) . ") VALUES (?, " . str_repeat('?, ', count($profileUpdates) - 1) . "?)");
                $profileStmt->execute($profileParams);
            }
        }
        
        // Update interests if provided
        if (isset($input['interests']) && is_array($input['interests'])) {
            // Delete existing interests
            $deleteStmt = $pdo->prepare("DELETE FROM user_interests WHERE user_id = ?");
            $deleteStmt->execute([$user['id']]);
            
            // Insert new interests
            if (!empty($input['interests'])) {
                $interestStmt = $pdo->prepare("INSERT INTO user_interests (user_id, interest_id) VALUES (?, ?)");
                foreach ($input['interests'] as $interestId) {
                    $interestStmt->execute([$user['id'], (int)$interestId]);
                }
            }
        }
        
        $pdo->commit();
        
        sendSuccess(null, 'Profile updated successfully');
        
    } catch (Exception $e) {
        $pdo->rollBack();
        throw $e;
    }
    
} catch (Exception $e) {
    error_log("Update profile error: " . $e->getMessage());
    sendError('Failed to update profile', 500);
}


