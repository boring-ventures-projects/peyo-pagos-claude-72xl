# Virtual Account Activity

> History of activity for a Virtual Account

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}/virtual_accounts/{virtualAccountID}/history
paths:
  path: /customers/{customerID}/virtual_accounts/{virtualAccountID}/history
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
        virtualAccountID:
          schema:
            - type: string
              required: true
              description: A UUID that uniquely identifies a resource
              maxLength: 42
              minLength: 1
      query:
        deposit_id:
          schema:
            - type: string
              required: false
              description: >-
                The deposit id associated with the events. Cannot be passed if
                deposit_ids is also passed
        deposit_ids:
          schema:
            - type: array
              items:
                allOf:
                  - type: string
              required: false
              description: >-
                The deposit ids associated with the events. Pass a list of
                deposit ids like "deposit_ids[]=id1&deposit_ids[]=id2". Cannot
                be passed if deposit_id is also passed
        tx_hash:
          schema:
            - type: string
              required: false
              description: The hash of the transaction
        limit:
          schema:
            - type: integer
              description: The number of items to return (default of 10, max of 100)
        starting_after:
          schema:
            - type: string
              description: >-
                This is an event id. If this is specified, the next page that
                starts with an event right AFTER the specified event id on the
                event timeline, which is always ordered from the newest to the
                oldest by creation time, will be returned. This also implies
                that events older than the specified event id will be returned
                (shouldn't be set if ending_before is set)
        ending_before:
          schema:
            - type: string
              description: >-
                This is an event id. If this is specified, the previous page
                that ends with an event right BEFORE the specified event id on
                the event timeline, which is always ordered from the newest to
                the oldest by creation time, will be returned. This also implies
                that events newer than the specified event id will be returned
                (shouldn't be set if starting_after is set)
        event_type:
          schema:
            - type: enum<string>
              enum:
                - funds_received
                - payment_submitted
                - payment_processed
                - in_review
                - refund
                - microdeposit
                - account_update
                - deactivation
                - activation
              required: false
              description: Filter history by event type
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
                  - type: integer
                    description: The number of events returned
              data:
                allOf:
                  - type: array
                    minItems: 0
                    items:
                      $ref: '#/components/schemas/VirtualAccountEvent'
            title: Virtual Account history
            requiredProperties:
              - count
              - data
        examples:
          History:
            summary: A list of event history for the Virtual Account
            value:
              count: 2
              data:
                - value:
                    id: va_event_456
                    customer_id: cust_alice
                    virtual_account_id: va_123
                    type: payment_submitted
                    amount: '120.0'
                    currency: usd
                    developer_fee_amount: '1.25'
                    exchange_fee_amount: '2.2'
                    subtotal_amount: '120.0'
                    gas_fee: '0.0'
                    deposit_id: deposit_123
                    created_at: '2024-01-01T00:00:00.000Z'
                    destination_tx_hash: '0xdeadbeef'
                    source:
                      payment_rail: ach_push
                      description: ACH description
                      sender_name: >-
                        The name of the business or individual who initiated the
                        ACH
                      sender_bank_routing_number: >-
                        The routing number of the entity that initiated this ACH
                        transaction
                      trace_number: >-
                        The unique, a 15-digit number associated with each ACH
                        transaction that is used for tracking and reconciling
                        transactions
                - value:
                    id: va_event_123
                    customer_id: cust_alice
                    virtual_account_id: va_123
                    type: funds_received
                    amount: '123.45'
                    currency: usd
                    developer_fee_amount: '0.0'
                    exchange_fee_amount: '0.0'
                    subtotal_amount: '123.45'
                    gas_fee: '0.0'
                    deposit_id: deposit_123
                    created_at: '2024-01-01T00:00:00.000Z'
                    source:
                      payment_rail: ach_push
                      description: ACH description
                      sender_name: >-
                        The name of the business or individual who initiated the
                        ACH
                      sender_bank_routing_number: >-
                        The routing number of the entity that initiated this ACH
                        transaction
                      trace_number: >-
                        The unique, a 15-digit number associated with each ACH
                        transaction that is used for tracking and reconciling
                        transactions
                - value:
                    id: va_event_789
                    customer_id: cust_alice
                    virtual_account_id: va_456
                    type: payment_processed
                    amount: '123.45'
                    currency: usdc
                    developer_fee_amount: '0.0'
                    exchange_fee_amount: '0.0'
                    subtotal_amount: '123.45'
                    gas_fee: '0.0'
                    deposit_id: deposit_789
                    created_at: '2025-06-01T00:00:00.000Z'
                    source:
                      payment_rail: spei
                      description: Receiving CLABE | clave de rastreo | SPEI reference
                      tracking_number: >-
                        The unique tracking number or clave de rastreo for this
                        SPEI transaction
                      sender_name: >-
                        The name of the business or individual who initiated the
                        SPEI credit
                      reference: >-
                        The reference or concepto de pago for this SPEI
                        transaction
        description: List of Virtual Account events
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
    VirtualAccountEvent:
      required:
        - id
      properties:
        id:
          $ref: '#/components/schemas/Id'
          readOnly: true
        type:
          type: string
          description: The type of activity
          enum:
            - funds_scheduled
            - funds_received
            - payment_submitted
            - payment_processed
            - in_review
            - refund
            - microdeposit
            - account_update
            - deactivation
            - activation
        customer_id:
          $ref: '#/components/schemas/Id'
          description: >-
            The id of the Bridge customer that this Virtual Account event
            belongs to
          type: string
          minLength: 1
          readOnly: true
        virtual_account_id:
          $ref: '#/components/schemas/Id'
          description: >-
            The id of the Virtual Account that this Virtual Account event
            belongs to
          type: string
          minLength: 1
          readOnly: true
        amount:
          type: string
          description: >-
            Amount for that event, represented as a dollar denominated string.
            Examples include "100.25", "0.1", "1.234567" etc. For "incoming"
            events such as funds_received or under_review, this is the initial
            amount received. For "outgoing" events such as payment_submitted and
            payment_processed, this is the amount of funds sent to the
            destination. For non-transactional events such as account_update,
            this will be zero.
        currency:
          $ref: '#/components/schemas/Currency'
        developer_fee_amount:
          type: string
          description: >-
            Amount of the developer fee if any, represented as a dollar
            denominated string. This is the final amount taken out of what is
            ultimately received by your customer, not a percentage. Examples
            include "100.25", "0.1", "1.234567" etc.
        exchange_fee_amount:
          type: string
          description: >-
            Amount of the exchange fee if any, represented as a dollar
            denominated string. Examples include "100.25", "0.1", "1.234567"
            etc.
        subtotal_amount:
          type: string
          description: >-
            Amount of the subtotal, represented as a dollar denominated string.
            Examples include "100.25", "0.1", "1.234567" etc.
        gas_fee:
          type: string
          description: >-
            Amount of the gas fee if any, represented as a dollar denominated
            string. Examples include "100.25", "0.1", "1.234567" etc.
        deposit_id:
          type: string
          description: >-
            The id of the deposit related to this event. This id can be used to
            link multiple events to the same transaction. Omitted for some
            `refund` cases.
        destination_tx_hash:
          type: string
          description: The hash of the on-chain transfer to the destination address
        destination_payment_rail:
          type: string
          description: The destination payment rail where the funds are deposited to
        source:
          $ref: '#/components/schemas/VirtualAccountEventSource'
        created_at:
          readOnly: true
          type: string
          description: Time of creation of the event
          format: date-time
        receipt:
          readOnly: true
          description: >-
            Receipt information of a virtual account event. Available for drain
            and payment_processed events.
          $ref: '#/components/schemas/Receipt'
    VirtualAccountEventSource:
      required:
        - payment_rail
      properties:
        payment_rail:
          $ref: '#/components/schemas/VirtualAccountSourcePaymentRails'
        description:
          description: >-
            (ACH and SPEI only) The description of the deposit that the customer
            sent
          type: string
          readOnly: true
        sender_name:
          description: >-
            (ACH, SEPA, and SPEI only) The name of the business or individual
            who initiated the transaction
          type: string
          readOnly: true
        sender_bank_routing_number:
          description: >-
            (ACH only) The routing number of the entity that initiated this ACH
            transaction
          type: string
          readOnly: true
        trace_number:
          description: >-
            (ACH only) The unique, a 15-digit number associated with each ACH
            transaction that is used for tracking and reconciling transactions
          type: string
          readOnly: true
        bank_routing_number:
          description: >-
            (Wire only) The routing number of the bank that sent the wire to the
            Virtual Account
          type: string
          readOnly: true
        bank_name:
          description: (Wire only) The name of the bank that sent the wire
          type: string
          readOnly: true
        bank_beneficiary_name:
          description: (Wire only) The beneficiary name of this wire
          type: string
          readOnly: true
        bank_beneficiary_address:
          description: (Wire only) The beneficiary address of this wire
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
        imad:
          $ref: '#/components/schemas/Imad'
          readOnly: true
        bic:
          description: (SEPA only) The BIC of the bank that initiated this transaction
          type: string
          readOnly: true
        iban:
          description: >-
            (SEPA only) The full IBAN of the account that initiated this
            transaction
          type: string
          readOnly: true
        iban_last_4:
          description: >-
            (SEPA only) The last 4 digits of the IBAN of the account that
            initiated this transaction
          type: string
          readOnly: true
        clabe:
          description: >-
            (SPEI only) The CLABE (account number) of the account that initiated
            this transaction
          type: string
          readOnly: true
        reference:
          $ref: '#/components/schemas/SepaReference'
          description: >-
            (SEPA and SPEI only) The SEPA/SPEI (concepto de pago) reference
            field set by the initiator of this transaction
          readOnly: true
        tracking_number:
          description: >-
            (SPEI only) The clave de rastreo or tracking number of the SPEI
            transaction
          type: string
          readOnly: true
        payment_scheme:
          $ref: '#/components/schemas/PaymentScheme'
          description: >-
            (SEPA only) The payment scheme used for this transaction, such as
            SEPA Credit Transfer or SEPA Instant
        uetr:
          $ref: '#/components/schemas/Uetr'
    Currency:
      type: string
      enum:
        - usdb
        - usdc
        - usdt
        - dai
        - usd
        - pyusd
    VirtualAccountSourcePaymentRails:
      type: string
      enum:
        - ach_push
        - pix
        - sepa
        - spei
        - wire
    PaymentScheme:
      type: string
      enum:
        - reversed_payment
        - sepa_credit
        - sepa_instant

````