# Create a Liquidation Address

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json post /customers/{customerID}/liquidation_addresses
paths:
  path: /customers/{customerID}/liquidation_addresses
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
              currency:
                allOf:
                  - &ref_0
                    $ref: '#/components/schemas/LiquidationAddressSourceCurrency'
              chain:
                allOf:
                  - &ref_1
                    $ref: '#/components/schemas/LiquidationAddressSourceChain'
              external_account_id:
                allOf:
                  - &ref_2
                    description: >-
                      External bank account to which Bridge will send the funds.
                      The currency associated with the External Account must
                      match the destination currency.
                    $ref: '#/components/schemas/Id'
              prefunded_account_id:
                allOf:
                  - &ref_3
                    description: >-
                      The developer's prefunded account id that Bridge will send
                      the funds to.
                    $ref: '#/components/schemas/Id'
              bridge_wallet_id:
                allOf:
                  - &ref_4
                    description: >-
                      The Bridge Wallet to which Bridge will send the funds. The
                      chain associated with the Bridge Wallet must match the
                      payment rail.
                    $ref: '#/components/schemas/Id'
              destination_wire_message:
                allOf:
                  - &ref_5
                    $ref: '#/components/schemas/WireMessage'
              destination_sepa_reference:
                allOf:
                  - &ref_6
                    $ref: '#/components/schemas/SepaReference'
              destination_ach_reference:
                allOf:
                  - &ref_7
                    $ref: '#/components/schemas/AchReference'
              destination_spei_reference:
                allOf:
                  - &ref_8
                    $ref: '#/components/schemas/SpeiReference'
              destination_payment_rail:
                allOf:
                  - &ref_9
                    $ref: '#/components/schemas/SepaSwiftInclusivePaymentRail'
                    description: >-
                      The payment rail that Bridge will use to send funds to the
                      customer. Will default to ACH if not specified.
              destination_currency:
                allOf:
                  - &ref_10
                    $ref: '#/components/schemas/EuroInclusiveCurrency'
                    description: >-
                      The currency that Bridge will use to send funds to the
                      customer. Will default to USD if not specified.
              destination_address:
                allOf:
                  - &ref_11
                    type: string
                    description: >-
                      The crypto wallet address that Bridge will use to send
                      funds to the customer.
              destination_blockchain_memo:
                allOf:
                  - &ref_12
                    type: string
                    description: >-
                      The memo to include in the transaction, for blockchains
                      that support memos only
              return_address:
                allOf:
                  - &ref_13
                    type: string
                    description: >-
                      The crypto wallet address that Bridge will use to return
                      funds to the customer in case of a failed transaction.
                      This address must be on the same chain specified for the
                      liquidation address. Please note, this functionality is
                      not supported on Stellar.
              custom_developer_fee_percent:
                allOf:
                  - &ref_14
                    $ref: >-
                      #/components/schemas/LiquidationAddressCustomDeveloperFeePercent
            required: true
            refIdentifier: '#/components/schemas/CreateLiquidationAddress'
            requiredProperties:
              - currency
              - chain
        examples:
          example:
            value:
              currency: usdb
              chain: arbitrum
              external_account_id: <string>
              prefunded_account_id: <string>
              bridge_wallet_id: <string>
              destination_wire_message: <string>
              destination_sepa_reference: <string>
              destination_ach_reference: <string>
              destination_spei_reference: <string>
              destination_payment_rail: ach
              destination_currency: dai
              destination_address: <string>
              destination_blockchain_memo: <string>
              return_address: <string>
              custom_developer_fee_percent: '0.1'
        description: Liquidation Address object to be created
  response:
    '201':
      application/json:
        schemaArray:
          - type: object
            properties:
              currency:
                allOf:
                  - *ref_0
              chain:
                allOf:
                  - *ref_1
              external_account_id:
                allOf:
                  - *ref_2
                  - description: External bank account to which Bridge will send the funds.
              prefunded_account_id:
                allOf:
                  - *ref_3
                  - description: >-
                      The developer's prefunded account to which Bridge will
                      send the funds.
              bridge_wallet_id:
                allOf:
                  - *ref_4
              destination_wire_message:
                allOf:
                  - *ref_5
                  - description: A message to be sent with a wire transfer.
              destination_sepa_reference:
                allOf:
                  - *ref_6
                  - description: A reference message to be sent with a SEPA transaction.
              destination_ach_reference:
                allOf:
                  - *ref_7
              destination_spei_reference:
                allOf:
                  - *ref_8
              destination_payment_rail:
                allOf:
                  - *ref_9
                  - description: >-
                      The payment rail that Bridge will use to send funds to the
                      customer.
              destination_currency:
                allOf:
                  - *ref_10
                  - description: >-
                      The currency that Bridge will use to send funds to the
                      customer.
              destination_address:
                allOf:
                  - *ref_11
              destination_blockchain_memo:
                allOf:
                  - *ref_12
              return_address:
                allOf:
                  - *ref_13
              custom_developer_fee_percent:
                allOf:
                  - *ref_14
                  - $ref: >-
                      #/components/schemas/LiquidationAddressCustomDeveloperFeePercent
              address:
                allOf:
                  - type: string
                    description: The blockchain address the customer will send funds to.
              state:
                allOf:
                  - type: string
                    description: >-
                      The state of the liquidation address. It could be "active"
                      or "deactivated"
            refIdentifier: '#/components/schemas/CreateLiquidationAddress'
            requiredProperties:
              - currency
              - chain
              - destination_payment_rail
              - destination_currency
        examples:
          SuccessfulLiquidationAddressCreateResponse:
            summary: A successful Liquidation Address creation response
            value:
              id: la_123
              chain: ethereum
              customer_id: cust_123
              external_account_id: ext_123
              address: '0x4d0280da2f2fDA5103914bCc5aad114743152A9c'
              currency: usdc
              state: active
              created_at: '2023-11-22T21:31:30.515Z'
              updated_at: '2023-11-22T21:31:30.515Z'
          SuccessfulSepaLiquidationAddressCreateResponse:
            summary: A creation response using SEPA as the destination rail
            value:
              id: la_123
              chain: ethereum
              customer_id: cust_123
              external_account_id: ext_123
              address: '0x4d0280da2f2fDA5103914bCc5aad114743152A9c'
              currency: usdc
              destination_sepa_reference: SEPA reference
              destination_payment_rail: sepa
              destination_currency: eur
              state: active
              created_at: '2023-11-22T21:31:30.515Z'
              updated_at: '2023-11-22T21:31:30.515Z'
        description: Liquidation Address object created
    '400':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - &ref_15
                    type: string
                    minLength: 1
                    maxLength: 256
              message:
                allOf:
                  - &ref_16
                    type: string
                    minLength: 1
                    maxLength: 512
              source:
                allOf:
                  - &ref_17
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
            requiredProperties: &ref_18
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
                  - *ref_15
              message:
                allOf:
                  - *ref_16
              source:
                allOf:
                  - *ref_17
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_18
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
    '500':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - *ref_15
              message:
                allOf:
                  - *ref_16
              source:
                allOf:
                  - *ref_17
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_18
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