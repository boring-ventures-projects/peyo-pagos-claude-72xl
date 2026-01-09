# Create an Invoice

Create an invoice for credit purchase. You can specify either a USD amount (credit_purchase_amount) or a crypto amount (credit_purchase_amount_in_crypto), but not both.

# OpenAPI definition

```json
{
  "openapi": "3.0.0",
  "info": {
    "version": "1.1.2",
    "title": "Moon Card Issuing API V1",
    "description": "Moon's API enables you to issue Visa Cards and purchase branded gift cards for your customers.\n\nWe offer a simple API for Visa cards to:\n - create cards\n - fetch a card and its associated information\n - add a balance to a card (if reloadable)\n - get the transaction history for a card\n - create and remove webhook endpoints that will receive notifications of events (e.g. card transactions, deposits)\n - add funds to your account\n - simulate card transactions (sandbox only)\n\nExample:\n\n1) Create a card C. It has $0 balance to start.\n2) Send 10,000 USDC to our USDC wallet. Moon Reserve is $10,000.\n3) Add $1000 balance to card C. Moon Reserve is now $9,000. Cardholder may now spend up to $1000 on card C.\n\nFor branded gift cards we offer:\n - View list of available branded gift card products\n - purchase branded gift cards\n - mark a branded gift card as used or unused\n\nThe API currently supports the following funding sources: BTC and USDC via Polygon\n"
  },
  "servers": [
    {
      "description": "Staging server",
      "url": "https://stagingapi.paywithmoon.com"
    },
    {
      "description": "Production server",
      "url": "https://api.paywithmoon.com"
    }
  ],
  "tags": [
    {
      "name": "Invoices",
      "description": "Operations related to invoice management."
    }
  ],
  "components": {
    "securitySchemes": {
      "ApiKeyAuth": {
        "type": "apiKey",
        "in": "header",
        "name": "x-api-key"
      }
    }
  },
  "security": [
    {
      "ApiKeyAuth": []
    }
  ],
  "paths": {
    "/v1/api-gateway/onchain/invoice": {
      "post": {
        "summary": "Create an Invoice",
        "description": "Create an invoice for credit purchase. You can specify either a USD amount (credit_purchase_amount) or a crypto amount (credit_purchase_amount_in_crypto), but not both.",
        "tags": [
          "Invoices"
        ],
        "parameters": [
          {
            "in": "header",
            "name": "x-api-key",
            "schema": {
              "type": "string"
            },
            "required": true
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "credit_purchase_amount": {
                    "type": "number",
                    "description": "Amount in USD to generate on-chain invoice",
                    "example": 10
                  },
                  "creditPurchaseAmount": {
                    "type": "number",
                    "description": "Amount in USD to generate on-chain invoice (deprecated)",
                    "example": 10
                  },
                  "credit_purchase_amount_in_crypto": {
                    "type": "number",
                    "description": "Amount in cryptocurrency to generate on-chain invoice",
                    "example": 0.01
                  },
                  "currency": {
                    "type": "string",
                    "description": "Currency that the payment will be made (BTC, USDT, or USDC)",
                    "example": "BTC"
                  },
                  "blockchain": {
                    "type": "string",
                    "description": "Blockchain via which the payment will be made (BITCOIN, LIQUID, POLYGON, TRON, or SOLANA)",
                    "example": "POLYGON"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Invoice created successfully",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "required": [
                    "id",
                    "address",
                    "usd_amount_owed",
                    "crypto_amount_owed",
                    "exchange_rate_lock_expiration",
                    "currency",
                    "blockchain"
                  ],
                  "properties": {
                    "id": {
                      "type": "string",
                      "description": "The invoice's invoice ID.",
                      "example": "inv_1GqIC8w4zwW7xX8qQxMdW3H3"
                    },
                    "address": {
                      "type": "string",
                      "description": "The invoice's address.",
                      "example": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
                    },
                    "usd_amount_owed": {
                      "type": "string",
                      "description": "The invoice's USD amount owed.",
                      "example": "2.00"
                    },
                    "crypto_amount_owed": {
                      "type": "string",
                      "description": "The invoice's crypto amount owed.",
                      "example": "0.0001"
                    },
                    "exchange_rate_lock_expiration": {
                      "type": "number",
                      "description": "The invoice's exchange rate lock expiration (timestamp). This can be ignored for USDC.",
                      "example": 1630000000
                    },
                    "currency": {
                      "type": "string",
                      "description": "The currency to be paid.",
                      "example": "USDC"
                    },
                    "blockchain": {
                      "type": "string",
                      "description": "The blockchain over which to make the payment.",
                      "example": "POLYGON"
                    }
                  },
                  "x-readme-ref-name": "Invoice"
                }
              }
            }
          },
          "400": {
            "description": "Invalid request"
          },
          "500": {
            "description": "Internal server error"
          }
        }
      }
    }
  },
  "x-readme": {
    "explorer-enabled": true,
    "proxy-enabled": true
  }
}
```