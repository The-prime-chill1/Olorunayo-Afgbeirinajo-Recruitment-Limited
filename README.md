# Olorunayo Afgbeirinajo Recruitment Limited — Frontend

React 19 + Vite, plain CSS, React Router, Framer Motion.

## Run locally
npm install
npm run dev

## Build for production
npm run build   # outputs to dist/

## What's included
### Public site
Home, About, Services (hub + per-service detail pages), Global Opportunities,
Available Jobs, How It Works, Why Choose Us, For Employers, For Candidates,
FAQ, Contact, Privacy Policy, Terms & Conditions.

### Candidate portal (demo data layer — see notes below)
- /candidate/register — 4-step registration wizard (account, personal,
  professional, CV & documents)
- /candidate/login — demo sign-in
- /candidate/dashboard — profile completion %, full 12-stage journey
  timeline with statuses
- /candidate/payment — £300 consultation/deployment fee page with the
  required disclosure notice and consent checkbox

### Employer portal (demo data layer — see notes below)
- /employer/register — company registration (profile, industry, verification doc upload)
- /employer/login — demo sign-in
- /employer/dashboard — company profile summary + posted vacancies list
- /employer/post-vacancy — create a vacancy (field, country, salary, type, etc.)

## IMPORTANT — before this goes live

1. **No real backend yet.** Candidate data currently lives in the browser's
   localStorage (see src/context/CandidateContext.jsx) purely so the demo
   flow works end-to-end. This must be replaced with a real API + database
   (see the original spec's entity list) before any real candidate uses it.

2. **Payment is simulated.** src/pages/candidate/Payment.jsx does NOT
   collect card details and does NOT move real money — it simulates a
   successful payment after a short delay, clearly labelled "Demo mode" on
   the page. A production build must integrate a real PCI-compliant
   payment provider (e.g. Stripe, Paystack) and only mark payment as
   successful after **server-side webhook verification** — never trust a
   client-side "success" state for real payments.

3. **Legal review needed.** Terms & Conditions and Privacy Policy are
   placeholder drafts. In particular, have a solicitor review the £300
   consultation/deployment fee structure against employment-agency
   regulations in each destination country — the UK's Employment Agencies
   Act 1973 restricts charging work-seekers fees for finding them work,
   and other destination countries may have similar rules.

4. **Employer data is also localStorage-only** (src/context/EmployerContext.jsx),
   same caveat as candidate data above.

5. **Admin dashboard, CV enhancement workflow, interview scheduling,
   employer-candidate matching, visa/legal case management, and
   deployment tracking are not yet built.** These require the
   backend/database layer first.
