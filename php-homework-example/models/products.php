<?php
declare(strict_types=1);

function database(): PDO
{
    return new PDO(
        getenv('DB_DSN') ?: 'mysql:host=127.0.0.1;dbname=cpit405_catalog;charset=utf8mb4',
        getenv('DB_USER') ?: 'root',
        getenv('DB_PASSWORD') ?: '',
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
}

function products(?int $id = null): array
{
    $db = database();
    $sql = 'SELECT id, name, price FROM products';
    if ($id === null) {
        return $db->query($sql . ' ORDER BY name')->fetchAll(PDO::FETCH_ASSOC);
    }
    $query = $db->prepare($sql . ' WHERE id = :id');
    $query->execute(['id' => $id]);
    return $query->fetchAll(PDO::FETCH_ASSOC);
}
