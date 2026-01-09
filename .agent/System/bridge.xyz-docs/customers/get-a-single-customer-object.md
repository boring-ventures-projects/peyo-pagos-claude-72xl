# Get a single customer object

> Retrieve a customer object from the passed in customer ID

## OpenAPI

````yaml https://withbridge-image1-sv-usw2-monorail-openapi.s3.amazonaws.com/latest.json get /customers/{customerID}
paths:
  path: /customers/{customerID}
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
              first_name:
                allOf:
                  - type: string
                    minLength: 1
                    maxLength: 1024
              last_name:
                allOf:
                  - type: string
                    minLength: 1
                    maxLength: 1024
              email:
                allOf:
                  - type: string
                    minLength: 1
                    maxLength: 1024
              status:
                allOf:
                  - type: string
                    $ref: '#/components/schemas/CustomerStatus'
              capabilities:
                allOf:
                  - type: object
                    properties:
                      payin_crypto:
                        type: string
                        $ref: '#/components/schemas/CustomerCapabilityState'
                      payout_crypto:
                        type: string
                        $ref: '#/components/schemas/CustomerCapabilityState'
                      payin_fiat:
                        type: string
                        $ref: '#/components/schemas/CustomerCapabilityState'
                      payout_fiat:
                        type: string
                        $ref: '#/components/schemas/CustomerCapabilityState'
              future_requirements_due:
                allOf:
                  - readOnly: true
                    description: >-
                      Information about requirements that may be needed in the
                      future for the customer (eg. enhanced KYC checks for high
                      volume transactions etc.). Please consult our KYC guide on
                      how to resolve each requirement.
                    type: array
                    minItems: 0
                    items:
                      type: string
                      enum:
                        - id_verification
              requirements_due:
                allOf:
                  - readOnly: true
                    description: >-
                      KYC requirements still needed to be completed. Please
                      consult our KYC guide on how to resolve each requirement.
                    type: array
                    minItems: 0
                    items:
                      type: string
                      enum:
                        - external_account
                        - id_verification
              created_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of creation of the customer
                    format: date-time
              updated_at:
                allOf:
                  - readOnly: true
                    type: string
                    description: Time of last update of the customer
                    format: date-time
              rejection_reasons:
                allOf:
                  - readOnly: true
                    description: Reasons why a customer KYC was rejected
                    type: array
                    minItems: 0
                    items:
                      $ref: '#/components/schemas/RejectionReason'
              has_accepted_terms_of_service:
                allOf:
                  - readOnly: true
                    description: Whether the customer has accepted the terms of service.
                    type: boolean
              endorsements:
                allOf:
                  - readOnly: true
                    description: >-
                      A summary of whether the customer has received approvals
                      to complete onboarding or use certain products/services
                      offered by Bridge.
                    type: array
                    minItems: 0
                    items:
                      $ref: '#/components/schemas/Endorsement'
            refIdentifier: '#/components/schemas/Customer'
        examples:
          SuccessfulCustomerResponse:
            summary: An individual customer object
            value:
              id: cust_ind
              first_name: John
              last_name: Doe
              email: johndoe@johndoe.com
              status: active
              type: individual
              has_accepted_terms_of_service: true
              address:
                street_line_1: 123 Washington St
                street_line_2: Apt 2F
                city: New York
                postal_code: '10001'
                state: NY
                country: USA
              rejection_reasons: []
              requirements_due:
                - external_account
              future_requirements_due:
                - id_verification
              endorsements:
                - name: base
                  status: approved
                - name: sepa
                  status: incomplete
                  additional_requirements:
                    - kyc_with_proof_of_address
                    - tos_v2_acceptance
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
          RejectedCustomerResponse:
            summary: A rejected customer object
            value:
              id: cust_1
              first_name: John
              last_name: Doe
              email: johndoe@johndoe.com
              status: rejected
              type: individual
              has_accepted_terms_of_service: true
              address:
                street_line_1: 123 Washington St
                street_line_2: Apt 2F
                city: New York
                postal_code: '10001'
                state: NY
                country: USA
              requirements_due:
                - external_account
              rejection_reasons:
                - developer_reason: Missing required ID details.
                  reason: Cannot validate ID -- upload a clear photo of the full ID
                  created_at: '2020-01-02T00:00:00.000Z'
                - developer_reason: Blurry face portrait.
                  reason: Cannot validate ID -- upload a clear photo of the full ID
                  created_at: '2020-01-02T00:00:00.000Z'
              future_requirements_due:
                - id_verification
              created_at: '2020-01-01T00:00:00.000Z'
              updated_at: '2020-01-02T00:00:00.000Z'
        description: Successful customer object response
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
    Endorsement:
      required:
        - name
        - status
      properties:
        name:
          description: The endorsement type.
          $ref: '#/components/schemas/EndorsementType'
        status:
          type: string
          enum:
            - incomplete
            - approved
            - revoked
        additional_requirements:
          description: >-
            Additional requirements that need to be completed for obtaining the
            approval for the endorsement. 


            1. `kyc_approval` and `tos_acceptance` are required for the `base`
            endorsement. 

            2. `tos_v2_acceptance` is required for `sepa` and
            `kyc_with_proof_of_address` may also be needed in certain
            situations. If `tos_v2_acceptance` is not completed, a ToS
            acceptance link can be retrieved for the current customer from the
            endpoint `/v0/customers/{customerID}/tos_acceptance_link`. To
            fulfill the `kyc_with_proof_of_address` requirement, a KYC link can
            be specifically requested for the current customer via the endpoint
            `/v0/customers/{customerID}/kyc_link`, with `endorsement=sepa`
            included in the query string
          type: array
          minItems: 0
          items:
            $ref: '#/components/schemas/EndorsementRequirementEnum'
        requirements:
          description: >
            This object aims to replace the `additional_requirements` attribute
            as it gives a more comprehensive view into what items are already
            `complete` or `pending` and which are `missing` or have `issues`.
          type: object
          required:
            - complete
            - pending
            - missing
            - issues
          properties:
            complete:
              type: array
              description: >-
                an array of requirements that have already been completed for
                this endorsement.
              minItems: 0
              items:
                type: string
            pending:
              type: array
              description: >-
                an array of requirements that are pending review for this
                endorsement.
              minItems: 0
              items:
                type: string
            missing:
              type: object
              description: >-
                an object that will specify an indepth breakdown of what items
                are missing for this endorsement.
            issues:
              type: array
              description: >
                An array of issues preventing this endorsement from being
                approved. Values in this array can be either a string such as
                `endorsement_not_available_in_customers_region` or an object
                that correlates the issue to a particular field such as `{
                id_front_photo: "id_expired" }`
              minItems: 0
              items:
                oneOf:
                  - type: string
                  - type: object
    EndorsementRequirementEnum:
      type: string
      enum:
        - kyc_approval
        - tos_acceptance
        - kyc_with_proof_of_address
        - tos_v2_acceptance
    EndorsementType:
      description: The type of endorsement.
      type: string
      enum:
        - base
        - sepa
        - spei
        - cards
    CustomerStatus:
      type: string
      description: >
        `offboarded`: represents a customer's account that was internally
        reviewed and closed due to suspicious activity.

        `paused`: represents a customer's account that is currently under review
        because of activity on the platform.
      enum:
        - active
        - awaiting_questionnaire
        - awaiting_ubo
        - incomplete
        - not_started
        - offboarded
        - paused
        - rejected
        - under_review
    CustomerCapabilityState:
      type: string
      description: State of the customer capability
      enum:
        - pending
        - active
        - inactive
        - rejected
    RejectionReason:
      description: Reason why the kyc_status was rejected
      properties:
        developer_reason:
          type: string
          description: >-
            Developer information for why a customer was rejected. Not to be
            shared with the customer.
        reason:
          type: string
          description: >-
            Reason for why a customer was rejected. To be shared with the
            customer.
        created_at:
          type: string
          description: Time of creation of the rejection reason

````