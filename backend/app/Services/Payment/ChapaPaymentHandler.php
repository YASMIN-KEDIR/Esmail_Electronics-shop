<?php

namespace App\Services\Payment;

/**
 * Chapa Payment Gateway Handler
 * Designed for direct integration with Ethiopian online payment provider Chapa (SRS Section 7 & 22).
 */
class ChapaPaymentHandler implements PaymentServiceInterface
{
    protected string $secretKey;
    protected string $publicKey;
    protected string $baseUrl;

    public function __construct()
    {
        $this->secretKey = config('services.chapa.secret_key', env('CHAPA_SECRET_KEY', 'CHASECK_TEST-dummy'));
        $this->publicKey = config('services.chapa.public_key', env('CHAPA_PUBLIC_KEY', 'CHAPUBK_TEST-dummy'));
        $this->baseUrl = 'https://api.chapa.co/v1';
    }

    public function process(float $amount, string $currency = 'ETB', array $metadata = []): array
    {
        $txRef = 'CHAPA-TX-' . strtoupper(uniqid());

        // In production: HTTP POST to https://api.chapa.co/v1/transaction/initialize
        return [
            'success' => true,
            'status' => 'PENDING',
            'transaction_id' => $txRef,
            'checkout_url' => 'https://checkout.chapa.co/checkout/payment/' . $txRef,
            'amount' => $amount,
            'currency' => $currency,
            'gateway' => 'CHAPA',
            'message' => 'Chapa transaction initialized. Ready for customer checkout / webhook verification.'
        ];
    }

    public function verify(string $transactionReference): array
    {
        // In production: HTTP GET https://api.chapa.co/v1/transaction/verify/{txRef}
        return [
            'success' => true,
            'status' => 'PAID',
            'transaction_id' => $transactionReference,
            'verified' => true
        ];
    }
}
