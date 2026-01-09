# Get a Bridge Wallet

> Retrieve a Bridge Wallet for the specified Bridge Wallet ID

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}/wallets/{bridgeWalletID}
paths:
  path: /customers/{customerID}/wallets/{bridgeWalletID}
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
        customerID:
          schema:
            - type: string
              required: true
              description: A UUID that uniquely identifies a resource
              maxLength: 42
              minLength: 1
        bridgeWalletID:
          schema:
            - type: string
              required: true
              description: A UUID that uniquely identifies a resource
              maxLength: 42
              minLength: 1
      query: {}
      header: {}
      cookie: {}
    body: {}
  response:
    '200':
      application/json:
        schemaArray:
          - type: object
            properties:
              chain:
                allOf:
                  - $ref: '#/components/schemas/BridgeWalletChain'
                  - description: The chain of the Bridge Wallet
                    $ref: '#/components/schemas/BridgeWalletChain'
                    readOnly: true
              id:
                allOf:
                  - $ref: '#/components/schemas/Id'
                    readOnly: true
              address:
                allOf:
                  - description: The blockchain address of the Bridge Wallet
                    type: string
                    readOnly: true
              created_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of creation of the Bridge Wallet
                    format: date-time
              updated_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of most recent update of the Bridge Wallet
                    format: date-time
              balances:
                allOf:
                  - type: array
                    items:
                      $ref: '#/components/schemas/BridgeWalletBalance'
                    readOnly: true
            refIdentifier: '#/components/schemas/CreateBridgeWallet'
            requiredProperties:
              - chain
        examples:
          SuccessfulLiquidationAddressGetResponse:
            summary: A successful get response for a Bridge Wallet
            value:
              id: bw_123
              chain: solana
              address: 9kV3ZMehKVyxfHKCcaDLye3P9HHw2MP4jtQa2gKBUmCs
              created_at: '2023-11-22T21:31:30.515Z'
              updated_at: '2023-11-22T21:31:30.515Z'
              balances:
                - balance: '100.25'
                  currency: usdb
                  chain: solana
                  contract_address: ENL66PGy8d8j5KNqLtCcg4uidDUac5ibt45wbjH9REzB
        description: A Bridge Wallet object response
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
    BridgeWalletBalance:
      description: The balance of a Bridge Wallet for a given currency
      type: object
      required:
        - balance
        - currency
        - chain
      properties:
        balance:
          type: string
          description: The balance in the given currency. ex. "10.95"
          readOnly: true
        currency:
          description: The currency of the balance
          $ref: '#/components/schemas/Currency'
          readOnly: true
        chain:
          description: The chain of the balance
          $ref: '#/components/schemas/BridgeWalletChain'
          readOnly: true
        contract_address:
          description: >-
            The contract address of the currency, or null if it is a native
            currency
          type: string
          readOnly: true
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
    BridgeWalletChain:
      type: string
      enum:
        - base
        - solana

````