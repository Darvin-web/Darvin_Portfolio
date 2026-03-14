<?php
require_once 'config.php';

// Check connection
if (isset($pdo)) {
    echo "Database connected!<br>";
    
    // Check if table exists
    $stmt = $pdo->query("SHOW TABLES LIKE 'messages'");
    if ($stmt->rowCount() > 0) {
        echo "Table 'messages' exists!<br>";
        
        // Check data
        $count = $pdo->query("SELECT COUNT(*) FROM messages")->fetchColumn();
        echo "Total messages: $count<br>";
        
        // Show last 5 messages
        $msgs = $pdo->query("SELECT * FROM messages ORDER BY id DESC LIMIT 5")->fetchAll();
        echo "<pre>";
        print_r($msgs);
        echo "</pre>";
    } else {
        echo "Table 'messages' does NOT exist!<br>";
    }
} else {
    echo "Database NOT connected!<br>";
}
?>