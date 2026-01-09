# Get all External Accounts

> Get all External Accounts for a passed in customer.

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}/external_accounts
paths:
  path: /customers/{customerID}/external_accounts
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
                This is an external account id. If this is specified, the next
                page that starts with an external account right AFTER the
                specified external account id on the external account timeline,
                which is always ordered from the newest to the oldest by
                creation time, will be returned. This also implies that external
                accounts older than the specified external account id will be
                returned (shouldn't be set if ending_before is set)
        ending_before:
          schema:
            - type: string
              description: >-
                This is an external account id. If this is specified, the
                previous page that ends with an external account right BEFORE
                the specified external account id on the external account
                timeline, which is always ordered from the newest to the oldest
                by creation time, will be returned. This also implies that
                external accounts newer than the specified external account id
                will be returned (shouldn't be set if starting_after is set)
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
                  - type: array
                    minItems: 0
                    items:
                      $ref: '#/components/schemas/ExternalAccountResponse'
              count:
                allOf:
                  - description: total number of items in data
                    type: integer
            title: ExternalAccount
            requiredProperties:
              - data
        examples:
          ExternalAccountsFound:
            summary: A non-empty list of External Accounts
            value:
              data:
                - id: ea_123
                  account_type: us
                  currency: usd
                  customer_id: cust_123
                  account_owner_name: John Doe
                  bank_name: Wells Fargo
                  last_4: '1111'
                  active: true
                  beneficiary_address_valid: true
                  account:
                    last_4: '1111'
                    routing_number: '121000248'
                    checking_or_savings: checking
                  created_at: '2020-01-01T00:00:00.000Z'
                  updated_at: '2020-01-02T00:00:00.000Z'
          NoExternalAccountsFound:
            summary: An empty list of External Accounts
            value:
              data: []
              count: 0
        description: >-
          List of External Accounts (the returned list is empty if no External
          Accounts exist)
    '401':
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
    Address:
      required:
        - street_line_1
        - country
        - city
      properties:
        street_line_1:
          type: string
          minLength: 4
        street_line_2:
          type: string
          minLength: 1
        city:
          type: string
          minLength: 1
        state:
          type: string
          description: ISO 3166-2 subdivision code. Must be supplied for US addresses.
          minLength: 1
          maxLength: 3
        postal_code:
          type: string
          description: Must be supplied for countries that use postal codes.
          minLength: 1
        country:
          description: Three-letter alpha-3 country code as defined in the ISO 3166-1 spec.
          type: string
          minLength: 3
          maxLength: 3
    ExternalAccountAddress:
      required:
        - street_line_1
        - country
        - city
      properties:
        street_line_1:
          type: string
          minLength: 4
          maxLength: 35
        street_line_2:
          type: string
          maxLength: 35
        city:
          type: string
          minLength: 1
        state:
          type: string
          description: ISO 3166-2 subdivision code. Must be supplied for US addresses.
          minLength: 1
          maxLength: 3
        postal_code:
          type: string
          description: Must be supplied for countries that use postal codes.
          minLength: 1
        country:
          description: Three-letter alpha-3 country code as defined in the ISO 3166-1 spec.
          type: string
          minLength: 3
          maxLength: 3
    IbanBankAccount:
      required:
        - account_number
        - country
        - last_4
      properties:
        account_number:
          type: string
          description: >-
            The International Bank Account Number (IBAN) that will be used to
            send the funds
          minLength: 1
          writeOnly: true
        bic:
          type: string
          description: The Bank Identifier Code (BIC) that will be used to send the funds
          minLength: 1
        country:
          description: >-
            Country in which the bank account is located. It's a three-letter
            alpha-3 country code as defined in the ISO 3166-1 spec.
          type: string
          minLength: 3
          maxLength: 3
        last_4:
          description: Last 4 digits of the bank account number
          minLength: 1
          type: string
          readOnly: true
    ClabeBankAccount:
      required:
        - account_number
        - last_4
      properties:
        account_number:
          type: string
          description: The CLABE account number of the bank account
          minLength: 18
          maxLength: 18
          writeOnly: true
        last_4:
          description: Last 4 digits of the CLABE
          minLength: 4
          maxLength: 4
          type: string
          readOnly: true
    PixKeyBankAccount:
      required:
        - pix_key
        - last_4
      properties:
        pix_key:
          type: string
          description: >-
            The PIX key (email, phone, CPF/CNPJ, or random key) for the
            Brazilian bank account
          minLength: 1
          writeOnly: true
        document_number:
          type: string
          description: Optional document number (CPF/CNPJ) associated with the PIX key
          writeOnly: true
        last_4:
          description: Last 4 characters of the PIX key
          minLength: 4
          maxLength: 4
          type: string
          readOnly: true
    BrCodeBankAccount:
      required:
        - br_code
        - last_4
      properties:
        br_code:
          type: string
          description: The Copie e cola code for PIX transactions
          minLength: 1
          writeOnly: true
        document_number:
          type: string
          description: Optional document number (CPF/CNPJ) associated with the PIX key
          writeOnly: true
        last_4:
          description: Last 4 characters of the BR Code
          minLength: 4
          maxLength: 4
          type: string
          readOnly: true
    PixBankAccount:
      required:
        - account
      properties:
        account:
          oneOf:
            - $ref: '#/components/schemas/PixKeyBankAccount'
            - $ref: '#/components/schemas/BrCodeBankAccount'
    UsBankAccount:
      required:
        - account_number
        - routing_number
        - last_4
      properties:
        account_number:
          type: string
          description: The bank account number
          minLength: 1
          writeOnly: true
        routing_number:
          type: string
          description: The bank routing number
          minLength: 9
          maxLength: 9
        last_4:
          description: Last 4 digits of the bank account number
          minLength: 1
          type: string
          readOnly: true
        checking_or_savings:
          $ref: '#/components/schemas/CheckingOrSavingsType'
    SwiftBankAccount:
      required:
        - account
        - address
        - category
        - purpose_of_funds
        - short_business_description
      properties:
        account:
          oneOf:
            - $ref: '#/components/schemas/IbanBankAccount'
            - $ref: '#/components/schemas/UnknownBankAccount'
        address:
          description: The bank address
          $ref: '#/components/schemas/Address'
        category:
          description: >-
            The context of business operations. Can be `client`,
            `parent_company`, `subsidiary`, or `supplier`
          $ref: '#/components/schemas/SwiftCategory'
        purpose_of_funds:
          description: >-
            The nature of the transactions this account will participate in. Can
            be `intra_group_transfer`, `invoice_for_goods_and_services`
          type: array
          minItems: 1
          items:
            $ref: '#/components/schemas/SwiftPurposeOfFunds'
        short_business_description:
          description: How the business uses the funds
          type: string
    UnknownBankAccount:
      required:
        - account_number
        - bic
      properties:
        account_number:
          type: string
          description: The number of the bank account
          minLength: 1
          writeOnly: true
        bic:
          type: string
          description: The Bank Identifier Code (BIC) of the bank account
          minLength: 1
        last_4:
          description: Last 4 digits of the bank account number
          minLength: 1
          type: string
          readOnly: true
    SwiftCategory:
      type: string
      description: >-
        The category of the Swift account. Can be `client`, `parent_company`,
        `subsidiary`, or `supplier`
    SwiftPurposeOfFunds:
      type: string
      description: >-
        The purpose of funds for the Swift account. Can be
        `intra_group_transfer`, `invoice_for_goods_and_services`
    ExternalAccount:
      required:
        - account_owner_name
        - id
      properties:
        id:
          $ref: '#/components/schemas/Id'
          readOnly: true
        customer_id:
          description: The id of the Bridge customer that this External Account belongs to
          type: string
          minLength: 1
          readOnly: true
        currency:
          description: >-
            Currency associated with the bank account. Default is `usd`. When
            `eur` is specified, the account type must be `iban`. When `brl` is
            specified, the account type must be `pix`
          $ref: '#/components/schemas/EuroInclusiveFiatCurrency'
        bank_name:
          description: Bank name of the account (e.g. "Chase")
          type: string
          minLength: 1
          maxLength: 256
        account_owner_name:
          description: >
            Owner of the account Bank Account (e.g. "John Doe"). For ach or wire
            transfers, this field must be at least 3 characters, at most 35
            characters, and follow either of the following regex patterns:

            - ach: `^(?!\s*$)[\x20-\x7E]*$`

            - wire: ```^[ \w!"#$%&'()+,\-./:;<=>?@\\_`~]*$```
          type: string
          minLength: 1
          maxLength: 256
        last_4:
          description: >-
            Last 4 digits of the bank account number for `us` account type. This
            field is getting deprecated in favor of the `account.last_4` field
          type: string
          minLength: 1
          readOnly: true
          deprecated: true
        account_number:
          writeOnly: true
          description: >-
            Account number of your bank account. This field is getting
            deprecated in favor of the `account.account_number` field for US
            accounts.
          type: string
          minLength: 12
        routing_number:
          writeOnly: true
          description: >-
            Routing number of your bank account. This field is getting
            deprecated in favor of the `account.routing_number` field for US
            accounts.
          type: string
          minLength: 9
        account_type:
          description: Type of the bank account. The default is `us`
          $ref: '#/components/schemas/BankAccountNumberType'
        iban:
          description: >-
            IBAN bank account information. Required when the `account_type` is
            `iban`.
          $ref: '#/components/schemas/IbanBankAccount'
        account:
          description: >-
            US bank account information. Required when the `account_type` is
            `us`. However, the top-level `account_number` and `routing_number`
            fields in deprecation will continue to be supported.
          $ref: '#/components/schemas/UsBankAccount'
        swift:
          description: >-
            SWIFT bank account information. Required when using SWIFT payment
            rails. Supported account types are `iban` and `unknown`.
          $ref: '#/components/schemas/SwiftBankAccount'
        clabe:
          description: >-
            Mexican CLABE bank account information for SPEI payment rails.
            Required when account type is `clabe`.
          $ref: '#/components/schemas/ClabeBankAccount'
        pix:
          description: >-
            Brazilian PIX bank account information. Required when account type
            is `pix`.
          $ref: '#/components/schemas/PixBankAccount'
        account_owner_type:
          description: >-
            The type of the account ownership. Required when the `account_type`
            is `iban`. For `individual` ownership, `first_name` and `last_name`
            are required. For `business` ownership, `business_name` is required.
          $ref: '#/components/schemas/BankAccountOwnerType'
        first_name:
          type: string
          description: >-
            First name of the individual account holder. Required when the
            `account_owner_type` is `individual`
        last_name:
          type: string
          description: >-
            Last name of the individual account holder. Required when the
            `account_owner_type` is `individual`
        business_name:
          type: string
          description: >-
            Business name of the business account holder. Required when the
            `account_owner_type` is `business`
        address:
          writeOnly: true
          description: >-
            Address of the beneficiary of this account. Please ensure the
            address is valid (Google Maps is good for this). US addresses used
            to receive wires must include a street number.
          $ref: '#/components/schemas/ExternalAccountAddress'
        created_at:
          readOnly: true
          type: string
          description: Time of creation of the External Account
          format: date-time
        updated_at:
          readOnly: true
          type: string
          description: Time of last update of the External Account
          format: date-time
        active:
          readOnly: true
          type: boolean
          description: Whether or not this External Account is active
        beneficiary_address_valid:
          readOnly: true
          type: boolean
          description: >-
            Whether the beneficiary address is valid. A valid beneficiary
            address is required for all US External Accounts
      oneOf:
        - title: ACH
          description: US ACH bank account using account and routing numbers
          required:
            - account
          properties:
            account_type:
              enum:
                - us
        - title: IBAN
          description: >-
            IBAN bank account for European and international transfers (SEPA
            transfers use IBAN)
          required:
            - iban
          properties:
            account_type:
              enum:
                - iban
        - title: SWIFT
          description: SWIFT international wire transfer
          required:
            - swift
          properties:
            account_type:
              enum:
                - iban
                - unknown
        - title: CLABE
          description: Mexican CLABE account for SPEI transfers
          required:
            - clabe
          properties:
            account_type:
              enum:
                - clabe
        - title: PIX
          description: Brazilian PIX instant payment system
          required:
            - pix
          properties:
            account_type:
              enum:
                - pix
    ExternalAccountResponse:
      required:
        - account_owner_name
        - id
        - currency
        - customer_id
        - account_type
        - created_at
        - updated_at
        - active
      allOf:
        - $ref: '#/components/schemas/ExternalAccount'
        - properties:
            account:
              description: >-
                US bank account information. It's populated when the
                `account_type` is `us`
            currency:
              description: Currency associated with the bank account.
            account_type:
              description: Type of the bank account.
            account_owner_type:
              description: Type of the account ownership
            first_name:
              description: First name of the individual account owner
            last_name:
              description: Last name of the individual account owner
            business_name:
              description: Business name of the business account owner
            iban:
              description: >-
                IBAN bank account information. It's populated when the
                `account_type` is `iban`.
            clabe:
              description: >-
                CLABE bank account information for the SPEI (Mexican) payment
                rail. It's populated when the `account_type` is `clabe`.
            pix:
              description: >-
                PIX bank account information for the Brazilian PIX payment rail.
                It's populated when the `account_type` is `pix`. Contains either
                PIX key or BR Code information.
    BankAccountNumberType:
      type: string
      enum:
        - us
        - iban
        - clabe
        - pix
        - unknown
    CheckingOrSavingsType:
      description: >-
        Determines whether the US account is treated as checking or savings. All
        US accounts will be treated as checking by default.
      type: string
      enum:
        - checking
        - savings
    BankAccountOwnerType:
      type: string
      enum:
        - individual
        - business
    EuroInclusiveFiatCurrency:
      type: string
      enum:
        - usd
        - eur
        - mxn

````