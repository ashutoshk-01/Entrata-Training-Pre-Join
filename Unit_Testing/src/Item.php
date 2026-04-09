<?php

namespace App;

class Item
{
    public function __construct(
        public string $id,
        public string $name,
        public float $price,
        public int $quantity = 1
    ) {
    }
}
