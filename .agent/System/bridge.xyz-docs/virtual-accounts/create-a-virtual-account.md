# Create a Virtual Account

> Create a Virtual Account or Virtual IBAN for the specified customer

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json post /customers/{customerID}/virtual_accounts
paths:
  path: /customers/{customerID}/virtual_accounts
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
              developer_fee_percent:
                allOf:
                  - $ref: '#/components/schemas/VirtualAccountDeveloperFeePercent'
              source:
                allOf:
                  - $ref: '#/components/schemas/VirtualAccountSourceInput'
              destination:
                allOf:
                  - $ref: '#/components/schemas/VirtualAccountDestination'
            required: true
            refIdentifier: '#/components/schemas/CreateVirtualAccount'
            requiredProperties:
              - source
              - destination
        examples:
          us:
            summary: Virtual Account
            value:
              developer_fee_percent: '0.1'
              source:
                currency: usd
              destination:
                currency: usdc
                payment_rail: base
                address: '0xdeadbeef'
          eu:
            summary: Virtual IBAN
            value:
              developer_fee_percent: '0.1'
              source:
                currency: eu
              destination:
                currency: eurc
                payment_rail: solana
                adddress: DeAdBeEf
        description: Virtual Account object to be created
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
              status:
                allOf:
                  - $ref: '#/components/schemas/VirtualAccountActivationStatus'
              developer_fee_percent:
                allOf:
                  - $ref: '#/components/schemas/VirtualAccountDeveloperFeePercent'
              customer_id:
                allOf:
                  - $ref: '#/components/schemas/Id'
              created_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of creation of the virtual account
                    format: date-time
              source_deposit_instructions:
                allOf:
                  - $ref: >-
                      #/components/schemas/VirtualAccountSourceDepositInstructions
              destination:
                allOf:
                  - $ref: '#/components/schemas/VirtualAccountDestination'
            refIdentifier: '#/components/schemas/VirtualAccountResponse'
        examples:
          us:
            summary: Virtual Account
            value:
              id: 59waova4hbt1vhabj3jo7don6j1mj5peq8i8rhc5l1
              status: activated
              developer_fee_percent: '0.1'
              source_deposit_instructions":
                currency: usd
                payment_rails:
                  - ach_push
                  - wire
                bank_name: Lead Bank
                bank_address: 1801 Main St., Kansas City, MO 64108
                bank_beneficiary_name": Customer Name
                bank_beneficiary_address": 1234 Main St., Kansas City, MO 64108
                bank_account_number": '123456789'
                bank_routing_number": '87654321'
              destination:
                currency: usdc
                payment_rail: polygon
                address: '0xdeadbeef'
          eu:
            summary: Virtual IBAN
            value:
              id: 59waova4hbt1vhabj3jo7don6j1mj5peq8i8rhc5l1
              status: activated
              developer_fee_percent: '0.1'
              source_deposit_instructions":
                currency: eur
                payment_rails:
                  - sepa
                iban: X6099
                bic: MODRIE22XXX
                account_holder_name: Bridge Building Sp.z.o.o.
                bank_name: Modulr Finance, Ireland Branch
                bank_address: Floor 6, 2 Grand Canal Square, Dublin, Ireland
              destination:
                currency: eurc
                payment_rail: solana
                address: DeAdBeEf
          mx:
            summary: Virtual Account Mexico
            value:
              id: 59waova4hbt1vhabj3jo7don6j1mj5peq8i8rhc5l1
              status: activated
              developer_fee_percent: '0.1'
              source_deposit_instructions":
                currency: mxn
                payment_rails:
                  - spei
                bank_name: Banco Azteca
                bank_address: >-
                  Av. Aztecas 215, Santa Cruz Acatlán, Naucalpan de Juárez,
                  Estado de México
                bank_beneficiary_name": Customer Name
                bank_beneficiary_address": Calle Ejemplo 123, Ciudad de México, CDMX 01234
                bank_account_number": '1234567890123456789'
                clabe: '127180001234567890'
              destination:
                currency: usdc
                payment_rail: solana
                address: DeAdBeEf
        description: Virtual Account object created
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
    VirtualAccountSourceInput:
      required:
        - currency
      properties:
        currency:
          $ref: '#/components/schemas/EuroInclusiveFiatCurrency'
      example:
        currency: usd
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