<?php

namespace App\Services\Payment;

interface PaymentServiceInterface
{
    /**
     * Process payment transaction.
     */
    public function process(float $amount, string $currency, array $metadata = []): array;

    /**
     * Verify payment status with gateway if applicable.
     */
    public function verify(string $transactionReference): array;
}
