<?php

namespace App\Services\Inventory;

use App\Models\Product;

class LocalInventoryService implements InventoryServiceInterface
{
    public function checkAvailability(int $productId, int $quantity): bool
    {
        $product = Product::find($productId);
        if (!$product) return false;
        return $product->stock_quantity >= $quantity;
    }

    public function consumeStock(int $productId, int $quantity, string $reference): bool
    {
        $product = Product::find($productId);
        if (!$product || $product->stock_quantity < $quantity) {
            return false;
        }

        $product->decrement('stock_quantity', $quantity);
        return true;
    }

    public function releaseStock(int $productId, int $quantity, string $reference): bool
    {
        $product = Product::find($productId);
        if (!$product) return false;

        $product->increment('stock_quantity', $quantity);
        return true;
    }

    public function getStock(int $productId): int
    {
        $product = Product::find($productId);
        return $product ? $product->stock_quantity : 0;
    }
}
