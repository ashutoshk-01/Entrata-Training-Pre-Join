<?php

namespace Tests;

use App\Item;
use App\ShoppingCart;
use PHPUnit\Framework\TestCase;
use InvalidArgumentException;
use RuntimeException;

class ShoppingCartTest extends TestCase
{
    private ShoppingCart $cart;

    protected function setUp(): void
    {
        $this->cart = new ShoppingCart();
    }

    public function testCartIsInitiallyEmpty(): void
    {
        $this->assertEmpty($this->cart->getItems());
        $this->assertEquals(0, $this->cart->getTotalQuantity());
        $this->assertEquals(0.0, $this->cart->getTotalPrice());
    }

    public function testCanAddItemToCart(): void
    {
        $item = new Item('ITEM1', 'Laptop', 1000.00, 1);
        $this->cart->addItem($item);

        $this->assertCount(1, $this->cart->getItems());
        $this->assertEquals(1, $this->cart->getTotalQuantity());
        $this->assertEquals(1000.00, $this->cart->getTotalPrice());
    }

    public function testCanAddMultipleQuantitiesOfSameItem(): void
    {
        $item1 = new Item('ITEM1', 'Laptop', 1000.00, 1);
        $item2 = new Item('ITEM1', 'Laptop', 1000.00, 2);

        $this->cart->addItem($item1);
        $this->cart->addItem($item2);

        $this->assertCount(1, $this->cart->getItems(), 'Cart should only have 1 unique item ID');
        $this->assertEquals(3, $this->cart->getTotalQuantity());
        $this->assertEquals(3000.00, $this->cart->getTotalPrice());
    }

    public function testCanRemoveItemFromCart(): void
    {
        $item = new Item('ITEM1', 'Laptop', 1000.00, 1);
        $this->cart->addItem($item);
        
        $this->cart->removeItem('ITEM1');

        $this->assertEmpty($this->cart->getItems());
    }

    public function testExceptionIsThrownWhenRemovingNonExistentItem(): void
    {
        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('Item does not exist in the cart.');

        $this->cart->removeItem('NOT_HERE');
    }

    public function testExceptionIsThrownWhenAddingItemWithNegativePrice(): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Item price cannot be negative.');

        $item = new Item('ITEM2', 'Faulty Item', -50.00, 1);
        $this->cart->addItem($item);
    }

    /**
     * @dataProvider multipleItemsProvider
     */
    public function testTotalCalculationsWithMultipleItems(array $items, int $expectedQuantity, float $expectedPrice): void
    {
        foreach ($items as $item) {
            $this->cart->addItem($item);
        }

        $this->assertEquals($expectedQuantity, $this->cart->getTotalQuantity());
        $this->assertEquals($expectedPrice, $this->cart->getTotalPrice());
    }

    public function multipleItemsProvider(): array
    {
        return [
            'Two different items' => [
                [
                    new Item('1', 'Book', 10.0, 2),
                    new Item('2', 'Pen', 2.5, 4)
                ],
                6,
                30.0
            ],
            'Three items with one duplicate ID' => [
                [
                    new Item('1', 'Apple', 1.0, 5),
                    new Item('2', 'Banana', 0.5, 10),
                    new Item('1', 'Apple', 1.0, 5)
                ],
                20,
                15.0
            ]
        ];
    }
}
