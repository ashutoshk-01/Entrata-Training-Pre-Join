<?php

namespace App;

use InvalidArgumentException;
use RuntimeException;

class ShoppingCart
{
    /** @var Item[] */
    private array $items = [];

    public function addItem(Item $item): void
    {
        if ($item->price < 0) {
            throw new InvalidArgumentException("Item price cannot be negative.");
        }

        if (isset($this->items[$item->id])) {
            $this->items[$item->id]->quantity += $item->quantity;
        } else {
            $this->items[$item->id] = clone $item;
        }
    }

    public function removeItem(string $itemId): void
    {
        if (!isset($this->items[$itemId])) {
            throw new RuntimeException("Item does not exist in the cart.");
        }

        unset($this->items[$itemId]);
    }

    public function getTotalQuantity(): int
    {
        $total = 0;
        foreach ($this->items as $item) {
            $total += $item->quantity;
        }
        return $total;
    }

    public function getTotalPrice(): float
    {
        $total = 0.0;
        foreach ($this->items as $item) {
            $total += ($item->price * $item->quantity);
        }
        return $total;
    }

    public function getItems(): array
    {
        return $this->items;
    }
    
    public function emptyCart(): void
    {
        $this->items = [];
    }
}
