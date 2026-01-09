# Fetch Card Products

Return the list of available card products that you can create via the POST /card endpoint.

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
    "/v1/api-gateway/card/card-products": {
      "get": {
        "tags": [
          "Cards"
        ],
        "summary": "Fetch Card Products",
        "description": "Return the list of available card products that you can create via the POST /card endpoint.",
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
            "in": "query",
            "name": "currentPage",
            "schema": {
              "type": "string"
            },
            "required": false
          },
          {
            "in": "query",
            "name": "perPage",
            "schema": {
              "type": "string",
              "maximum": 50,
              "minimum": 1,
              "default": 10
            },
            "required": false
          }
        ],
        "responses": {
          "200": {
            "description": "List of the gift cards card products available",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "pagination": {
                      "type": "object",
                      "properties": {
                        "currentPage": {
                          "type": "number",
                          "description": "Current page",
                          "example": 1
                        },
                        "from": {
                          "type": "number",
                          "description": "Start point of pagination",
                          "example": 1
                        },
                        "lastPage": {
                          "type": "number",
                          "description": "Last page of the query",
                          "example": 30
                        },
                        "perPage": {
                          "type": "number",
                          "description": "Number of items per page"
                        },
                        "total": {
                          "type": "number",
                          "description": "Total records of query",
                          "example": 100
                        }
                      }
                    },
                    "card_products": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "format": "uuid",
                            "description": "The unique identifier for the card product."
                          },
                          "name": {
                            "type": "string",
                            "description": "The name of the card product."
                          },
                          "minimum_value": {
                            "type": "number",
                            "description": "The minimum value allowed for the card product."
                          },
                          "maximum_value": {
                            "type": "number",
                            "description": "The maximum value allowed for the card product."
                          },
                          "fee_amount": {
                            "type": "number",
                            "description": "The fee amount for the card product."
                          },
                          "fee_type": {
                            "type": "string",
                            "description": "The type of fee for the card product (e.g., 'fixed', 'percentage')."
                          },
                          "categories": {
                            "type": "array",
                            "items": {
                              "type": "string"
                            },
                            "description": "List of categories associated with the card product."
                          }
                        },
                        "x-readme-ref-name": "CardProduct"
                      }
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