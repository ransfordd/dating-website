<?php
/**
 * Test Logger - Quick test to verify logging works
 * Visit: http://localhost/ocean-love/api/test-logger.php
 */

require_once __DIR__ . '/utils/logger.php';

// Test logging
logInfo('Test info message', ['test' => true]);
logWarning('Test warning message', ['test' => true]);
logError('Test error message', ['test' => true]);

// Test exception logging
try {
    throw new Exception('Test exception');
} catch (Exception $e) {
    logException($e, ['test' => true]);
}

echo "<h1>Logger Test</h1>";
echo "<p>✅ Logging test completed!</p>";
echo "<p>Check these files:</p>";
echo "<ul>";
echo "<li><strong>logs/app.log</strong> - Should contain all log entries</li>";
echo "<li><strong>logs/errors.log</strong> - Should contain error and exception</li>";
echo "</ul>";
echo "<p><a href='view-logs.php?password=oceanlove123'>View Logs</a></p>";

// Show log file contents
if (file_exists(LOG_FILE)) {
    echo "<h2>App Log Contents:</h2>";
    echo "<pre>" . htmlspecialchars(file_get_contents(LOG_FILE)) . "</pre>";
} else {
    echo "<p style='color: red;'>❌ Log file not created! Check file permissions.</p>";
}

if (file_exists(ERROR_LOG_FILE)) {
    echo "<h2>Error Log Contents:</h2>";
    echo "<pre>" . htmlspecialchars(file_get_contents(ERROR_LOG_FILE)) . "</pre>";
} else {
    echo "<p style='color: orange;'>⚠️ Error log file not created yet (will be created on first error).</p>";
}


