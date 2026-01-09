# Get paginated invoices

Fetch paginated list of invoices based on query parameters.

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
      "get": {
        "summary": "Get paginated invoices",
        "description": "Fetch paginated list of invoices based on query parameters.",
        "tags": [
          "Invoices"
        ],
        "parameters": [
          {
            "in": "query",
            "name": "page",
            "schema": {
              "type": "integer",
              "default": 1
            },
            "description": "The page number for pagination."
          },
          {
            "in": "query",
            "name": "limit",
            "schema": {
              "type": "integer",
              "default": 15
            },
            "description": "The number of items per page."
          },
          {
            "in": "query",
            "name": "status",
            "schema": {
              "type": "string",
              "enum": [
                "PROCESSING",
                "PENDING",
                "PAID",
                "UNDERFUNDED",
                "REFUNDED_TO_CREDIT",
                "LOCKED_DUE_TO_TRANSACTION_RISK_ANALYSIS"
              ]
            },
            "description": "Filter invoices by payment status. Must match an `OnchainInvoicePaymentStatus`."
          },
          {
            "in": "query",
            "name": "invoice_id",
            "schema": {
              "type": "string"
            },
            "description": "Filter invoices by a specific invoice ID."
          }
        ],
        "responses": {
          "200": {
            "description": "Successful response with paginated invoices.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "invoices": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "id": {
                            "type": "string",
                            "description": "The invoice ID."
                          },
                          "user_sub": {
                            "type": "string",
                            "description": "The user's unique identifier."
                          },
                          "card_id": {
                            "type": "string",
                            "description": "The associated card ID."
                          },
                          "payment_status": {
                            "type": "string",
                            "description": "The payment status of the invoice. Same as OnchainInvoicePaymentStatus"
                          },
                          "invoiced_amount": {
                            "type": "number",
                            "format": "float",
                            "description": "The invoiced amount."
                          },
                          "address": {
                            "type": "string",
                            "description": "The blockchain address associated with the invoice."
                          },
                          "blockchain": {
                            "type": "string",
                            "description": "The blockchain used for the invoice."
                          },
                          "created_at": {
                            "type": "string",
                            "format": "date-time",
                            "description": "The creation date of the invoice."
                          },
                          "remaining_amount_owed": {
                            "type": "object",
                            "description": "The remaining amount owed info for the invoice, only available when fetching a particular invoice with invoiceId.",
                            "properties": {
                              "crypto": {
                                "type": "object",
                                "properties": {
                                  "amount": {
                                    "type": "string",
                                    "description": "The amount in cryptocurrency."
                                  },
                                  "currency": {
                                    "type": "string",
                                    "description": "The cryptocurrency type."
                                  }
                                }
                              },
                              "cardCurrency": {
                                "type": "object",
                                "properties": {
                                  "amount": {
                                    "type": "string",
                                    "description": "The amount in card currency."
                                  },
                                  "currency": {
                                    "type": "string",
                                    "description": "The card currency type."
                                  }
                                }
                              }
                            }
                          },
                          "exchange_rate_lock_expiration": {
                            "type": "number",
                            "format": "integer",
                            "description": "The expiration date of the exchange rate lock, only available when fetching a particular invoice with invoiceId."
                          }
                        }
                      }
                    },
                    "pagination": {
                      "type": "object",
                      "properties": {
                        "currentPage": {
                          "type": "integer",
                          "description": "Current page number."
                        },
                        "from": {
                          "type": "integer",
                          "description": "The starting index of the results on the current page."
                        },
                        "lastPage": {
                          "type": "integer",
                          "description": "The last available page number."
                        },
                        "perPage": {
                          "type": "integer",
                          "description": "The number of items per page."
                        },
                        "total": {
                          "type": "integer",
                          "description": "Total number of invoices."
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "204": {
            "description": "No content"
          },
          "400": {
            "description": "Bad request, typically due to validation errors or missing user information."
          },
          "500": {
            "description": "Internal server error."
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