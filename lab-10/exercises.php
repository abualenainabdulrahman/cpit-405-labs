<?php
// Name: YOUR NAME | Student ID: YOUR ID
declare(strict_types=1);

function power(float $base, int $exponent): float
{
    if ($base === 0.0 && $exponent < 0) {
        throw new DomainException('Zero cannot be raised to a negative exponent.');
    }

    $factor = $exponent < 0 ? 1 / $base : $base;
    $result = 1.0;
    while ($exponent !== 0) {
        if ($exponent % 2 !== 0) {
            $result *= $factor;
        }
        $exponent = intdiv($exponent, 2);
        $factor *= $factor;
    }
    return $result;
}

class Person
{
    public function __construct(private string $name) {}

    public function getName(): string
    {
        return $this->name;
    }

    public function speak(): string
    {
        return 'Hello, I am ' . $this->name . '.';
    }
}

class Professor extends Person
{
    public function __construct(string $name, private float $salary)
    {
        parent::__construct($name);
    }

    public function teach(): string
    {
        return $this->getName() . ' teaches Internet Applications.';
    }
}
