# Registration Dossier — Multi-Step Onboarding Wizard

A 3-step registration wizard (Personal Info → Account Details → Review & Submit)
built with React + Vite, react-hook-form, and Zod schema validation.

## Setup

```bash
npm install
npm run dev
```

## What's implemented

**Phase 1 — Base MVP**
- Conditional rendering across 3 steps with Next/Back navigation
- Single `useForm` instance at the top of `App.jsx` — form state lives above
  the steps, so data survives Back/Next transitions
- On final submit, the payload is logged via `console.log` and the UI swaps
  to a success ("APPROVED") state

**Phase 2 — Validation & UX polish**
- Real-time validation via react-hook-form's `mode: "onChange"` (no waiting
  for submit): email format, 8-character minimum password, password match
- "Next" is disabled until every field in the current step is filled and
  error-free
- Show/hide toggle (eye icon, from `lucide-react`) on both password fields
- Progress indicator: `StampTrail` — a row of three "seals" connected by a
  dashed thread, showing "Step X of 3" and the step name

**Phase 3 — Enterprise form architecture**
- Form handling fully on `react-hook-form` (no manual `useState` per field)
- Validation schema centralized in `src/schema.js` using **Zod**, including a
  cross-field `.refine()` for password confirmation
- `@hookform/resolvers/zod` wires the schema into react-hook-form

## File structure

```
src/
  schema.js                     # zod schema + per-step field map
  App.jsx                       # form instance, step state, submit
  App.css / index.css           # design tokens + layout
  components/
    FormField.jsx                # labeled input + inline error
    StampTrail.jsx                # step progress indicator
    StepPersonalInfo.jsx          # step 1
    StepAccountDetails.jsx        # step 2 (password toggles)
    StepReview.jsx                # step 3 (read-only summary)
```
