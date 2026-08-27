<?php

namespace App\Services\Inventory;

interface InventoryServiceInterface
{
    /**
     * Check product availability.
     */
    public function checkAvailability(int $productId, int $quantity): bool;

    /**
     * Deduct stock for a completed repair or sale.
     */
    public function consumeStock(int $productId, int $quantity, string $reference): bool;

    /**
     * Release reserved stock back to available pool.
     */
    public function releaseStock(int $productId, int $quantity, string $reference): bool;

    /**
     * Get real-time stock quantity.
     */
    public function getStock(int $productId): int;
}
