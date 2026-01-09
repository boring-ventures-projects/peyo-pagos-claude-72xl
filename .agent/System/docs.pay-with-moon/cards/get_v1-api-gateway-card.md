# Get a list of cards

Retrieve a paginated list of cards for an user. Supports filtering by end_customer_id and includes inactive cards if specified.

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
    "/v1/api-gateway/card": {
      "get": {
        "summary": "Get a list of cards",
        "description": "Retrieve a paginated list of cards for an user. Supports filtering by end_customer_id and includes inactive cards if specified.",
        "parameters": [
          {
            "in": "query",
            "name": "page",
            "schema": {
              "type": "integer",
              "default": 1,
              "minimum": 1
            },
            "description": "Page number for pagination."
          },
          {
            "in": "query",
            "name": "limit",
            "schema": {
              "type": "integer",
              "default": 10,
              "minimum": 1,
              "maximum": 50
            },
            "description": "Number of records per page."
          },
          {
            "in": "query",
            "name": "end_customer_id",
            "schema": {
              "type": "string"
            },
            "description": "Filter results by the specified `end_customer_id`."
          },
          {
            "in": "query",
            "name": "include_inactive_cards",
            "schema": {
              "type": "boolean"
            },
            "description": "Include inactive cards in the results if set to `true`."
          }
        ],
        "responses": {
          "200": {
            "description": "A paginated list of cards.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "cards": {
                      "type": "array",
                      "items": {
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
                    },
                    "pagination": {
                      "type": "object",
                      "properties": {
                        "page": {
                          "type": "integer"
                        },
                        "limit": {
                          "type": "integer"
                        },
                        "total": {
                          "type": "integer"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "400": {
            "description": "Bad Request. Either `userSub` is missing or the request is not from an API Gateway user."
          },
          "500": {
            "description": "Internal Server Error. An error occurred while processing the request."
          }
        },
        "tags": [
          "Cards"
        ]
      }
    }
  },
  "x-readme": {
    "explorer-enabled": true,
    "proxy-enabled": true
  }
}
```