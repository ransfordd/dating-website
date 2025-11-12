<?php
/**
 * Logger Utility
 * Handles application logging
 */

// Define log directory (relative to this file)
define('LOG_DIR', __DIR__ . '/../../logs/');
define('LOG_FILE', LOG_DIR . 'app.log');
define('ERROR_LOG_FILE', LOG_DIR . 'errors.log');

// Create log directory if it doesn't exist
if (!file_exists(LOG_DIR)) {
    @mkdir(LOG_DIR, 0755, true);
}

// Ensure log files exist (create empty files if they don't)
if (!file_exists(LOG_FILE)) {
    @file_put_contents(LOG_FILE, '');
    @chmod(LOG_FILE, 0666);
}
if (!file_exists(ERROR_LOG_FILE)) {
    @file_put_contents(ERROR_LOG_FILE, '');
    @chmod(ERROR_LOG_FILE, 0666);
}

/**
 * Write log entry
 * @param string $message
 * @param string $level (info, warning, error, debug)
 * @param array $context Additional context data
 */
function writeLog($message, $level = 'info', $context = []) {
    $timestamp = date('Y-m-d H:i:s');
    $contextStr = !empty($context) ? ' | Context: ' . json_encode($context) : '';
    $logEntry = "[{$timestamp}] [{$level}] {$message}{$contextStr}" . PHP_EOL;
    
    // Write to main log file
    $result = @file_put_contents(LOG_FILE, $logEntry, FILE_APPEND | LOCK_EX);
    
    // If writing failed, try PHP error_log as fallback
    if ($result === false) {
        error_log("Logger: Failed to write to " . LOG_FILE . " - " . $message);
    }
    
    // Write errors to separate error log
    if ($level === 'error') {
        $errorResult = @file_put_contents(ERROR_LOG_FILE, $logEntry, FILE_APPEND | LOCK_EX);
        if ($errorResult === false) {
            error_log("Logger: Failed to write to " . ERROR_LOG_FILE . " - " . $message);
        }
    }
}

/**
 * Log info message
 */
function logInfo($message, $context = []) {
    writeLog($message, 'info', $context);
}

/**
 * Log warning message
 */
function logWarning($message, $context = []) {
    writeLog($message, 'warning', $context);
}

/**
 * Log error message
 */
function logError($message, $context = []) {
    writeLog($message, 'error', $context);
}

/**
 * Log debug message
 */
function logDebug($message, $context = []) {
    writeLog($message, 'debug', $context);
}

/**
 * Log exception with full stack trace
 */
function logException($exception, $context = []) {
    $message = get_class($exception) . ': ' . $exception->getMessage();
    $trace = $exception->getTraceAsString();
    $context['trace'] = $trace;
    $context['file'] = $exception->getFile();
    $context['line'] = $exception->getLine();
    logError($message, $context);
}

