# Get all Bridge Wallets for a customer

> List of Bridge Wallets for the specified Customer ID

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}/wallets
paths:
  path: /customers/{customerID}/wallets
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
      query:
        limit:
          schema:
            - type: integer
              description: The number of items to return (default of 10, max of 100)
        starting_after:
          schema:
            - type: string
              description: >-
                This is a bridge wallet id. If this is specified, the next page
                that starts with a bridge wallet right AFTER the specified
                bridge wallet id on the bridge wallet timeline, which is always
                ordered from the newest to the oldest by creation time, will be
                returned. This also implies that bridge wallets older than the
                specified bridge wallet id will be returned (shouldn't be set if
                ending_before is set)
        ending_before:
          schema:
            - type: string
              description: >-
                This is a bridge wallet id. If this is specified, the previous
                page that ends with a bridge wallet right BEFORE the specified
                bridge wallet id on the bridge wallet timeline, which is always
                ordered from the newest to the oldest by creation time, will be
                returned. This also implies that bridge wallets newer than the
                specified bridge wallet id will be returned (shouldn't be set if
                starting_after is set)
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
                    minItems: 0
                    items:
                      $ref: '#/components/schemas/BridgeWallet'
            refIdentifier: '#/components/schemas/BridgeWalletsList'
            requiredProperties:
              - count
              - data
        examples:
          SuccessfulBridgeWalletListResponse:
            summary: A successful get response for a list of Bridge Wallets
            value:
              count: 1
              data:
                - id: bw_123
                  chain: solana
                  address: 9kV3ZMehKVyxfHKCcaDLye3P9HHw2MP4jtQa2gKBUmCs
                  created_at: '2023-11-22T21:31:30.515Z'
                  updated_at: '2023-11-22T21:31:30.515Z'
        description: List of Bridge Wallets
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
    BridgeWallet:
      required:
        - chain
      allOf:
        - $ref: '#/components/schemas/CreateBridgeWallet'
        - properties:
            id:
              $ref: '#/components/schemas/Id'
              readOnly: true
            chain:
              description: The chain of the Bridge Wallet
              $ref: '#/components/schemas/BridgeWalletChain'
              readOnly: true
            address:
              description: The blockchain address of the Bridge Wallet
              type: string
              readOnly: true
            created_at:
              readOnly: true
              type: string
              description: Time of creation of the Bridge Wallet
              format: date-time
            updated_at:
              readOnly: true
              type: string
              description: Time of most recent update of the Bridge Wallet
              format: date-time
    Id:
      description: A UUID that uniquely identifies a resource
      type: string
      pattern: '[a-z0-9]*'
      minLength: 1
      maxLength: 42
    CreateBridgeWallet:
      required:
        - chain
      properties:
        chain:
          $ref: '#/components/schemas/BridgeWalletChain'
    BridgeWalletChain:
      type: string
      enum:
        - base
        - solana

````