# Get Card Transactions

Returns a paginated list of transactions for the specified card.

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
    "/v1/api-gateway/card/{card_id}/transactions": {
      "get": {
        "tags": [
          "Cards"
        ],
        "summary": "Get Card Transactions",
        "description": "Returns a paginated list of transactions for the specified card.",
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
          },
          {
            "in": "query",
            "name": "currentPage",
            "schema": {
              "type": "string"
            },
            "required": true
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
            "required": true
          }
        ],
        "responses": {
          "200": {
            "description": "Transactions associated with the card will be returned",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "pagination": {
                      "type": "object",
                      "properties": {
                        "total": {
                          "type": "number",
                          "description": "Total records of the query",
                          "example": 100
                        },
                        "last_page": {
                          "type": "number",
                          "description": "Last page of the query",
                          "example": 30
                        },
                        "prev_page": {
                          "type": "number",
                          "description": "Previous page number (if exists)",
                          "example": 2
                        },
                        "next_page": {
                          "type": "number",
                          "description": "Next page number (if exists)",
                          "example": 4
                        },
                        "per_page": {
                          "type": "number",
                          "description": "Number of items per page",
                          "example": 10
                        },
                        "current_page": {
                          "type": "number",
                          "description": "Current page number",
                          "example": 3
                        },
                        "from": {
                          "type": "number",
                          "description": "Start point of pagination",
                          "example": 21
                        },
                        "to": {
                          "type": "number",
                          "description": "End point of pagination",
                          "example": 30
                        },
                        "deprecated_fields": {
                          "type": "array",
                          "description": "List of deprecated fields in the pagination response",
                          "items": {
                            "type": "string"
                          },
                          "example": [
                            "lastPage",
                            "prevPage",
                            "nextPage",
                            "currentPage"
                          ]
                        }
                      }
                    },
                    "transactions": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "type": {
                            "type": "string",
                            "description": "The type of transaction.",
                            "example": "CARD_TRANSACTION"
                          },
                          "data": {
                            "type": "object",
                            "properties": {
                              "card": {
                                "type": "object",
                                "properties": {
                                  "public_id": {
                                    "type": "string",
                                    "example": 12345678
                                  },
                                  "name": {
                                    "type": "string",
                                    "example": "MoonX Card"
                                  },
                                  "type": {
                                    "type": "string",
                                    "example": "VISA"
                                  }
                                }
                              },
                              "transactionId": {
                                "type": "string",
                                "example": 12345678
                              },
                              "transactionStatus": {
                                "type": "string",
                                "example": "SETTLED"
                              },
                              "datetime": {
                                "type": "string",
                                "format": "date-time",
                                "example": "2022-01-01T00:00:00.000Z"
                              },
                              "merchant": {
                                "type": "string",
                                "example": "MoonX"
                              },
                              "amount": {
                                "type": "number",
                                "example": 100
                              },
                              "ledgerCurrency": {
                                "type": "string",
                                "example": "USD"
                              },
                              "amountFeesInLedgerCurrency": {
                                "type": "number",
                                "example": 1
                              },
                              "amountInTransactionCurrency": {
                                "type": "number",
                                "example": 100
                              },
                              "transactionCurrency": {
                                "type": "string",
                                "example": "USD"
                              },
                              "amountFeesInTransactionCurrency": {
                                "type": "number",
                                "example": 1
                              },
                              "fees": {
                                "type": "array",
                                "items": {
                                  "type": "object",
                                  "properties": {
                                    "type": {
                                      "type": "string",
                                      "example": "TRANSACTION_FEE"
                                    },
                                    "amount": {
                                      "type": "number",
                                      "example": 1
                                    },
                                    "feeAmountInTransactionCurrency": {
                                      "type": "number",
                                      "example": 1
                                    },
                                    "feeDescription": {
                                      "type": "string",
                                      "example": "A 1% fee (minimum of $1) is charged on all transactions"
                                    }
                                  }
                                }
                              }
                            }
                          }
                        },
                        "x-readme-ref-name": "Transaction"
                      }
                    }
                  }
                }
              }
            }
          },
          "400": {
            "description": "Invalid request"
          },
          "404": {
            "description": "Unable to find card with the given token"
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