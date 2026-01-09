# Fetch Moon Reserve Balance

View your current Moon Reserve balance. This is the amount of unallocated balance on your account.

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
      "name": "Moon Reserve",
      "description": "Unallocated balance on the account"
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
    "/v1/api-gateway/moon-reserve": {
      "get": {
        "tags": [
          "Moon Reserve"
        ],
        "summary": "Fetch Moon Reserve Balance",
        "description": "View your current Moon Reserve balance. This is the amount of unallocated balance on your account.",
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
        "responses": {
          "201": {
            "description": "Balance of your Moon Reserve",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "balance": {
                      "type": "string",
                      "description": "Your Moon Reserve balance"
                    }
                  }
                }
              }
            }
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