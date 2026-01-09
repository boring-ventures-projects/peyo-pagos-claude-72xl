# Get drain history of a Liquidation Address

> Get drain history of a Liquidation Address

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}/liquidation_addresses/{liquidationAddressID}/drains
paths:
  path: /customers/{customerID}/liquidation_addresses/{liquidationAddressID}/drains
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
      query:
        limit:
          schema:
            - type: integer
              description: The number of items to return (default of 10, max of 100)
        starting_after:
          schema:
            - type: string
              description: >-
                This is a drain id. If this is specified, the next page that
                starts with a drain right AFTER the specified drain id on the
                drain timeline, which is always ordered from the newest to the
                oldest by creation time, will be returned. This also implies
                that drains older than the specified drain id will be returned
                (shouldn't be set if ending_before is set)
        ending_before:
          schema:
            - type: string
              description: >-
                This is a drain id. If this is specified, the previous page that
                ends with a drain right BEFORE the specified drain id on the
                drain timeline, which is always ordered from the newest to the
                oldest by creation time, will be returned. This also implies
                that drains newer than the specified drain id will be returned
                (shouldn't be set if starting_after is set)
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
              data:
                allOf:
                  - $ref: '#/components/schemas/Drain'
        examples:
          DrainsToCryptoFound:
            summary: >-
              A successful get request for a Liquidation Address's drain to
              crypto
            value:
              count: 1
              data:
                - id: la_123
                  amount: '100.25'
                  customer_id: cust_123
                  liquidation_address_id: la_456
                  currency: usdc
                  state: funds_received
                  created_at: '2020-01-01T00:00:00.000Z'
                  updated_at: '2020-01-01T00:00:00.000Z'
                  deposit_tx_hash: >-
                    0xc13d7905be5c989378a945487cd2a1193627ae606009e28e296d48ddaec66162
                  destination:
                    payment_rail: ethereum
                    currency: usdt
                    to_address: '0xb794f5ea0ba39494ce839613fffba74279579268'
                  destination_tx_hash: '0xdeadbeef'
                  receipt:
                    initial_amount: '100.25'
                    developer_fee: '0.2'
                    subtotal_amount: '100.05'
                    exchange_rate: '1.000000'
                    converted_amount: '100.05'
                    outgoing_amount: '100.05'
                    destination_currency: usd
                    url: >-
                      https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
          DrainsToFiatFound:
            summary: A successful get request for a Liquidation Address's drain to fiat
            value:
              count: 1
              data:
                - id: la_123
                  amount: '100.25'
                  customer_id: cust_123
                  liquidation_address_id: la_456
                  currency: usdc
                  state: funds_received
                  created_at: '2020-01-01T00:00:00.000Z'
                  updated_at: '2020-01-01T00:00:00.000Z'
                  deposit_tx_hash: >-
                    0xc13d7905be5c989378a945487cd2a1193627ae606009e28e296d48ddaec66162
                  destination:
                    payment_rail: wire
                    currency: usd
                    external_account_id: ext_acct_789
                    wire_message: a wire message
                    imad: '123456'
                  receipt:
                    initial_amount: '100.25'
                    developer_fee: '0.2'
                    subtotal_amount: '100.05'
                    exchange_rate: '1.000000'
                    converted_amount: '100.05'
                    outgoing_amount: '100.05'
                    destination_currency: usd
                    url: >-
                      https://dashboard.bridge.xyz/transaction/00000000-0000-0000-0000-000000000000/receipt/00000000-0000-0000-0000-000000000000
        description: List of drains (the returned list is empty if none found)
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
    DrainReceipt:
      required:
        - initial_amount
        - developer_fee
        - exchange_rate
        - subtotal_amount
        - converted_amount
        - outgoing_amount
        - destination_currency
      properties:
        initial_amount:
          description: >-
            The initial amount of the drain, denominated in the fiat currency to
            which the currency of the Liquidation Address is pegged. Examples
            include "100.25", "0.1", "1.234567", "1.000000000000000001" etc.
          type: string
        developer_fee:
          description: >-
            The developer fee, denominated in the fiat currency to which the
            currency of the Liquidation Address is pegged. This fee is a
            specific amount deducted from the initial total before conversion,
            rather than a percentage.
          type: string
        subtotal_amount:
          description: >-
            The initial amount of the drain less the `developer_fee`,
            denominated in the fiat currency to which the Liquidation Address
            currency is pegged. Examples include "100.25", "0.1", "1.234567",
            "1.000000000000000001" etc.
          type: string
        gas_fee:
          description: >-
            The fee that is deducted from the withdrawn amount to pay for gas. 
            Only included for crypto withdrawals that cost gas (e.g. USDT or
            DAI). It's denominated in the fiat currency to which the destination
            currency is pegged.
          type: string
        converted_amount:
          description: >-
            The converted amount of the drain. It's denominated in the
            destination currency or its pegged fiat currency.
          type: string
        exchange_rate:
          description: >-
            The effective exchange rate that can be calculated by dividing the
            converted amount by the amount available for conversion after
            deducting the developer fee.
        outgoing_amount:
          description: >-
            The final amount of the drain, equal to the `converted_amount` minus
            any gas fees. It's denominated in the destination currency or its
            pegged fiat currency.
          type: string
        destination_currency:
          $ref: '#/components/schemas/Currency'
          description: The currency of the fund sent to the customer.
        url:
          description: The URL of a user-facing copy of the receipt.
          type: string
    DrainDestination:
      required:
        - payment_rail
        - currency
      properties:
        payment_rail:
          $ref: '#/components/schemas/PaymentRail'
        currency:
          $ref: '#/components/schemas/Currency'
        to_address:
          description: >-
            The crypto wallet address that the customer will ultimately receive
            funds at
          type: string
        blockchain_memo:
          description: >-
            The memo to include in the transaction, for blockchains that support
            memos only
          type: string
        external_account_id:
          description: External bank account to which Bridge will send the funds.
          $ref: '#/components/schemas/Id'
        wire_message:
          description: A message to be sent with a wire transfer.
          $ref: '#/components/schemas/WireMessage'
        sepa_reference:
          $ref: '#/components/schemas/SepaReference'
        spei_reference:
          $ref: '#/components/schemas/SpeiReference'
        ach_reference:
          $ref: '#/components/schemas/AchReference'
        imad:
          $ref: '#/components/schemas/Imad'
        trace_number:
          $ref: '#/components/schemas/TraceNumber'
          readOnly: true
        tracking_number:
          $ref: '#/components/schemas/TrackingNumber'
          readOnly: true
        sending_institution_name:
          description: The name of the institution sending the funds
          type: string
          readOnly: true
        uetr:
          $ref: '#/components/schemas/Uetr'
    DrainReturnDetails:
      properties:
        reason:
          description: >-
            The reason for the return, as given by the returning financial
            institution.
          type: string
    Drain:
      required:
        - id
        - customer_id
        - liquidation_address_id
        - amount
        - currency
        - state
      properties:
        id:
          $ref: '#/components/schemas/Id'
          readOnly: true
        amount:
          description: >-
            Amount of the drain, represented as a dollar denominated string.
            Examples include "100.25", "0.1", "1.234567", "1.01" etc.
          type: string
        customer_id:
          $ref: '#/components/schemas/Id'
          readOnly: true
        liquidation_address_id:
          $ref: '#/components/schemas/Id'
          readOnly: true
        currency:
          $ref: '#/components/schemas/EuroInclusiveCurrency'
        state:
          description: Status of the drain
          readOnly: true
          $ref: '#/components/schemas/TransactionStatus'
        created_at:
          readOnly: true
          type: string
          description: Time of creation of the drain
          format: date-time
        updated_at:
          readOnly: true
          type: string
          description: Time of last update of the drain
          format: date-time
        deposit_tx_hash:
          readOnly: true
          type: string
          description: Hash of the Liquidation Address deposit that triggered this drain
        from_address:
          readOnly: true
          type: string
          description: The blockchain address that sent funds to the Liquidation Address
        source_payment_rail:
          readOnly: true
          type: string
          description: The source payment rail where the funds originated from
        destination:
          readOnly: true
          description: Destination information of a drain.
          $ref: '#/components/schemas/DrainDestination'
        destination_tx_hash:
          readOnly: true
          type: string
          description: Hash of withdrawal of funds to the destination
        refund_tx_hash:
          readOnly: true
          type: string
          description: Hash of refund, if the drain has been returned
        return_details:
          readOnly: true
          description: Return information, if the drain has been returned.
          $ref: '#/components/schemas/DrainReturnDetails'
        receipt:
          readOnly: true
          description: Receipt information of a drain.
          $ref: '#/components/schemas/DrainReceipt'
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
    TransactionStatus:
      type: string
      enum:
        - awaiting_funds
        - in_review
        - funds_received
        - payment_submitted
        - payment_processed
        - canceled
        - error
        - undeliverable
        - returned
        - refunded

````