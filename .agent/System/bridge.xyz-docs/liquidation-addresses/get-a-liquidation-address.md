# Get a Liquidation Address

> Retrieve a Liquidation Address for the specified Liquidation Address ID

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}/liquidation_addresses/{liquidationAddressID}
paths:
  path: /customers/{customerID}/liquidation_addresses/{liquidationAddressID}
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
        liquidationAddressID:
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
              id:
                allOf:
                  - $ref: '#/components/schemas/Id'
                    readOnly: true
              currency:
                allOf:
                  - $ref: '#/components/schemas/LiquidationAddressSourceCurrency'
              chain:
                allOf:
                  - $ref: '#/components/schemas/LiquidationAddressSourceChain'
              customer_id:
                allOf:
                  - description: The ID of the customer who owns this liquidation address
                    $ref: '#/components/schemas/Id'
              external_account_id:
                allOf:
                  - description: >-
                      External bank account to which Bridge will send the funds.
                      The currency associated with the External Account must
                      match the destination currency.
                    $ref: '#/components/schemas/Id'
              prefunded_account_id:
                allOf:
                  - description: >-
                      The developer's prefunded account to which Bridge will
                      send the funds.
                    $ref: '#/components/schemas/Id'
              custom_developer_fee_percent:
                allOf:
                  - $ref: >-
                      #/components/schemas/LiquidationAddressCustomDeveloperFeePercent
              global_developer_fee_percent:
                allOf:
                  - $ref: >-
                      #/components/schemas/LiquidationAddressGlobalDeveloperFeePercent
              destination_wire_message:
                allOf:
                  - description: A message to be sent with a wire transfer.
                    $ref: '#/components/schemas/WireMessage'
              destination_sepa_reference:
                allOf:
                  - $ref: '#/components/schemas/SepaReference'
              destination_spei_reference:
                allOf:
                  - $ref: '#/components/schemas/SpeiReference'
              destination_ach_reference:
                allOf:
                  - $ref: '#/components/schemas/AchReference'
              destination_payment_rail:
                allOf:
                  - description: >-
                      The payment rail that Bridge will use to send funds to the
                      customer.
                    $ref: '#/components/schemas/SepaSwiftInclusivePaymentRail'
              destination_currency:
                allOf:
                  - description: >-
                      The currency that Bridge will use to send funds to the
                      customer.
                    $ref: '#/components/schemas/EuroInclusiveCurrency'
              address:
                allOf:
                  - description: >-
                      The crypto wallet address the customer will send funds to
                      in order to initiate the payment processing
                    type: string
                    readOnly: true
              destination_address:
                allOf:
                  - type: string
                    description: >-
                      The crypto wallet address that Bridge will use to send
                      funds to the customer.
              destination_blockchain_memo:
                allOf:
                  - type: string
                    description: >-
                      The memo to include in the transaction, for blockchains
                      that support memos only
              return_address:
                allOf:
                  - type: string
                    description: >-
                      The crypto wallet address that Bridge will use to return
                      funds to the customer in case of a failed transaction.
                      This address must be on the same chain specified for the
                      liquidation address. Please note, this functionality is
                      not supported on Stellar.
              state:
                allOf:
                  - type: string
                    description: >-
                      The state of the liquidation address. It could be "active"
                      or "deactivated"
              created_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of creation of the Liquidation Address
                    format: date-time
              updated_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of last update of the Liquidation Address
                    format: date-time
            refIdentifier: '#/components/schemas/LiquidationAddress'
            requiredProperties:
              - id
              - currency
              - chain
              - external_account_id
              - address
              - destination_payment_rail
              - destination_currency
              - customer_id
              - created_at
              - updated_at
        examples:
          SuccessfulLiquidationAddressGetResponse:
            summary: A successful get response for a Liquidation Address
            value:
              id: la_123
              chain: ethereum
              customer_id: cust_123
              external_account_id: ext_123
              address: '0x4d0280da2f2fDA5103914bCc5aad114743152A9c'
              currency: usdc
              destination_payment_rail: wire
              destination_currency: usd
              destination_wire_message: a wire message
              state: active
              created_at: '2023-11-22T21:31:30.515Z'
              updated_at: '2023-11-22T21:31:30.515Z'
          SuccessfulSepaLiquidationAddressGetResponse:
            summary: A successful get response for a SEPA Liquidation Address
            value:
              id: la_123
              chain: ethereum
              customer_id: cust_123
              external_account_id: ext_123
              address: '0x4d0280da2f2fDA5103914bCc5aad114743152A9c'
              currency: usdc
              destination_payment_rail: sepa
              destination_currency: eur
              destination_sepa_reference: a SEPA reference
              state: active
              created_at: '2023-11-22T21:31:30.515Z'
              updated_at: '2023-11-22T21:31:30.515Z'
        description: A Liquidation Address object response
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
    WireMessage:
      description: >-
        A message to be sent with a wire transfer. It can have up to 140
        characters.
      type: string
      minLength: 1
      maxLength: 256
    SepaReference:
      description: >-
        A reference message to be sent with a SEPA transaction. We recommend you
        set a unique value to help you and your customers track payments end to
        end. It must be from 6 to 140 characters. The allowed characters are
        `a-z`, `A-Z`, `0-9`, spaces, ampersand (`&`), hyphen (`-`), full stop
        (`.`), and solidus (`/`). If not populated, the default value is
        "Payment via Bridge {unique_token}".
      type: string
      minLength: 6
      maxLength: 140
    SpeiReference:
      description: >-
        A payment reference message or remittance information to be included in
        a SPEI transaction. The allowed characters are alphanumeric `a-z`,
        `A-Z`, `0-9`, and space
      type: string
      minLength: 1
      maxLength: 40
    AchReference:
      description: >-
        A reference message to be sent with an ACH transaction. It can be at
        most 10 characters, A-Z, a-z, 0-9, and spaces.
      type: string
      minLength: 1
      maxLength: 10
    LiquidationAddressCustomDeveloperFeePercent:
      description: >-
        The developer fee percent that will be applied to this Liquidation
        Address or null to use the default fee. The value is a base 100
        percentage, i.e. 10.2% is 10.2 in the API.
      type: string
      nullable: true
      format: number
      minimum: 0
      maximum: 100
      exclusiveMaximum: true
      example: '0.1'
    LiquidationAddressGlobalDeveloperFeePercent:
      description: >-
        The developer fee percent that will be default applied to all
        Liquidation Addresses.
      type: object
      properties:
        percent:
          type: string
          nullable: true
          format: number
          minimum: 0
          maximum: 100
          exclusiveMaximum: true
          example: '0.2'
    EuroInclusiveCurrency:
      type: string
      enum:
        - dai
        - eur
        - eurc
        - mxn
        - pyusd
        - usd
        - usdb
        - usdc
        - usdt
    LiquidationAddressSourceCurrency:
      type: string
      enum:
        - usdb
        - usdc
        - usdt
        - dai
        - pyusd
        - eurc
        - any
    LiquidationAddressSourceChain:
      type: string
      enum:
        - arbitrum
        - avalanche_c_chain
        - base
        - ethereum
        - optimism
        - polygon
        - solana
        - stellar
        - tron
        - evm
    SepaSwiftInclusivePaymentRail:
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
        - fiat_deposit_return
        - optimism
        - polygon
        - sepa
        - solana
        - spei
        - stellar
        - swift
        - tron

````