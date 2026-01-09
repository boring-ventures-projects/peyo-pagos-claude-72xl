# Create a transfer

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json post /transfers
paths:
  path: /transfers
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
      path: {}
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
              id:
                allOf:
                  - $ref: '#/components/schemas/Id'
                    readOnly: true
              client_reference_id:
                allOf:
                  - $ref: '#/components/schemas/client_reference_id'
              amount:
                allOf:
                  - description: >-
                      Amount of the transfer, expressed as a decimal string. 
                      Examples include "100.25", "0.1", "1.234567", "1.01" etc.


                      It is denominated in the source currency if that is a fiat
                      currency, or in the fiat currency to which the source
                      currency is pegged.
                    type: string
              on_behalf_of:
                allOf:
                  - description: >-
                      The id of the Bridge customer that you are moving funds on
                      behalf of.
                    type: string
              developer_fee:
                allOf:
                  - description: >-
                      The fee, expressed as a decimal string, represents the
                      amount you wish to reserve for your own account.  This fee
                      is the final amount deducted from what your customer
                      ultimately receives, rather than a percentage.


                      It is denominated in the source currency if that is a fiat
                      currency, or in the fiat currency to which the source
                      currency is pegged.
                    type: string
              developer_fee_percent:
                allOf:
                  - description: >-
                      The fee percent, expressed as a decimal string from `0.0`
                      to `100.0`, represents the percentage of the transfer you
                      wish to reserve for your own account.


                      This field must be set instead of `developer_fee` when
                      using [Flexible
                      Amounts](https://apidocs.bridge.xyz/platform/orchestration/fees-and-mins/devfees#transfers-with-fixed-amounts).
                    type: string
              dry_run:
                allOf:
                  - description: >-
                      Whether to validate the transfer route without creating a
                      transfer. If set to true, a valid transfer will return a
                      `TransferRouteResponse` indicating the transfer would have
                      been valid. The same error response will be returned for
                      an invalid transfer as in the non-dry-run case.
                    type: boolean
              source:
                allOf:
                  - description: >-
                      The source of the transfer, which could be an external
                      bank account, a bridge account, or a crypto wallet
                      address.
                    allOf:
                      - $ref: '#/components/schemas/TransferSource'
                      - properties:
                          from_address:
                            description: >-
                              The crypto wallet address that the customer will
                              send funds from, in order to kick off this
                              transfer.
                            type: string
              destination:
                allOf:
                  - description: >-
                      The destination of the transfer, which could be an
                      external bank account, a bridge account, or a crypto
                      wallet address.
                    allOf:
                      - $ref: '#/components/schemas/TransferDestination'
                      - properties:
                          to_address:
                            description: >-
                              The crypto wallet address that the customer wishes
                              to ultimately receive funds at, in order to
                              complete this transfer
                            type: string
                          wire_message:
                            description: >-
                              A message to be sent with a wire transfer, only
                              allowed when the payment rail is a wire. This
                              message will be validated against 4 lines, each
                              with a max length of 35 char according to the
                              Fedwire standard.
                            type: string
              features:
                allOf:
                  - description: >-
                      Features that should be enabled for this transfer. See
                      [Transfer
                      Features](https://apidocs.bridge.xyz/platform/orchestration/transfers/transfer-features)
                      for more details.
                    type: object
                    properties:
                      flexible_amount:
                        type: boolean
                        description: >-
                          Allows for variable amounts to be accepted. When true,
                          omit `amount` from the request body.
                      static_template:
                        type: boolean
                      allow_any_from_address:
                        type: boolean
            required: true
            refIdentifier: '#/components/schemas/TransferRequest'
            requiredProperties:
              - on_behalf_of
              - source
              - destination
        examples:
          example:
            value:
              client_reference_id: <string>
              amount: <string>
              on_behalf_of: <string>
              developer_fee: <string>
              developer_fee_percent: <string>
              dry_run: true
              source:
                currency: dai
                payment_rail: ach
                payment_scheme: reversed_payment
                external_account_id: <string>
                bridge_wallet_id: <string>
                from_address: <string>
              destination:
                currency: dai
                payment_rail: ach
                external_account_id: <string>
                bridge_wallet_id: <string>
                wire_message: <string>
                sepa_reference: <string>
                swift_reference: <string>
                spei_reference: <string>
                swift_charges: our
                ach_reference: <string>
                blockchain_memo: <string>
                deposit_id: <string>
                to_address: <string>
              features:
                flexible_amount: true
                static_template: true
                allow_any_from_address: true
        description: Transfer object to be created
  response:
    '201':
      application/json:
        schemaArray:
          - type: object
            properties:
              id:
                allOf:
                  - $ref: '#/components/schemas/Id'
                    readOnly: true
              client_reference_id:
                allOf:
                  - $ref: '#/components/schemas/client_reference_id'
              amount:
                allOf:
                  - description: >-
                      Amount of the transfer, expressed as a decimal string. 
                      Examples include "100.25", "0.1", "1.234567", "1.01" etc.


                      It is denominated in the source currency if that is a fiat
                      currency, or in the fiat currency to which the source
                      currency is pegged.
                    type: string
              currency:
                allOf:
                  - description: >-
                      Fiat currency for the transfer amount and developer fee.
                      It's the source currency if that is a fiat currency or the
                      fiat currency to which the source currency is pegged.
                    $ref: '#/components/schemas/EuroInclusiveFiatCurrency'
              on_behalf_of:
                allOf:
                  - description: >-
                      The id of the Bridge customer that you are moving funds on
                      behalf of.
                    type: string
              developer_fee:
                allOf:
                  - description: >-
                      The fee, expressed as a decimal string, represents the
                      amount you wish to reserve for your own account. This fee
                      is the final amount deducted from what your customer
                      ultimately receives, rather than a percentage.


                      It is denominated in the source currency if that is a fiat
                      currency, or in the fiat currency to which the source
                      currency is pegged.
                    type: string
              developer_fee_percent:
                allOf:
                  - description: >-
                      The fee percent, expressed as a decimal string from `0.0`
                      to `100.0`, represents the percentage of the transfer you
                      wish to reserve for your own account.


                      This field must be set instead of `developer_fee` when
                      using [Flexible
                      Amounts](https://apidocs.bridge.xyz/platform/orchestration/fees-and-mins/devfees#transfers-with-fixed-amounts).
                    type: string
              source:
                allOf:
                  - description: >-
                      The source of the transfer, which could be an external
                      bank account, a bridge account, or a crypto wallet address
                    allOf:
                      - $ref: '#/components/schemas/TransferSource'
                      - properties:
                          currency:
                            description: The source currency
                            $ref: '#/components/schemas/EuroInclusiveCurrency'
                          payment_rail:
                            description: The source payment rail
                            $ref: >-
                              #/components/schemas/BridgeWalletSepaSwiftInclusivePaymentRail
                          from_address:
                            description: >-
                              The crypto wallet address that the customer will
                              send funds from, in order to kick off this
                              transfer
                            type: string
              destination:
                allOf:
                  - description: >-
                      The destination of the transfer, which could be an
                      external bank account, a bridge account, or a crypto
                      wallet address
                    allOf:
                      - $ref: '#/components/schemas/TransferDestination'
                      - properties:
                          currency:
                            description: The destination currency
                            $ref: '#/components/schemas/EuroInclusiveCurrency'
                          payment_rail:
                            description: The destination payment rail
                            $ref: '#/components/schemas/SepaSwiftInclusivePaymentRail'
                          to_address:
                            description: >-
                              The crypto wallet address that the customer wishes
                              to ultimately receive funds at, in order to
                              complete this transfer
                            type: string
                          wire_message:
                            description: >-
                              A message to be sent with a wire transfer, only
                              allowed when the payment rail is a wire.  This
                              message will be validated against 4 lines, each
                              with a max length of 35 char according to the
                              Fedwire standard.
                            type: string
                          blockchain_memo:
                            description: >-
                              A message to be sent with a crypto transaction,
                              only allowed when the payment rail is Stellar.
                            type: string
              state:
                allOf:
                  - description: >-
                      Status of the transfer. See [Transfer
                      States](https://apidocs.bridge.xyz/platform/orchestration/transfers/transfer-states)
                      for more details.
                    readOnly: true
                    $ref: '#/components/schemas/TransferState'
              source_deposit_instructions:
                allOf:
                  - readOnly: true
                    description: >-
                      Some transfers require a deposit to be made by the
                      customer before Bridge can start the process. 
                      Instructions for how to kick off the transfer will be
                      included here.  The deposit must match these instructions
                      exactly, or the transfer will fail.
                    allOf:
                      - $ref: '#/components/schemas/DepositInstructions'
                      - properties:
                          currency:
                            description: The source currency
                            $ref: '#/components/schemas/EuroInclusiveCurrency'
                          payment_rail:
                            description: The source payment rail
                            $ref: '#/components/schemas/SepaSwiftInclusivePaymentRail'
                          amount:
                            description: >-
                              Amount of the deposit, expressed as a decimal
                              string. It's denominated in the source currency if
                              that is a fiat currency, or in the fiat currency
                              to which the source currency is pegged. Examples
                              include "100.25", "0.1", "1.234567", "1.01" etc.
                            type: string
                          deposit_message:
                            description: >-
                              The message that the customer MUST include in
                              their `wire memo/message`, `ach push description`,
                              or `sepa reference`.
                            type: string
                          blockchain_memo:
                            description: >-
                              If present, the message that the customer MUST
                              include in their on chain transfer. Only used for
                              memo-based blockchains such as Stellar and Tron
                            type: string
              receipt:
                allOf:
                  - description: Receipt information of a transfer
                    $ref: '#/components/schemas/Receipt'
              return_details:
                allOf:
                  - readOnly: true
                    description: Return information, if the transfer has been returned.
                    $ref: '#/components/schemas/TransferReturnDetails'
              created_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of creation of the transfer
                    format: date-time
              updated_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of update of the transfer
                    format: date-time
            refIdentifier: '#/components/schemas/TransferResponse'
            requiredProperties:
              - id
              - amount
              - developer_fee
              - currency
              - on_behalf_of
              - source
              - destination
              - state
              - receipt
              - created_at
              - updated_at
          - type: object
            properties:
              state:
                allOf:
                  - type: string
                    enum:
                      - valid
                      - invalid
              notes:
                allOf:
                  - type: array
                    items:
                      type: string
            refIdentifier: '#/components/schemas/TransferRouteResponse'
            requiredProperties:
              - state
              - notes
        examples:
          SuccessfulOfframpTransferResponse:
            summary: A successful offramp transfer object
            value:
              id: transfer_123
              client_reference_id: client_transfer_id_123
              state: awaiting_funds
              on_behalf_of: cust_123
              amount: '75.0'
              developer_fee: '0.0'
              source:
                payment_rail: ethereum
                currency: usdc
                from_address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
              destination:
                payment_rail: ach
                currency: usd
                external_account_id: ext_123
              source_deposit_instructions:
                payment_rail: ethereum
                amount: '75.0'
                currency: usdc
                from_address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
                to_address: '0xb794f5ea0ba39494ce839613fffba74279579268'
              receipt:
                initial_amount: '75.0'
                developer_fee: '0.0'
                exchange_fee: '0.0'
                subtotal_amount: '75.0'
                gas_fe: '0.0'
                final_amount: '75.0'
                url: >-
                  https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
          SuccessfulOfframpWithMemoTransferResponse:
            summary: >-
              A successful offramp transfer object for a blockchain that
              requires a memo (e.g. Tron, Stellar)
            value:
              id: transfer_123
              client_reference_id: client_transfer_id_123
              state: awaiting_funds
              on_behalf_of: cust_123
              amount: '75.0'
              developer_fee: '0.0'
              source:
                payment_rail: tron
                currency: usdt
                from_address: TFCVwYhQxMXTeFGmWb45uMk1qsJ4DRMPVS
              destination:
                payment_rail: ach
                currency: usd
                external_account_id: ext_123
              source_deposit_instructions:
                payment_rail: tron
                amount: '75.0'
                currency: usdc
                from_address: TFCVwYhQxMXTeFGmWb45uMk1qsJ4DRMPVS
                to_address: TUEB3vjcMx7mPvc8DmeDLevZU3wEnkZ1zs
                blockchain_memo: BRGEXAMPLEMEMO
              receipt:
                initial_amount: '75.0'
                developer_fee: '0.0'
                exchange_fee: '0.0'
                subtotal_amount: '75.0'
                gas_fe: '0.0'
                final_amount: '75.0'
                url: >-
                  https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
          SuccessfulWireOnrampTransferResponse:
            summary: A successful wire onramp transfer object
            value:
              id: transfer_123
              client_reference_id: client_transfer_id_123
              state: pending
              on_behalf_of: cust_123
              amount: '75.0'
              developer_fee: '0.0'
              source:
                payment_rail: wire
                currency: usd
                external_account_id: null
                bank_beneficiary_name: Sender name, if available
                bank_beneficiary_address: Sender address, if available
                bank_routing_number: Sender routing, if available
                bank_name: Sender bank, if available
                imad: IMAD of incoming wire, if available
                omad: OMAD of incoming wire, if available (deprecated)
              destination:
                payment_rail: ethereum
                currency: usdc
                external_account_id: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
              source_deposit_instructions:
                payment_rail: wire
                amount: '75.0'
                currency: usd
                deposit_message: BVI7depositmessage
                bank_name: Bank name
                bank_address: Bank address
                bank_routing_number: '123456789'
                bank_account_number: '1234567890'
                bank_beneficiary_name: Bank beneficiary
                bank_beneficiary_address: Bank beneficiary address
              receipt:
                initial_amount: '75.0'
                developer_fee: '0.0'
                exchange_fee: '0.0'
                subtotal_amount: '75.0'
                gas_fee: '0.0'
                final_amount: '75.0'
                url: >-
                  https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
          SuccessfulAchOnrampTransferResponse:
            summary: A successful ACH onramp transfer object
            value:
              id: transfer_123
              client_reference_id: client_transfer_id_123
              state: pending
              on_behalf_of: cust_123
              amount: '75.0'
              developer_fee: '0.0'
              source:
                payment_rail: ach_push
                currency: usd
                external_account_id: null
                description: ACH description, if available
              destination:
                payment_rail: ethereum
                currency: usdc
                external_account_id: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
              source_deposit_instructions:
                payment_rail: ach_push
                amount: '75.0'
                currency: usd
                deposit_message: BVI7depositmessage
                bank_name: Bank name
                bank_address: Bank address
                bank_routing_number: '123456789'
                bank_account_number: '1234567890'
                bank_beneficiary_name: Bank beneficiary
                bank_beneficiary_address: Bank beneficiary address
              receipt:
                initial_amount: '75.0'
                developer_fee: '0.0'
                exchange_fee: '0.0'
                subtotal_amount: '75.0'
                gas_fee: '0.0'
                final_amount: '75.0'
                url: >-
                  https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
          SuccessfulSepaOnrampTransferResponse:
            summary: A successful SEPA onramp transfer object
            value:
              id: transfer_123
              client_reference_id: client_transfer_id_123
              state: pending
              on_behalf_of: cust_123
              amount: '75.0'
              developer_fee: '0.0'
              source:
                payment_rail: sepa
                currency: eur
                external_account_id: null
              destination:
                payment_rail: ethereum
                currency: usdc
                external_account_id: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
              source_deposit_instructions:
                payment_rail: sepa
                amount: '75.0'
                currency: eur
                deposit_message: BRG7depositmessage
                bank_name: Bank name
                bank_address: Bank address
                iban: '123456789'
                bic: '1234567890'
                account_holder_name: Bank account holder name
              receipt:
                initial_amount: '75.0'
                developer_fee: '0.0'
                exchange_fee: '0.0'
                gas_fee: '0.0'
                url: >-
                  https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
          SuccessfulSepaOfframpTransferResponse:
            summary: A successful SEPA offramp transfer object
            value:
              id: transfer_123
              client_reference_id: client_transfer_id_123
              state: awaiting_funds
              on_behalf_of: cust_123
              amount: '75.0'
              developer_fee: '0.0'
              source:
                payment_rail: ethereum
                currency: usdc
                from_address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
              destination:
                payment_rail: sepa
                currency: eur
                external_account_id: ext_123
                sepa_reference: SEPA reference
              source_deposit_instructions:
                payment_rail: ethereum
                amount: '75.0'
                currency: usdc
                from_address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
                to_address: '0xb794f5ea0ba39494ce839613fffba74279579268'
              receipt:
                initial_amount: '75.0'
                developer_fee: '0.0'
                exchange_fee: '0.0'
                subtotal_amount: '75.0'
                gas_fe: '0.0'
                final_amount: '68.27'
                url: >-
                  https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
          ValidTransferRouteResponse:
            summary: A valid transfer route response
            value:
              state: valid
              notes:
                - This is a valid transfer route
        description: Transfer object created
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
    '403':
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
          TransferAmlErrorExample:
            summary: An AML violation error response
            value:
              code: aml_violation
              message: Failed AML Screening
        description: >-
          The transfer has failed due to an AML violation (anti-money
          laundering).  Reach out to Bridge for more information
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
    client_reference_id:
      description: >-
        A client-provided reference ID that uniquely identifies a resource in
        the client's system
      type: string
      minLength: 1
      maxLength: 256
    DepositId:
      description: A UUID that uniquely identifies a deposit
      type: string
      pattern: '[a-z0-9]*'
      minLength: 1
      maxLength: 42
    Omad:
      description: (Wire only) The OMAD of a wire transfer, if available
      type: string
      pattern: '[a-z0-9]*'
      minLength: 1
      maxLength: 40
      deprecated: true
    Imad:
      description: (Wire only) The IMAD of a wire transfer, if available
      type: string
      pattern: '[a-z0-9]*'
      minLength: 1
      maxLength: 40
    Uetr:
      description: The UETR of this SEPA transaction, for tracing purposes.
      type: string
      readOnly: true
      minLength: 36
      maxLength: 36
    TraceNumber:
      description: The trace number of an ACH transfer
      type: string
      pattern: '[0-9]'
      minLength: 15
      maxLength: 15
    TrackingNumber:
      description: The clave de rastreo or tracking number of a SPEI transaction
      type: string
      pattern: '[A-Za-z0-9]'
      minLength: 1
      maxLength: 30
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
    SwiftReference:
      description: >-
        A payment reference message or remittance information to be included in
        a SWIFT transaction. It can have at most 4 lines (separated by "\n"),
        each line with a max length of 35 chars. The allowed characters are
        `a-z`, `A-Z`, `0-9`, special characters (`/` `-` `?` `:` `(` `)` `.` `,`
        `'` `+`), and space
      type: string
      minLength: 1
      maxLength: 190
    SpeiReference:
      description: >-
        A payment reference message or remittance information to be included in
        a SPEI transaction. The allowed characters are alphanumeric `a-z`,
        `A-Z`, `0-9`, and space
      type: string
      minLength: 1
      maxLength: 40
    SwiftCharges:
      description: >-
        Use `our` for all charges to be borne by the sender, and `sha` for them
        to be shared between the sender and receiver.
      type: string
      enum:
        - our
        - sha
    AchReference:
      description: >-
        A reference message to be sent with an ACH transaction. It can be at
        most 10 characters, A-Z, a-z, 0-9, and spaces.
      type: string
      minLength: 1
      maxLength: 10
    TransferReturnDetails:
      properties:
        reason:
          description: >-
            The reason for the return, as given by the returning financial
            institution.
          type: string
        refund_reference_id:
          description: >-
            A unique identifier (such as transaction hash) for the refund
            transaction.
          type: string
    Receipt:
      required:
        - initial_amount
        - developer_fee
        - exchange_fee
        - subtotal_amount
      properties:
        initial_amount:
          description: >-
            The initial amount of the transfer, represented as a decimal string.
            Examples include "100.25", "0.1", "1.234567", "1.01" etc.


            It's denominated in the transfer's fiat currency (see the top-level
            `currency` field for more info)
          type: string
        developer_fee:
          description: >-
            The fee, expressed as a decimal string, represents the amount you
            wish to reserve for your own account.  This fee is the final amount
            deducted from what your customer ultimately receives, rather than a
            percentage.


            It is denominated in the transfer's fiat currency (see the top-level
            `currency` field for more info).
          type: string
        exchange_fee:
          description: >-
            The fee, expressed as a decimal string, represents the amount Bridge
            charges for facilitating the transfer.  This is the final amount to
            take out of what is ultimately received by your customer, not a
            percentage.


            It's denominated in the transfer's fiat currency (see top-level
            `currency` field for more info).
          type: string
        subtotal_amount:
          description: >-
            The initial amount of the transfer less fixed fees (including the
            developer_fee and exchange_fee). Examples include "100.25", "0.1",
            "1.234567", "1.01" etc.


            It's denominated in the transfer's fiat currency (see top-level
            `currency` field for more info).
          type: string
        remaining_prefunded_balance:
          description: >-
            For Prefunded Accounts, this value will represent the remaining
            account balance after the transfer.
          type: string
        gas_fee:
          description: >-
            The fee, expressed as a decimal string. It's deducted from the
            withdrawn amount to pay for gas.  Only nonzero to crypto withdrawals
            that cost gas (e.g. USDT or DAI), and only known when the
            transaction is confirmed on-chain.  Will be missing if not yet
            known.


            It's denominated in the fiat currency to which the destination
            currency is pegged.
          type: string
        final_amount:
          description: >-
            The final amount of the transfer, expressed as a decimal string,
            equal to the subtotal_amount minus any gas fees.  If the gas fee is
            not known, this field will be missing.  Examples include "100.25",
            "0.1", "1.234567", "1.01" etc.


            It's denominated in the destination currency if that is a fiat
            currency or the fiat currency to which the destination currency is
            pegged.
          type: string
        source_tx_hash:
          description: >-
            The hash of the on-chain deposit to the source address, where
            applicable
        destination_tx_hash:
          description: >-
            The hash of the on-chain transfer to the destination address, where
            applicable
        exchange_rate:
          description: >-
            The effective exchange rate can be calculated by dividing the
            converted amount by the amount available for conversion after
            deducting the developer fee. This rate includes a currency
            conversion spread and is subject to a rounding precision loss during
            the calculation. Currently it's populated for SEPA onramp/offramp
            transfers only.
        url:
          description: The URL of a user-facing copy of the receipt.
          type: string
    TransferSource:
      required:
        - currency
        - payment_rail
      properties:
        currency:
          description: |-
            When `eur` is specified as the source currency:
              1. the source rail must be `sepa`;
              2. only `usdc` or `eurc` are supported as the destination currency
          $ref: '#/components/schemas/EuroInclusiveCurrency'
        payment_rail:
          description: |-
            When `sepa` is specified as the source rail:
              1. the source currency must be `eur`;
              2. only `usdc` or `eurc` are supported as the destination currency
          $ref: '#/components/schemas/BridgeWalletSepaSwiftInclusivePaymentRail'
        payment_scheme:
          description: >-
            (SEPA only) The payment scheme used for this transaction, such as
            SEPA Credit Transfer or SEPA Instant
          $ref: '#/components/schemas/PaymentScheme'
        external_account_id:
          $ref: '#/components/schemas/Id'
        omad:
          $ref: '#/components/schemas/Omad'
          readOnly: true
        imad:
          $ref: '#/components/schemas/Imad'
          readOnly: true
        bank_beneficiary_name:
          description: >-
            (Wire only) The name of the beneficiary of the bank account that the
            customer sent the deposit to
          type: string
          readOnly: true
        bank_beneficiary_address:
          description: >-
            (Wire only) The address of the beneficiary of the bank account that
            the customer sent the deposit to
          type: string
          readOnly: true
        bank_routing_number:
          description: >-
            (Wire only) The routing number of the bank that the customer sent
            the deposit to
          type: string
          readOnly: true
        bank_name:
          description: >-
            (Wire only) The name of the bank that the customer sent the deposit
            to
          type: string
          readOnly: true
        originator_name:
          description: (Wire only) The originator name of this wire
          type: string
          readOnly: true
        originator_address:
          description: (Wire only) The originator address of this wire
          type: string
          readOnly: true
        wire_message:
          description: (Wire only) The memo for this wire
          type: string
          readOnly: true
        bridge_wallet_id:
          description: (Bridge Wallet only) The ID of the Bridge Wallet to draw funds from
          $ref: '#/components/schemas/Id'
        sender_name:
          description: >-
            (ACH only) The name of the business or individual who initiated the
            transaction
          type: string
          readOnly: true
        sender_bank_routing_number:
          description: >-
            (ACH only) The routing number of the entity that initiated this ACH
            transaction
          type: string
          readOnly: true
        description:
          description: (ACH only) The description of the deposit that the customer sent
          type: string
          readOnly: true
        tracking_number:
          $ref: '#/components/schemas/TrackingNumber'
          readOnly: true
    TransferDestination:
      required:
        - currency
        - payment_rail
      properties:
        currency:
          description: >-
            When `eur` is specified as the destination currency, the destination
            rail must be `sepa`.
          $ref: '#/components/schemas/EuroInclusiveCurrency'
        payment_rail:
          description: >-
            When `sepa` is specified as the destination payment rail, the
            destination currency must be `eur`; when `swift` is specified as the
            destination payment rail, the destination currency must be `usd`.
          $ref: '#/components/schemas/SepaSwiftInclusiveOfframpPaymentRail'
        external_account_id:
          description: >-
            External bank account Bridge should send the funds to. The currency
            associated with the External Account must match the destination
            currency.
          $ref: '#/components/schemas/Id'
        bridge_wallet_id:
          description: >-
            The Bridge Wallet to which Bridge will send the funds. The chain
            associated with the Bridge Wallet must match the destination payment
            rail.
          $ref: '#/components/schemas/Id'
        omad:
          $ref: '#/components/schemas/Omad'
          readOnly: true
        imad:
          $ref: '#/components/schemas/Imad'
          readOnly: true
        trace_number:
          $ref: '#/components/schemas/TraceNumber'
          readOnly: true
        wire_message:
          $ref: '#/components/schemas/WireMessage'
        sepa_reference:
          $ref: '#/components/schemas/SepaReference'
        swift_reference:
          $ref: '#/components/schemas/SwiftReference'
        spei_reference:
          $ref: '#/components/schemas/SpeiReference'
        swift_charges:
          description: >-
            Which party will bear the charges for the SWIFT transaction. When
            left blank, `sha` will be used as the default.
          $ref: '#/components/schemas/SwiftCharges'
        ach_reference:
          $ref: '#/components/schemas/AchReference'
        uetr:
          $ref: '#/components/schemas/Uetr'
        blockchain_memo:
          type: string
          description: >-
            The memo to include when sending funds on chain. Only allowed for
            blockchains that support memos such as Stellar
        deposit_id:
          $ref: '#/components/schemas/DepositId'
        tracking_number:
          $ref: '#/components/schemas/TrackingNumber'
          readOnly: true
        sending_institution_name:
          description: The name of the institution sending the funds
          type: string
          readOnly: true
    DepositInstructions:
      readOnly: true
      required:
        - payment_rail
        - amount
        - currency
      properties:
        payment_rail:
          description: >-
            The payment rail that Bridge is expecting funds to arrive on.  For a
            crypto based source on the transfer, this is the chain, i.e.
            ethereum or polygon
          $ref: '#/components/schemas/PaymentRail'
        amount:
          description: >-
            Amount of the deposit, represented as a dollar denominated string.
            Examples include "100.25", "0.1", "1.234567", "1.01" etc.
          type: string
        currency:
          $ref: '#/components/schemas/Currency'
        from_address:
          description: >-
            The crypto wallet address that the customer will send funds from, in
            order to kick off this transfer
          type: string
        to_address:
          description: >-
            The crypto wallet address the customer will send funds to in order
            to initiate the payment processing
          type: string
        deposit_message:
          description: >-
            The message that the customer MUST include in their wire
            memo/message or ach push description
          type: string
        bank_name:
          description: The name of the bank that the customer should send the deposit to
          type: string
        bank_address:
          description: >-
            The address of the bank that the customer should send the deposit
            to. For SEPA, the country in this address should be used for sending
            the deposit
          type: string
        bank_routing_number:
          description: >-
            The routing number of the bank that the customer should send the
            deposit to
          type: string
        bank_account_number:
          description: >-
            The account number of the bank that the customer should send the
            deposit to
          type: string
        bank_beneficiary_name:
          description: >-
            The name of the beneficiary of the bank account that the customer
            should send the deposit to
          type: string
        bank_beneficiary_address:
          description: >-
            The address of the beneficiary of the bank account that the customer
            should send the deposit to
          type: string
        iban:
          description: >-
            For SEPA, the International Bank Account Number (IBAN) that the
            customer should use to send the deposit
          type: string
        bic:
          description: >-
            For SEPA, the Bank Identifier Code (BIC) that the customer should
            use to send the deposit
          type: string
        clabe:
          description: >-
            For SPEI, the CLABE (account number) that the customer should use to
            send the deposit
          type: string
        account_holder_name:
          description: >-
            For SEPA, the name of the bank account holder that the customer
            should use to send the deposit
          type: string
    EuroInclusiveFiatCurrency:
      type: string
      enum:
        - usd
        - eur
        - mxn
    Currency:
      type: string
      enum:
        - usdb
        - usdc
        - usdt
        - dai
        - usd
        - pyusd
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
    PaymentScheme:
      type: string
      enum:
        - reversed_payment
        - sepa_credit
        - sepa_instant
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
    BridgeWalletSepaSwiftInclusivePaymentRail:
      type: string
      enum:
        - ach
        - wire
        - ach_push
        - ach_same_day
        - arbitrum
        - avalanche_c_chain
        - base
        - bridge_wallet
        - ethereum
        - optimism
        - polygon
        - sepa
        - solana
        - spei
        - stellar
        - swift
        - tron
    SepaSwiftInclusiveOfframpPaymentRail:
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
    TransferState:
      type: string
      enum:
        - awaiting_funds
        - in_review
        - funds_received
        - payment_submitted
        - payment_processed
        - canceled
        - undeliverable
        - returned
        - refunded

````