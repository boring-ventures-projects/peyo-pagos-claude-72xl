# Create a Bridge Wallet

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json post /customers/{customerID}/wallets
paths:
  path: /customers/{customerID}/wallets
  method: post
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
      query: {}
      header:
        Idempotency-Key:
          schema:
            - type: string
              required: true
      cookie: {}
    body:
      application/json:
        schemaArray:
          - type: object
            properties:
              chain:
                allOf:
                  - &ref_0
                    $ref: '#/components/schemas/BridgeWalletChain'
            required: true
            refIdentifier: '#/components/schemas/CreateBridgeWallet'
            requiredProperties:
              - chain
        examples:
          example:
            value:
              chain: base
        description: Bridge Wallet to be created
  response:
    '201':
      application/json:
        schemaArray:
          - type: object
            properties:
              chain:
                allOf:
                  - *ref_0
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
            refIdentifier: '#/components/schemas/CreateBridgeWallet'
            requiredProperties:
              - chain
        examples:
          SuccessfulLiquidationAddressCreateResponse:
            summary: A successful Bridge Wallet creation response
            value:
              id: bw_123
              chain: solana
              address: 9kV3ZMehKVyxfHKCcaDLye3P9HHw2MP4jtQa2gKBUmCs
              created_at: '2023-11-22T21:31:30.515Z'
              updated_at: '2023-11-22T21:31:30.515Z'
        description: Bridge Wallet created
    '400':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - &ref_1
                    type: string
                    minLength: 1
                    maxLength: 256
              message:
                allOf:
                  - &ref_2
                    type: string
                    minLength: 1
                    maxLength: 512
              source:
                allOf:
                  - &ref_3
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
            requiredProperties: &ref_4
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
                  - *ref_1
              message:
                allOf:
                  - *ref_2
              source:
                allOf:
                  - *ref_3
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_4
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
                  - *ref_1
              message:
                allOf:
                  - *ref_2
              source:
                allOf:
                  - *ref_3
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_4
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
                  - *ref_1
              message:
                allOf:
                  - *ref_2
              source:
                allOf:
                  - *ref_3
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_4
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
    BridgeWalletChain:
      type: string
      enum:
        - base
        - solana

````