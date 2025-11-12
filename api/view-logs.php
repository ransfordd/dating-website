<?php
/**
 * View Logs (Development Only)
 * 
 * WARNING: Remove or protect this file in production!
 * This file allows viewing application logs for debugging.
 */

// Simple password protection (change this!)
$LOG_VIEWER_PASSWORD = 'oceanlove123'; // CHANGE THIS!

// Check if password is provided
$password = $_GET['password'] ?? '';

if ($password !== $LOG_VIEWER_PASSWORD) {
    die('
    <!DOCTYPE html>
    <html>
    <head>
        <title>Log Viewer - Access Required</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
            input { padding: 10px; width: 200px; margin: 10px 0; }
            button { padding: 10px 20px; background: #0066cc; color: white; border: none; cursor: pointer; }
        </style>
    </head>
    <body>
        <h2>Log Viewer Access</h2>
        <p>Enter password to view logs:</p>
        <form method="GET">
            <input type="password" name="password" placeholder="Password" required>
            <br>
            <button type="submit">View Logs</button>
        </form>
    </body>
    </html>
    ');
}

// Define log files
$logDir = __DIR__ . '/../logs/';
$appLog = $logDir . 'app.log';
$errorLog = $logDir . 'errors.log';

// Get log type
$type = $_GET['type'] ?? 'all';

?>
<!DOCTYPE html>
<html>
<head>
    <title>Ocean Love - Log Viewer</title>
    <style>
        body {
            font-family: 'Courier New', monospace;
            background: #1a1a2e;
            color: #e0e0e0;
            padding: 20px;
            margin: 0;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        h1 {
            color: #4a9eff;
        }
        .tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
        }
        .tab {
            padding: 10px 20px;
            background: #16213e;
            border: 1px solid #4a9eff;
            color: #e0e0e0;
            cursor: pointer;
            text-decoration: none;
        }
        .tab.active {
            background: #4a9eff;
            color: white;
        }
        .log-container {
            background: #0f1419;
            border: 1px solid #333;
            padding: 20px;
            border-radius: 5px;
            max-height: 600px;
            overflow-y: auto;
        }
        .log-entry {
            margin-bottom: 10px;
            padding: 5px;
            border-left: 3px solid #333;
            padding-left: 10px;
        }
        .log-entry.error {
            border-left-color: #ff4444;
            color: #ff8888;
        }
        .log-entry.warning {
            border-left-color: #ffaa00;
            color: #ffcc88;
        }
        .log-entry.info {
            border-left-color: #4a9eff;
            color: #88ccff;
        }
        .timestamp {
            color: #888;
            margin-right: 10px;
        }
        .level {
            font-weight: bold;
            margin-right: 10px;
        }
        .refresh-btn {
            padding: 10px 20px;
            background: #4a9eff;
            color: white;
            border: none;
            cursor: pointer;
            margin-bottom: 20px;
        }
        .clear-btn {
            padding: 10px 20px;
            background: #ff4444;
            color: white;
            border: none;
            cursor: pointer;
            margin-bottom: 20px;
            margin-left: 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🌊 Ocean Love - Log Viewer</h1>
        
        <div>
            <button class="refresh-btn" onclick="location.reload()">🔄 Refresh</button>
            <button class="clear-btn" onclick="if(confirm('Clear logs?')) { window.location.href='?password=<?php echo $password; ?>&type=<?php echo $type; ?>&clear=1'; }">🗑️ Clear Logs</button>
        </div>
        
        <div class="tabs">
            <a href="?password=<?php echo $password; ?>&type=all" class="tab <?php echo $type === 'all' ? 'active' : ''; ?>">All Logs</a>
            <a href="?password=<?php echo $password; ?>&type=errors" class="tab <?php echo $type === 'errors' ? 'active' : ''; ?>">Errors Only</a>
        </div>
        
        <div class="log-container">
            <?php
            // Handle clear request
            if (isset($_GET['clear']) && $_GET['clear'] == '1') {
                if (file_exists($appLog)) file_put_contents($appLog, '');
                if (file_exists($errorLog)) file_put_contents($errorLog, '');
                echo '<div class="log-entry info">Logs cleared!</div>';
            }
            
            // Read and display logs
            $logFile = ($type === 'errors' && file_exists($errorLog)) ? $errorLog : $appLog;
            
            if (file_exists($logFile)) {
                $lines = file($logFile);
                $lines = array_reverse($lines); // Show newest first
                
                foreach ($lines as $line) {
                    if (empty(trim($line))) continue;
                    
                    $class = 'info';
                    if (preg_match('/\[error\]/i', $line)) $class = 'error';
                    elseif (preg_match('/\[warning\]/i', $line)) $class = 'warning';
                    
                    echo '<div class="log-entry ' . $class . '">' . htmlspecialchars($line) . '</div>';
                }
                
                if (empty($lines)) {
                    echo '<div class="log-entry info">No log entries yet.</div>';
                }
            } else {
                echo '<div class="log-entry warning">Log file not found. Logs will appear here once errors occur.</div>';
            }
            ?>
        </div>
    </div>
    
    <script>
        // Auto-refresh every 5 seconds
        setTimeout(function() {
            location.reload();
        }, 5000);
    </script>
</body>
</html>


