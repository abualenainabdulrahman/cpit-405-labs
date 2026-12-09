<?php
// Name: YOUR NAME | Student ID: YOUR ID
require __DIR__ . '/exercises.php';

$professor = new Professor('Dr. Ali', 10000.00);
$lines = [
    '2^10 = ' . power(2, 10),
    '2^-3 = ' . power(2, -3),
    $professor->speak(),
    $professor->teach(),
];
?>
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Lab 10</title></head><body>
<h1>PHP and MariaDB</h1>
<ul><?php foreach ($lines as $line): ?><li><?= htmlspecialchars($line, ENT_QUOTES, 'UTF-8') ?></li><?php endforeach; ?></ul>
<p><a href="databases.php">List MariaDB databases</a></p>
</body></html>
