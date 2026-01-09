# Get transaction history for a Bridge Wallet

> Get the list of transactions involving this Bridge Wallet

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /wallets/{bridgeWalletID}/history
paths:
  path: /wallets/{bridgeWalletID}/history
  method: get
  servers:
    - url: https://api.bridge.xyz/v0
      description: The base path for all resources
  request:
    security:
      - title: ApiKey
        parameters:
          query: {}
          header:
            Api-Key:
              type: apiKey
          cookie: {}
    parameters:
      path:
        bridgeWalletID:
          schema:
            - type: string
              required: true
              description: A UUID that uniquely identifies a resource
              maxLength: 42
              minLength: 1
      query:
        limit:
          schema:
            - type: integer
              description: The number of items to return (default of 10, max of 100)
        updated_after_ms:
          schema:
            - type: integer
              description: >-
                This is a unix timestamp in milliseconds. If this is specified,
                objects updated AFTER the specified timestamp will be returned
        updated_before_ms:
          schema:
            - type: integer
              description: >-
                This is a unix timestamp in milliseconds. If this is specified,
                objects updated BEFORE the specified timestamp will be returned
      header: {}
      cookie: {}
    body: {}
  response:
    '200':
      application/json:
        schemaArray:
          - type: object
            properties:
              count:
                allOf:
                  - description: total number of items in data
                    type: integer
              data:
                allOf:
                  - type: array
                    items:
                      type: object
                      properties:
                        amount:
                          description: >-
                            Amount of the transaction, represented as a dollar
                            denominated string. Examples include "100.25",
                            "0.1", "1.234567", "1.01" etc.
                          type: string
                        developer_fee:
                          description: >-
                            The fee, expressed as a decimal string, represents
                            the amount you wish to reserve for your own account.
                            This fee is the final amount deducted from what your
                            customer ultimately receives, rather than a
                            percentage.\n\nIt is denominated in the source
                            currency if that is a fiat currency, or in the fiat
                            currency to which the source currency is pegged.
                          type: string
                        created_at:
                          type: string
                          format: date-time
                        updated_at:
                          type: string
                          format: date-time
                        customer_id:
                          $ref: '#/components/schemas/Id'
                        source:
                          type: object
                          properties:
                            payment_rail:
                              $ref: '#/components/schemas/PaymentRail'
                            currency:
                              $ref: '#/components/schemas/Currency'
                        destination:
                          type: object
                          properties:
                            payment_rail:
                              $ref: '#/components/schemas/PaymentRail'
                            currency:
                              $ref: '#/components/schemas/Currency'
            refIdentifier: '#/components/schemas/BridgeWalletHistory'
            requiredProperties:
              - count
              - data
        examples:
          example:
            value:
              count: 123
              data:
                - amount: <string>
                  developer_fee: <string>
                  created_at: '2023-11-07T05:31:56Z'
                  updated_at: '2023-11-07T05:31:56Z'
                  customer_id: <string>
                  source:
                    payment_rail: ach
                    currency: usdb
                  destination:
                    payment_rail: ach
                    currency: usdb
        description: List of transactions for this Bridge Wallet
    '400':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - &ref_0
                    type: string
                    minLength: 1
                    maxLength: 256
              message:
                allOf:
                  - &ref_1
                    type: string
                    minLength: 1
                    maxLength: 512
              source:
                allOf:
                  - &ref_2
                    title: ErrorSource
                    required:
                      - location
                      - key
                    properties:
                      location:
                        type: string
                        enum:
                          - path
                          - query
                          - body
                          - header
                      key:
                        type: string
                        description: >-
                          Comma separated names of the properties or parameters
                          causing the error
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: &ref_3
              - code
              - message
        examples:
          BadCustomerRequestErrorExample:
            summary: Bad customer request
            value:
              code: bad_customer_request
              message: fields missing from customer body.
              name: first_name,ssn
        description: Request containing missing or invalid parameters.
    '401':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - *ref_0
              message:
                allOf:
                  - *ref_1
              source:
                allOf:
                  - *ref_2
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_3
        examples:
          MissingTokenError:
            summary: No Api-Key header
            description: The header may be missing or misspelled.
            value:
              code: required
              location: header
              name: Api-Key
              message: Missing Api-Key header
          InvalidTokenError:
            summary: Invalid key in Api-Key header
            value:
              code: invalid
              location: header
              name: Api-Key
              message: Invalid Api-Key header
        description: Missing or invalid API key
    '404':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - *ref_0
              message:
                allOf:
                  - *ref_1
              source:
                allOf:
                  - *ref_2
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_3
        examples:
          NotFoundErrorExample:
            summary: Invalid customer id
            value:
              code: Invalid
              message: Unknown customer id
        description: No resource found
    '500':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - *ref_0
              message:
                allOf:
                  - *ref_1
              source:
                allOf:
                  - *ref_2
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_3
        examples:
          UnexpectedError:
            summary: An unexpected error
            value:
              errors:
                - code: unexpected
                  message: An expected error occurred, you may try again later
        description: Unexpected error. User may try and send the request again.
  deprecated: false
  type: path
components:
  schemas:
    Id:
      description: A UUID that uniquely identifies a resource
      type: string
      pattern: '[a-z0-9]*'
      minLength: 1
      maxLength: 42
    Currency:
      type: string
      enum:
        - usdb
        - usdc
        - usdt
        - dai
        - usd
        - pyusd
    PaymentRail:
      type: string
      enum:
        - ach
        - wire
        - ach_push
        - ach_same_day
        - arbitrum
        - avalanche_c_chain
        - base
        - ethereum
        - optimism
        - pix
        - polygon
        - solana
        - spei
        - stellar

````