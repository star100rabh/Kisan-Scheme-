# AI Call Assistant Workflow

## Objective

Help farmers who use keypad phones or are less confident with smartphones by providing voice guidance for schemes and follow-up support.

## Inputs from survey (stored in MongoDB `farmers`)

- Farmer name and phone number
- Digital profile (`smartphone_usage`)
- Land area, location, caste, income, crops
- Previously allotted schemes

## Outbound call sequence (driven by `GET /api/farmers/:farmerId/call-plan`)

1. **Consent and identification**
   - Confirm farmer identity and permission to continue.
2. **Eligible schemes summary**
   - Mention top 2-3 schemes with benefits and deadlines.
3. **Documents guidance**
   - List required documents one by one.
4. **Application route guidance**
   - Explain options:
     - self-apply link (for capable users),
     - nearby CSC/cyber cafe,
     - bank/agri office (where relevant).
5. **Expected cost transparency**
   - Mention typical service charges for application support.
6. **Action commitment**
   - Ask when farmer plans to apply and set follow-up date.

## Follow-up call (after 5-7 days)

- Ask if applied:
  - If **yes**, collect application number and mark status `applied`.
  - If **no**, capture reason:
    - missing documents,
    - no time,
    - financial barrier,
    - no nearby support center,
    - not interested / unclear benefit.
- Based on reason, schedule next support:
  - reminder call,
  - operator callback,
  - CSC referral,
  - alternate scheme recommendation.

## Suggested reason-to-action map

- `missing_documents` -> send checklist by SMS + reminder call.
- `needs_assisted_apply` -> share nearest CSC details.
- `cost_concern` -> prefer low/no-charge routes.
- `deadline_missed_risk` -> increase priority and immediate callback.

## Logging fields per call

- call_id
- farmer_id
- timestamp
- call_outcome (`connected`, `no_answer`, `busy`, `invalid_number`)
- interest_level (`high`, `medium`, `low`)
- next_follow_up_date
- application_number (if any)
- blocked_reason (if not applied)

## Local language and safety notes

- Use local language and simple terms.
- Avoid collecting sensitive full IDs over voice where not required.
- Clearly disclose that this is an assistance service and not a government authority itself.
