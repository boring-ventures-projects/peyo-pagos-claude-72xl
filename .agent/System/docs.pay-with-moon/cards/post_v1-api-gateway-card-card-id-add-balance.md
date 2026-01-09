# Add balance to a Card

Add balance to a card from your Moon Reserve balance.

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
      "name": "Cards",
      "description": "Operations related to card management."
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
    "/v1/api-gateway/card/{card_id}/add-balance": {
      "post": {
        "tags": [
          "Cards"
        ],
        "summary": "Add balance to a Card",
        "description": "Add balance to a card from your Moon Reserve balance.",
        "parameters": [
          {
            "in": "header",
            "name": "x-api-key",
            "schema": {
              "type": "string"
            },
            "required": true
          },
          {
            "in": "path",
            "name": "card_id",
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
                  "amount": {
                    "type": "string",
                    "description": "Amount in USD to add to the card balance"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Balance was increased successfully",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "id": {
                      "type": "string",
                      "format": "uuid",
                      "description": "The unique public identifier for the card.",
                      "example": "550e8400-e29b-41d4-a716-446655440000"
                    },
                    "balance": {
                      "type": "number",
                      "description": "The value of the card.",
                      "example": 1000
                    },
                    "available_balance": {
                      "type": "number",
                      "description": "The card's available balance.",
                      "example": 900
                    },
                    "true_balance": {
                      "type": "number",
                      "description": "The card's true balance (can contain negative balance).",
                      "example": 1000
                    },
                    "expiration": {
                      "type": "string",
                      "format": "date-time",
                      "description": "The expiration date of the card.",
                      "example": "2024-12"
                    },
                    "activated": {
                      "type": "boolean",
                      "description": "Indicates if the card is currently activated.",
                      "example": true
                    },
                    "display_expiration": {
                      "type": "string",
                      "description": "The expiration date of the card in MM/YY format.",
                      "example": "12/24"
                    },
                    "terminated": {
                      "type": "boolean",
                      "description": "Indicates if the card has been terminated (deleted).",
                      "example": false
                    },
                    "card_product_id": {
                      "type": "string",
                      "format": "uuid",
                      "description": "The identifier of the card product associated with the card.",
                      "example": "beeba3e2-e358-451b-888b-96a51fea0756"
                    },
                    "pan": {
                      "type": "string",
                      "description": "The Primary Account Number (PAN) of the card.",
                      "example": 4242424242424242
                    },
                    "cvv": {
                      "type": "string",
                      "description": "The Card Verification Value (CVV) of the card.",
                      "example": 123
                    },
                    "support_token": {
                      "type": "string",
                      "description": "The support token associated with the card.",
                      "example": "xX8qQxMdW3H3"
                    },
                    "frozen": {
                      "type": "boolean",
                      "description": "Indicates if the card is currently frozen.",
                      "example": false
                    }
                  },
                  "x-readme-ref-name": "Card"
                }
              }
            }
          },
          "400": {
            "description": "Invalid request"
          },
          "429": {
            "description": "Rate limit exceeded"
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