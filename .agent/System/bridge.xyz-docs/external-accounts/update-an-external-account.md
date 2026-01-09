# Update an External Account

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json put /customers/{customerID}/external_accounts/{externalAccountID}
paths:
  path: /customers/{customerID}/external_accounts/{externalAccountID}
  method: put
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
        externalAccountID:
          schema:
            - type: string
              required: true
              description: A UUID that uniquely identifies a resource
              maxLength: 42
              minLength: 1
      query: {}
      header: {}
      cookie: {}
    body:
      application/json:
        schemaArray:
          - type: object
            properties:
              address:
                allOf:
                  - writeOnly: true
                    description: address of the beneficiary of this account
                    $ref: '#/components/schemas/Address'
              account:
                allOf:
                  - description: >-
                      US bank account information. Required when the
                      `account_type` is `us`. However, the top-level
                      `account_number` and `routing_number` fields in
                      deprecation will continue to be supported.
                    $ref: '#/components/schemas/UsBankAccountUpdate'
            required: true
            refIdentifier: '#/components/schemas/UpdateExternalAccountInput'
            requiredProperties:
              - address
        examples:
          example:
            value:
              address:
                street_line_1: <string>
                street_line_2: <string>
                city: <string>
                state: <string>
                postal_code: <string>
                country: <string>
              account:
                checking_or_savings: checking
                routing_number: <string>
        description: External Account details to be updated
  response:
    '200':
      application/json:
        schemaArray:
          - type: object
            properties:
              id:
                allOf:
                  - &ref_0
                    $ref: '#/components/schemas/Id'
                    readOnly: true
              customer_id:
                allOf:
                  - &ref_1
                    description: >-
                      The id of the Bridge customer that this External Account
                      belongs to
                    type: string
                    minLength: 1
                    readOnly: true
              currency:
                allOf:
                  - &ref_2
                    description: >-
                      Currency associated with the bank account. Default is
                      `usd`. When `eur` is specified, the account type must be
                      `iban`. When `brl` is specified, the account type must be
                      `pix`
                    $ref: '#/components/schemas/EuroInclusiveFiatCurrency'
                  - &ref_3
                    description: Currency associated with the bank account.
              bank_name:
                allOf:
                  - &ref_4
                    description: Bank name of the account (e.g. "Chase")
                    type: string
                    minLength: 1
                    maxLength: 256
              account_owner_name:
                allOf:
                  - &ref_5
                    description: >
                      Owner of the account Bank Account (e.g. "John Doe"). For
                      ach or wire transfers, this field must be at least 3
                      characters, at most 35 characters, and follow either of
                      the following regex patterns:

                      - ach: `^(?!\s*$)[\x20-\x7E]*$`

                      - wire: ```^[ \w!"#$%&'()+,\-./:;<=>?@\\_`~]*$```
                    type: string
                    minLength: 1
                    maxLength: 256
              last_4:
                allOf:
                  - &ref_6
                    description: >-
                      Last 4 digits of the bank account number for `us` account
                      type. This field is getting deprecated in favor of the
                      `account.last_4` field
                    type: string
                    minLength: 1
                    readOnly: true
                    deprecated: true
              account_type:
                allOf:
                  - &ref_7
                    description: Type of the bank account. The default is `us`
                    $ref: '#/components/schemas/BankAccountNumberType'
                  - &ref_8
                    description: Type of the bank account.
                  - enum:
                      - us
              iban:
                allOf:
                  - &ref_9
                    description: >-
                      IBAN bank account information. Required when the
                      `account_type` is `iban`.
                    $ref: '#/components/schemas/IbanBankAccount'
                  - &ref_10
                    description: >-
                      IBAN bank account information. It's populated when the
                      `account_type` is `iban`.
              account:
                allOf:
                  - &ref_11
                    description: >-
                      US bank account information. Required when the
                      `account_type` is `us`. However, the top-level
                      `account_number` and `routing_number` fields in
                      deprecation will continue to be supported.
                    $ref: '#/components/schemas/UsBankAccount'
                  - &ref_12
                    description: >-
                      US bank account information. It's populated when the
                      `account_type` is `us`
              swift:
                allOf:
                  - &ref_13
                    description: >-
                      SWIFT bank account information. Required when using SWIFT
                      payment rails. Supported account types are `iban` and
                      `unknown`.
                    $ref: '#/components/schemas/SwiftBankAccount'
              clabe:
                allOf:
                  - &ref_14
                    description: >-
                      Mexican CLABE bank account information for SPEI payment
                      rails. Required when account type is `clabe`.
                    $ref: '#/components/schemas/ClabeBankAccount'
                  - &ref_15
                    description: >-
                      CLABE bank account information for the SPEI (Mexican)
                      payment rail. It's populated when the `account_type` is
                      `clabe`.
              pix:
                allOf:
                  - &ref_16
                    description: >-
                      Brazilian PIX bank account information. Required when
                      account type is `pix`.
                    $ref: '#/components/schemas/PixBankAccount'
                  - &ref_17
                    description: >-
                      PIX bank account information for the Brazilian PIX payment
                      rail. It's populated when the `account_type` is `pix`.
                      Contains either PIX key or BR Code information.
              account_owner_type:
                allOf:
                  - &ref_18
                    description: >-
                      The type of the account ownership. Required when the
                      `account_type` is `iban`. For `individual` ownership,
                      `first_name` and `last_name` are required. For `business`
                      ownership, `business_name` is required.
                    $ref: '#/components/schemas/BankAccountOwnerType'
                  - &ref_19
                    description: Type of the account ownership
              first_name:
                allOf:
                  - &ref_20
                    type: string
                    description: >-
                      First name of the individual account holder. Required when
                      the `account_owner_type` is `individual`
                  - &ref_21
                    description: First name of the individual account owner
              last_name:
                allOf:
                  - &ref_22
                    type: string
                    description: >-
                      Last name of the individual account holder. Required when
                      the `account_owner_type` is `individual`
                  - &ref_23
                    description: Last name of the individual account owner
              business_name:
                allOf:
                  - &ref_24
                    type: string
                    description: >-
                      Business name of the business account holder. Required
                      when the `account_owner_type` is `business`
                  - &ref_25
                    description: Business name of the business account owner
              address:
                allOf:
                  - &ref_26
                    writeOnly: true
                    description: >-
                      Address of the beneficiary of this account. Please ensure
                      the address is valid (Google Maps is good for this). US
                      addresses used to receive wires must include a street
                      number.
                    $ref: '#/components/schemas/ExternalAccountAddress'
              created_at:
                allOf:
                  - &ref_27
                    readOnly: true
                    type: string
                    description: Time of creation of the External Account
                    format: date-time
              updated_at:
                allOf:
                  - &ref_28
                    readOnly: true
                    type: string
                    description: Time of last update of the External Account
                    format: date-time
              active:
                allOf:
                  - &ref_29
                    readOnly: true
                    type: boolean
                    description: Whether or not this External Account is active
              beneficiary_address_valid:
                allOf:
                  - &ref_30
                    readOnly: true
                    type: boolean
                    description: >-
                      Whether the beneficiary address is valid. A valid
                      beneficiary address is required for all US External
                      Accounts
            title: ACH
            description: US ACH bank account using account and routing numbers
            refIdentifier: '#/components/schemas/ExternalAccount'
            requiredProperties:
              - account_owner_name
              - id
              - currency
              - customer_id
              - account_type
              - created_at
              - updated_at
              - active
              - account
          - type: object
            properties:
              id:
                allOf:
                  - *ref_0
              customer_id:
                allOf:
                  - *ref_1
              currency:
                allOf:
                  - *ref_2
                  - *ref_3
              bank_name:
                allOf:
                  - *ref_4
              account_owner_name:
                allOf:
                  - *ref_5
              last_4:
                allOf:
                  - *ref_6
              account_type:
                allOf:
                  - *ref_7
                  - *ref_8
                  - enum:
                      - iban
              iban:
                allOf:
                  - *ref_9
                  - *ref_10
              account:
                allOf:
                  - *ref_11
                  - *ref_12
              swift:
                allOf:
                  - *ref_13
              clabe:
                allOf:
                  - *ref_14
                  - *ref_15
              pix:
                allOf:
                  - *ref_16
                  - *ref_17
              account_owner_type:
                allOf:
                  - *ref_18
                  - *ref_19
              first_name:
                allOf:
                  - *ref_20
                  - *ref_21
              last_name:
                allOf:
                  - *ref_22
                  - *ref_23
              business_name:
                allOf:
                  - *ref_24
                  - *ref_25
              address:
                allOf:
                  - *ref_26
              created_at:
                allOf:
                  - *ref_27
              updated_at:
                allOf:
                  - *ref_28
              active:
                allOf:
                  - *ref_29
              beneficiary_address_valid:
                allOf:
                  - *ref_30
            title: IBAN
            description: >-
              IBAN bank account for European and international transfers (SEPA
              transfers use IBAN)
            refIdentifier: '#/components/schemas/ExternalAccount'
            requiredProperties:
              - account_owner_name
              - id
              - currency
              - customer_id
              - account_type
              - created_at
              - updated_at
              - active
              - iban
          - type: object
            properties:
              id:
                allOf:
                  - *ref_0
              customer_id:
                allOf:
                  - *ref_1
              currency:
                allOf:
                  - *ref_2
                  - *ref_3
              bank_name:
                allOf:
                  - *ref_4
              account_owner_name:
                allOf:
                  - *ref_5
              last_4:
                allOf:
                  - *ref_6
              account_type:
                allOf:
                  - *ref_7
                  - *ref_8
                  - enum:
                      - iban
                      - unknown
              iban:
                allOf:
                  - *ref_9
                  - *ref_10
              account:
                allOf:
                  - *ref_11
                  - *ref_12
              swift:
                allOf:
                  - *ref_13
              clabe:
                allOf:
                  - *ref_14
                  - *ref_15
              pix:
                allOf:
                  - *ref_16
                  - *ref_17
              account_owner_type:
                allOf:
                  - *ref_18
                  - *ref_19
              first_name:
                allOf:
                  - *ref_20
                  - *ref_21
              last_name:
                allOf:
                  - *ref_22
                  - *ref_23
              business_name:
                allOf:
                  - *ref_24
                  - *ref_25
              address:
                allOf:
                  - *ref_26
              created_at:
                allOf:
                  - *ref_27
              updated_at:
                allOf:
                  - *ref_28
              active:
                allOf:
                  - *ref_29
              beneficiary_address_valid:
                allOf:
                  - *ref_30
            title: SWIFT
            description: SWIFT international wire transfer
            refIdentifier: '#/components/schemas/ExternalAccount'
            requiredProperties:
              - account_owner_name
              - id
              - currency
              - customer_id
              - account_type
              - created_at
              - updated_at
              - active
              - swift
          - type: object
            properties:
              id:
                allOf:
                  - *ref_0
              customer_id:
                allOf:
                  - *ref_1
              currency:
                allOf:
                  - *ref_2
                  - *ref_3
              bank_name:
                allOf:
                  - *ref_4
              account_owner_name:
                allOf:
                  - *ref_5
              last_4:
                allOf:
                  - *ref_6
              account_type:
                allOf:
                  - *ref_7
                  - *ref_8
                  - enum:
                      - clabe
              iban:
                allOf:
                  - *ref_9
                  - *ref_10
              account:
                allOf:
                  - *ref_11
                  - *ref_12
              swift:
                allOf:
                  - *ref_13
              clabe:
                allOf:
                  - *ref_14
                  - *ref_15
              pix:
                allOf:
                  - *ref_16
                  - *ref_17
              account_owner_type:
                allOf:
                  - *ref_18
                  - *ref_19
              first_name:
                allOf:
                  - *ref_20
                  - *ref_21
              last_name:
                allOf:
                  - *ref_22
                  - *ref_23
              business_name:
                allOf:
                  - *ref_24
                  - *ref_25
              address:
                allOf:
                  - *ref_26
              created_at:
                allOf:
                  - *ref_27
              updated_at:
                allOf:
                  - *ref_28
              active:
                allOf:
                  - *ref_29
              beneficiary_address_valid:
                allOf:
                  - *ref_30
            title: CLABE
            description: Mexican CLABE account for SPEI transfers
            refIdentifier: '#/components/schemas/ExternalAccount'
            requiredProperties:
              - account_owner_name
              - id
              - currency
              - customer_id
              - account_type
              - created_at
              - updated_at
              - active
              - clabe
          - type: object
            properties:
              id:
                allOf:
                  - *ref_0
              customer_id:
                allOf:
                  - *ref_1
              currency:
                allOf:
                  - *ref_2
                  - *ref_3
              bank_name:
                allOf:
                  - *ref_4
              account_owner_name:
                allOf:
                  - *ref_5
              last_4:
                allOf:
                  - *ref_6
              account_type:
                allOf:
                  - *ref_7
                  - *ref_8
                  - enum:
                      - pix
              iban:
                allOf:
                  - *ref_9
                  - *ref_10
              account:
                allOf:
                  - *ref_11
                  - *ref_12
              swift:
                allOf:
                  - *ref_13
              clabe:
                allOf:
                  - *ref_14
                  - *ref_15
              pix:
                allOf:
                  - *ref_16
                  - *ref_17
              account_owner_type:
                allOf:
                  - *ref_18
                  - *ref_19
              first_name:
                allOf:
                  - *ref_20
                  - *ref_21
              last_name:
                allOf:
                  - *ref_22
                  - *ref_23
              business_name:
                allOf:
                  - *ref_24
                  - *ref_25
              address:
                allOf:
                  - *ref_26
              created_at:
                allOf:
                  - *ref_27
              updated_at:
                allOf:
                  - *ref_28
              active:
                allOf:
                  - *ref_29
              beneficiary_address_valid:
                allOf:
                  - *ref_30
            title: PIX
            description: Brazilian PIX instant payment system
            refIdentifier: '#/components/schemas/ExternalAccount'
            requiredProperties:
              - account_owner_name
              - id
              - currency
              - customer_id
              - account_type
              - created_at
              - updated_at
              - active
              - pix
        examples:
          example:
            value:
              account_type: us
              id: <string>
              customer_id: <string>
              currency: usd
              bank_name: <string>
              account_owner_name: <string>
              last_4: <string>
              iban:
                bic: <string>
                country: <string>
                last_4: <string>
              account:
                routing_number: <string>
                last_4: <string>
                checking_or_savings: checking
              swift:
                account:
                  bic: <string>
                  country: <string>
                  last_4: <string>
                address:
                  street_line_1: <string>
                  street_line_2: <string>
                  city: <string>
                  state: <string>
                  postal_code: <string>
                  country: <string>
                category: <string>
                purpose_of_funds:
                  - <string>
                short_business_description: <string>
              clabe:
                last_4: <string>
              pix:
                account:
                  last_4: <string>
              account_owner_type: individual
              first_name: <string>
              last_name: <string>
              business_name: <string>
              created_at: '2023-11-07T05:31:56Z'
              updated_at: '2023-11-07T05:31:56Z'
              active: true
              beneficiary_address_valid: true
        description: External Account object updated
    '400':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - &ref_31
                    type: string
                    minLength: 1
                    maxLength: 256
              message:
                allOf:
                  - &ref_32
                    type: string
                    minLength: 1
                    maxLength: 512
              source:
                allOf:
                  - &ref_33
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
            requiredProperties: &ref_34
              - code
              - message
        examples:
          BeneficiaryAddressAlreadyExistsExample:
            summary: Beneficiary address already exists
            value:
              code: invalid_parameters
              message: >-
                Please resubmit the following parameters that are either missing
                or invalid.
              source:
                key:
                  address: Beneficiary address already exists
          InvalidrequestExample:
            summary: Bad External Account request
            value:
              code: invalid_parameters
              message: >-
                Please resubmit the following parameters that are either missing
                or invalid.
              source:
                key:
                  address.city: must be set
        description: Request containing missing or invalid parameters.
    '401':
      application/json:
        schemaArray:
          - type: object
            properties:
              code:
                allOf:
                  - *ref_31
              message:
                allOf:
                  - *ref_32
              source:
                allOf:
                  - *ref_33
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_34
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
                  - *ref_31
              message:
                allOf:
                  - *ref_32
              source:
                allOf:
                  - *ref_33
            refIdentifier: '#/components/schemas/Error'
            requiredProperties: *ref_34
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
    UsBankAccountUpdate:
      properties:
        checking_or_savings:
          $ref: '#/components/schemas/CheckingOrSavingsType'
        routing_number:
          $ref: '#/components/schemas/ExternalAccount/properties/routing_number'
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