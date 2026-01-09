# Get all Liquidation Addresses for a customer

> Get Liquidation Addresses

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}/liquidation_addresses
paths:
  path: /customers/{customerID}/liquidation_addresses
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
                This is a liquidation address id. If this is specified, the next
                page that starts with a liquidation address right AFTER the
                specified liquidation address id on the liquidation address
                timeline, which is always ordered from the newest to the oldest
                by creation time, will be returned. This also implies that
                liquidation address older than the specified liquidation address
                id will be returned (shouldn't be set if ending_before is set)
        ending_before:
          schema:
            - type: string
              description: >-
                This is a liquidation address id. If this is specified, the
                previous page that ends with a liquidation address right BEFORE
                the specified liquidation address id on the liquidation address
                timeline, which is always ordered from the newest to the oldest
                by creation time, will be returned. This also implies that
                liquidation address newer than the specified liquidation address
                id will be returned (shouldn't be set if starting_after is set)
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
                      $ref: '#/components/schemas/LiquidationAddress'
            title: Liquidation Addresses
            requiredProperties:
              - count
              - data
        examples:
          example:
            value:
              count: 123
              data:
                - id: <string>
                  currency: usdb
                  chain: arbitrum
                  customer_id: <string>
                  external_account_id: <string>
                  prefunded_account_id: <string>
                  custom_developer_fee_percent: '0.1'
                  global_developer_fee_percent:
                    percent: '0.2'
                  destination_wire_message: <string>
                  destination_sepa_reference: <string>
                  destination_spei_reference: <string>
                  destination_ach_reference: <string>
                  destination_payment_rail: ach
                  destination_currency: dai
                  address: <string>
                  destination_address: <string>
                  destination_blockchain_memo: <string>
                  return_address: <string>
                  state: <string>
                  created_at: '2023-11-07T05:31:56Z'
                  updated_at: '2023-11-07T05:31:56Z'
        description: >-
          List of Liquidation Addresses (the returned list is empty if none
          found)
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
    LiquidationAddress:
      required:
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
      properties:
        id:
          $ref: '#/components/schemas/Id'
          readOnly: true
        currency:
          $ref: '#/components/schemas/LiquidationAddressSourceCurrency'
        chain:
          $ref: '#/components/schemas/LiquidationAddressSourceChain'
        customer_id:
          description: The ID of the customer who owns this liquidation address
          $ref: '#/components/schemas/Id'
        external_account_id:
          description: >-
            External bank account to which Bridge will send the funds. The
            currency associated with the External Account must match the
            destination currency.
          $ref: '#/components/schemas/Id'
        prefunded_account_id:
          description: >-
            The developer's prefunded account to which Bridge will send the
            funds.
          $ref: '#/components/schemas/Id'
        custom_developer_fee_percent:
          $ref: '#/components/schemas/LiquidationAddressCustomDeveloperFeePercent'
        global_developer_fee_percent:
          $ref: '#/components/schemas/LiquidationAddressGlobalDeveloperFeePercent'
        destination_wire_message:
          description: A message to be sent with a wire transfer.
          $ref: '#/components/schemas/WireMessage'
        destination_sepa_reference:
          $ref: '#/components/schemas/SepaReference'
        destination_spei_reference:
          $ref: '#/components/schemas/SpeiReference'
        destination_ach_reference:
          $ref: '#/components/schemas/AchReference'
        destination_payment_rail:
          description: The payment rail that Bridge will use to send funds to the customer.
          $ref: '#/components/schemas/SepaSwiftInclusivePaymentRail'
        destination_currency:
          description: The currency that Bridge will use to send funds to the customer.
          $ref: '#/components/schemas/EuroInclusiveCurrency'
        address:
          description: >-
            The crypto wallet address the customer will send funds to in order
            to initiate the payment processing
          type: string
          readOnly: true
        destination_address:
          type: string
          description: >-
            The crypto wallet address that Bridge will use to send funds to the
            customer.
        destination_blockchain_memo:
          type: string
          description: >-
            The memo to include in the transaction, for blockchains that support
            memos only
        return_address:
          type: string
          description: >-
            The crypto wallet address that Bridge will use to return funds to
            the customer in case of a failed transaction. This address must be
            on the same chain specified for the liquidation address. Please
            note, this functionality is not supported on Stellar.
        state:
          type: string
          description: >-
            The state of the liquidation address. It could be "active" or
            "deactivated"
        created_at:
          readOnly: true
          type: string
          description: Time of creation of the Liquidation Address
          format: date-time
        updated_at:
          readOnly: true
          type: string
          description: Time of last update of the Liquidation Address
          format: date-time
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