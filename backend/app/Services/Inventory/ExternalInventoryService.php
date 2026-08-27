<?php

namespace App\Services\Inventory;

/**
 * External Inventory Service Stub
 * Designed for future ERP / external warehouse inventory synchronization as specified in SRS Section 6 & 21.
 */
class ExternalInventoryService implements InventoryServiceInterface
{
    protected string $apiBaseUrl;
    protected string $apiKey;

    public function __construct()
    {
        $this->apiBaseUrl = config('services.external_inventory.url', 'https://api.external-inventory.com');
        $this->apiKey = config('services.external_inventory.key', '');
    }

    public function checkAvailability(int $productId, int $quantity): bool
    {
        // Future HTTP call to external inventory system
        return true;
    }

    public function consumeStock(int $productId, int $quantity, string $reference): bool
    {
        // Future HTTP POST /api/inventory/consume
        return true;
    }

    public function releaseStock(int $productId, int $quantity, string $reference): bool
    {
        // Future HTTP POST /api/inventory/release
        return true;
    }

    public function getStock(int $productId): int
    {
        // Future HTTP GET /api/inventory/stock/{id}
        return 100;
    }
}
