<?php
// Name: YOUR NAME | Student ID: YOUR ID
declare(strict_types=1);
header('Content-Type: text/plain; charset=utf-8');

try {
    $connection = new PDO(
        getenv('DB_DSN') ?: 'mysql:host=127.0.0.1;port=3306;charset=utf8mb4',
        getenv('DB_USER') ?: 'root',
        getenv('DB_PASSWORD') ?: '',
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    foreach ($connection->query('SHOW DATABASES')->fetchAll(PDO::FETCH_COLUMN) as $database) {
        echo $database, PHP_EOL;
    }
} catch (PDOException $error) {
    http_response_code(503);
    echo "Could not connect to MariaDB. Check PDO MySQL and DB settings.\n";
}
