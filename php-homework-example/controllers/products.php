<?php
declare(strict_types=1);
require __DIR__ . '/../models/products.php';
header('Content-Type: application/json; charset=utf-8');

$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
if ($id === false) {
    http_response_code(400);
    echo json_encode(['error' => 'Enter a positive product ID.']);
    exit;
}

try {
    $data = products($id);
    if ($id !== null && !$data) {
        http_response_code(404);
        echo json_encode(['error' => 'Product not found.']);
        exit;
    }
    echo json_encode($data, JSON_THROW_ON_ERROR);
} catch (PDOException $error) {
    http_response_code(503);
    echo json_encode(['error' => 'The catalog database is unavailable.']);
}
