# List Virtual Accounts

> List all Virtual Account objects

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /virtual_accounts
paths:
  path: /virtual_accounts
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
      path: {}
      query:
        status:
          schema:
            - type: enum<string>
              enum:
                - activated
                - deactivated
              required: false
              description: Limit results to those with the given activation status
        limit:
          schema:
            - type: integer
              description: The number of items to return (default of 10, max of 100)
        starting_after:
          schema:
            - type: string
              description: >-
                This is a virtual account id. If this is specified, the next
                page that starts with a virtual account right AFTER the
                specified virtual account id on the virtual account timeline,
                which is always ordered from the newest to the oldest by
                creation time, will be returned. This also implies that virtual
                account older than the specified virtual account id will be
                returned (shouldn't be set if ending_before is set)
        ending_before:
          schema:
            - type: string
              description: >-
                This is a virtual account id. If this is specified, the previous
                page that ends with a virtual account right BEFORE the specified
                virtual account id on the virtual account timeline, which is
                always ordered from the newest to the oldest by creation time,
                will be returned. This also implies that virtual account newer
                than the specified virtual account id will be returned
                (shouldn't be set if starting_after is set)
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
                      $ref: '#/components/schemas/VirtualAccountResponse'
            title: Virtual Accounts
            requiredProperties:
              - count
              - data
        examples:
          example:
            value:
              count: 123
              data:
                - id: <string>
                  status: activated
                  developer_fee_percent: '0.1'
                  customer_id: <string>
                  created_at: '2023-11-07T05:31:56Z'
                  source_deposit_instructions:
                    currency: usd
                    payment_rails:
                      - ach_push
                      - wire
                    bank_name: Lead Bank
                    bank_address: 1801 Main St., Kansas City, MO 64108
                    bank_beneficiary_name: Customer Name
                    bank_beneficiary_address: 1234 Main St., Kansas City, MO 64108
                    bank_account_number: '123456789'
                    bank_routing_number: '87654321'
                  destination:
                    currency: usdc
                    payment_rail: polygon
                    address: '0xdeadbeef'
        description: List of Virtual Accounts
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
    VirtualAccountDeveloperFeePercent:
      description: >-
        The developer fee percent that will be applied to this Virtual Account.
        The value is a base 100 percentage, i.e. 10.2% is 10.2 in the API.
      type: string
      format: number
      minimum: 0
      maximum: 100
      exclusiveMaximum: true
      example: '0.1'
    VirtualAccountActivationStatus:
      description: The activation status of the Virtual Account
      type: string
      enum:
        - activated
        - deactivated
    VirtualAccountDestination:
      required:
        - currency
        - payment_rail
      properties:
        currency:
          $ref: '#/components/schemas/CryptoCurrency'
        payment_rail:
          $ref: '#/components/schemas/OfframpChain'
        address:
          description: >-
            The crypto wallet address that the customer wishes to ultimately
            receive funds at
          type: string
        blockchain_memo:
          type: string
          description: >-
            The memo to include when sending funds on chain. Only allowed for
            blockchains that support memos such as Stellar
        bridge_wallet_id:
          description: >-
            The Bridge Wallet to which Bridge will send the funds. The chain
            associated with the Bridge Wallet must match the payment rail.
          $ref: '#/components/schemas/Id'
        prefunded_account_id:
          description: >-
            The id of the prefunded account to which the funds will be sent. Use
            'prefunded' as the payment rail and 'usd' as the currency when
            specifying a prefunded account id.
          $ref: '#/components/schemas/Id'
      example:
        currency: usdc
        payment_rail: polygon
        address: '0xdeadbeef'
    VirtualAccountResponse:
      properties:
        id:
          $ref: '#/components/schemas/Id'
          readOnly: true
        status:
          $ref: '#/components/schemas/VirtualAccountActivationStatus'
        developer_fee_percent:
          $ref: '#/components/schemas/VirtualAccountDeveloperFeePercent'
        customer_id:
          $ref: '#/components/schemas/Id'
        created_at:
          readOnly: true
          type: string
          description: Time of creation of the virtual account
          format: date-time
        source_deposit_instructions:
          $ref: '#/components/schemas/VirtualAccountSourceDepositInstructions'
        destination:
          $ref: '#/components/schemas/VirtualAccountDestination'
    VirtualAccountSourceDepositInstructions:
      readOnly: true
      properties:
        payment_rail:
          $ref: '#/components/schemas/VirtualAccountSourcePaymentRails'
          deprecated: true
        payment_rails:
          description: The payment rails supported by these deposit instructions
          type: array
          items:
            $ref: '#/components/schemas/VirtualAccountSourcePaymentRails'
        currency:
          $ref: '#/components/schemas/EuroInclusiveFiatCurrency'
        bank_name:
          description: The name of the bank that the customer should send the deposit to
          type: string
        bank_address:
          description: The address of the bank that the customer should send the deposit to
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
            If available, the name of the beneficiary of the bank account that
            the customer should send the deposit to
          type: string
        bank_beneficiary_address:
          description: >-
            If available, the address of the beneficiary of the bank account
            that the customer should send the deposit to
          type: string
        account_holder_name:
          description: >-
            (For Virtual IBANs only) The name of the account holder that the
            deposit must be sent to
          type: string
        iban:
          description: >-
            (For Virtual IBANs only) The IBAN of the account that the customer
            should send the deposit to
          type: string
        bic:
          description: >-
            (For Virtual IBANs only) The BIC of the bank that the customer
            should send the deposit to
          type: string
        clabe:
          description: >-
            (For SPEI accounts only) The CLABE (account number) of the account
            that the customer should send the deposit to
          type: string
      example:
        currency: usd
        payment_rails:
          - ach_push
          - wire
        bank_name: Lead Bank
        bank_address: 1801 Main St., Kansas City, MO 64108
        bank_beneficiary_name: Customer Name
        bank_beneficiary_address: 1234 Main St., Kansas City, MO 64108
        bank_account_number: '123456789'
        bank_routing_number: '87654321'
    EuroInclusiveFiatCurrency:
      type: string
      enum:
        - usd
        - eur
        - mxn
    CryptoCurrency:
      type: string
      enum:
        - usdb
        - usdc
        - usdt
        - dai
        - pyusd
        - eurc
    OfframpChain:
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
    VirtualAccountSourcePaymentRails:
      type: string
      enum:
        - ach_push
        - pix
        - sepa
        - spei
        - wire

````