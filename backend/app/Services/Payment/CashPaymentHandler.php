<?php

namespace App\Services\Payment;

class CashPaymentHandler implements PaymentServiceInterface
{
    public function process(float $amount, string $currency = 'ETB', array $metadata = []): array
    {
        return [
            'success' => true,
            'status' => 'PAID',
            'transaction_id' => 'CASH-' . strtoupper(uniqid()),
            'amount' => $amount,
            'currency' => $currency,
            'gateway' => 'CASH',
            'message' => 'Cash received at shop front-desk counter.'
        ];
    }

    public function verify(string $transactionReference): array
    {
        return [
            'success' => true,
            'status' => 'PAID',
            'verified' => true
        ];
    }
}
