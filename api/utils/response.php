<?php
/**
 * Response Helper Functions
 */

require_once __DIR__ . '/logger.php';

/**
 * Send JSON response
 * @param mixed $data
 * @param int $statusCode
 */
function sendJSON($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

/**
 * Send success response
 * @param mixed $data
 * @param string $message
 * @param int $statusCode
 */
function sendSuccess($data = null, $message = 'Success', $statusCode = 200) {
    sendJSON([
        'success' => true,
        'message' => $message,
        'data' => $data
    ], $statusCode);
}

/**
 * Send error response
 * @param string $message
 * @param int $statusCode
 * @param mixed $errors
 * @param Exception|null $exception For detailed error info in debug mode
 */
function sendError($message = 'An error occurred', $statusCode = 400, $errors = null, $exception = null) {
    $response = [
        'success' => false,
        'message' => $message
    ];
    
    if ($errors !== null) {
        $response['errors'] = $errors;
    }
    
    // In debug mode, include detailed error information
    if (defined('DEBUG_MODE') && DEBUG_MODE && $exception !== null) {
        $response['debug'] = [
            'error' => get_class($exception),
            'message' => $exception->getMessage(),
            'file' => $exception->getFile(),
            'line' => $exception->getLine(),
            'trace' => explode("\n", $exception->getTraceAsString())
        ];
    }
    
    // Log the error (always log, even validation errors)
    try {
        if (function_exists('logException') && $exception !== null) {
            logException($exception, ['endpoint' => $_SERVER['REQUEST_URI'] ?? 'unknown', 'status_code' => $statusCode]);
        } elseif (function_exists('logError')) {
            logError($message, [
                'status_code' => $statusCode, 
                'endpoint' => $_SERVER['REQUEST_URI'] ?? 'unknown',
                'errors' => $errors
            ]);
        }
    } catch (Exception $e) {
        // If logging fails, at least try PHP error_log
        error_log("Failed to log error: " . $e->getMessage());
        error_log("Original error: " . $message);
    }
    
    sendJSON($response, $statusCode);
}

/**
 * Validate required fields
 * @param array $data
 * @param array $required
 * @return array|false Array of missing fields or false if all present
 */
function validateRequired($data, $required) {
    $missing = [];
    foreach ($required as $field) {
        if (!isset($data[$field]) || empty($data[$field])) {
            $missing[] = $field;
        }
    }
    return empty($missing) ? false : $missing;
}

