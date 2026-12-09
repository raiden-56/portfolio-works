import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import DocumentScannerRoundedIcon from '@mui/icons-material/DocumentScannerRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import RuleRoundedIcon from '@mui/icons-material/RuleRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import ApprovalRoundedIcon from '@mui/icons-material/ApprovalRounded';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import CurrencyRupeeRoundedIcon from '@mui/icons-material/CurrencyRupeeRounded';
import QuestionAnswerRoundedIcon from '@mui/icons-material/QuestionAnswerRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import DirectionsCarRoundedIcon from '@mui/icons-material/DirectionsCarRounded';
import EventRepeatRoundedIcon from '@mui/icons-material/EventRepeatRounded';
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import CameraAltRoundedIcon from '@mui/icons-material/CameraAltRounded';
import HourglassTopRoundedIcon from '@mui/icons-material/HourglassTopRounded';
import CloudOffRoundedIcon from '@mui/icons-material/CloudOffRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';

// Case study for https://github.com/raiden-56/Reimbursify- (Reimbursify – expense reimbursements for Indian
// organizations). The live GitHub Pages site https://raiden-56.github.io/Reimbursify-/ is the static demo build
// (VITE_DEMO=1, .github/workflows/pages.yml). It has no API: calls are answered in the browser from a snapshot of
// the seeded demo data in apps/web/public/demo, and anything that would change data shows a "read-only demo"
// message. Screenshots were captured headless at 1440×770 with puppeteer-core on 9 Dec 2026, signing in only
// through the login page's "Demo accounts" buttons (they fill the form; nothing was typed) as Priya (employee),
// Arjun (manager), Vikram (finance) and Ananya (org admin). Nothing was submitted, approved or paid.
const shot = (file) => `/projects/reimbursify/${file}`;

export default {
  product: 'Reimbursify',
  accent: '#2C5545',
  tagline:
    'Snap or upload a receipt and Reimbursify reads it, checks it against your organization’s policy, routes it through approval and records the payout, while showing the employee who the claim is waiting on at every step.',
  cover: shot('02-employee-dashboard.webp'),
  overview: [
    'Reimbursify is an expense reimbursement platform for Indian organizations and teams. An employee photographs or uploads a receipt, and the app reads it with OCR (Tesseract for photos, the text layer for digital PDFs), fills in the claim with a confidence score for every field, and runs an advisory policy check: per-claim caps, what is left of the monthly and annual limits, receipt and GST invoice rules, business-purpose rules and the submission window. The claim then follows the organization’s approval workflow, from reporting manager and department head (above a set amount) to finance verification, and finance records the payment with its UTR. Six roles share one app: employees, managers, finance, organization admins, platform admins and public visitors, each with their own screens.',
    'What sets it apart is that it tells people where their money is. Typical expense tools stop at “submitted”; here every claim shows an eight-step timeline, who it is currently waiting on and for how long against the organization’s SLA, and hourly reminders cover stale drafts, the monthly cut-off, slow approvals and late payments. The AI is kept honest: eligibility is labelled advisory everywhere, “not found” is shown as not found, and the policy assistant answers only from the organization’s rules and the user’s own claims. Duplicate receipts are caught by file hash, a perceptual image hash, invoice number, merchant, date and amount. In this portfolio, ClaimPilot guides one person through warranty and insurance claims for things they own, and the Salary Hike Calculator is a single-person tool. Reimbursify is the one where a whole organization moves money from an employee’s receipt back to their bank account, India-ready with INR, GSTIN checksums, CGST/SGST/IGST and NEFT, IMPS, RTGS or UPI payouts. The hosted preview is a read-only build that answers from a snapshot of the demo data in your browser.',
  ],
  highlights: [
    { value: 8, label: 'Steps on every claim timeline' },
    { value: 6, label: 'Roles in one app' },
    { value: 33, label: 'Prisma data models' },
    { value: 6, label: 'Duplicate signals per receipt' },
  ],
  stack: [
    'React 19',
    'TypeScript',
    'Vite',
    'Material UI 7',
    'Redux Toolkit + RTK Query',
    'React Router 7',
    'React Hook Form + Zod',
    'Motion',
    'Recharts',
    'TanStack Table',
    'Express 5',
    'Prisma 6',
    'PostgreSQL',
    'Tesseract.js OCR',
    'unpdf',
    'sharp',
    'PDFKit + ExcelJS',
    'JWT + rotating refresh cookies',
    'Gemini (optional)',
    'npm workspaces',
  ],
  architecture: [
    { title: 'packages/shared', text: 'Domain logic both sides agree on, in plain unit-tested TypeScript: the advisory eligibility engine, duplicate scoring, the claim state machine and eight-step timeline, the OCR text → fields parser with per-field confidence, GSTIN checksums, payment cycles, mileage and SLA maths, and the Zod schemas used by API validation and web forms.' },
    { title: 'apps/api', text: 'Express 5 with Prisma 6 on PostgreSQL. Money is stored as integer paise and every organization-owned row carries its orgId. Routes cover auth, receipts, claims, approvals, finance, workspace, admin, platform and exports; services run the claims workflow, the receipt pipeline on a background queue, the policy assistant, PDF/XLSX/CSV documents and an hourly scheduler.' },
    { title: 'Receipt pipeline', text: 'Upload → magic-byte check → private storage → SHA-256 and perceptual hash → OCR (Tesseract or the PDF text layer) → structured extraction (rules, or Gemini if configured, schema-validated) → duplicate check → ready or manual entry. Each stage is saved by the server and shown as it happens.' },
    { title: 'apps/web', text: 'A React 19 app with feature folders per area, each with its own RTK Query endpoints and pages, a shared shell, data table, charts, timeline and scanner. Built with VITE_DEMO=1 it answers API calls in the browser from a recorded snapshot, which is what the GitHub Pages preview runs.' },
  ],

  why: {
    intro:
      'In most Indian companies, getting money back for a work expense still means a crumpled bill, a spreadsheet and a few follow-up messages. Employees don’t know what the policy covers until a claim is rejected, managers approve from email without the receipt in front of them, and finance retypes amounts and GST numbers before paying in a monthly batch. Reimbursify turns that into one flow, from the receipt to the bank transfer, with the policy applied up front and the status visible to everyone.',
    points: [
      {
        icon: DocumentScannerRoundedIcon,
        title: 'The receipt fills in the claim',
        text: 'OCR reads the merchant, date, total, invoice number, GSTIN and tax split, and each field shows how sure it is. Low-confidence fields are flagged instead of guessed, and HEIC or scanned PDFs go to manual entry with a clear reason.',
      },
      {
        icon: RuleRoundedIcon,
        title: 'Policy before money is spent',
        text: 'The same advisory engine answers “would this be covered?” before you buy, flags limits and missing documents while you fill a claim, and shows approvers the eligible and non-reimbursable split. It never approves or rejects on its own.',
      },
      {
        icon: HourglassTopRoundedIcon,
        title: 'Always know who has it',
        text: 'Every claim shows the eight steps from upload to reimbursed, the person it is waiting on and the days spent against the SLA, so nobody has to chase finance to ask where a claim is.',
      },
      {
        icon: CurrencyRupeeRoundedIcon,
        title: 'Built for Indian finance',
        text: 'INR with Indian digit grouping, DD Mon YYYY dates, GSTIN validation with checksum, CGST/SGST/IGST kept apart from eligibility, an April financial year, IFSC checks and payouts by NEFT, IMPS, RTGS or UPI with the UTR recorded.',
      },
    ],
    audience: [
      { title: 'Employees', text: 'Capture receipts with the camera or by upload, check eligibility before spending, submit expense, mileage and recurring claims, answer reviewer questions and follow each claim to the payout.' },
      { title: 'Managers', text: 'Review claims with the receipt and policy findings side by side, approve, partly approve, reject or ask for information, approve in bulk, and delegate while away within an approval limit.' },
      { title: 'Finance teams', text: 'Verify amounts, documents and tax details, record payments with UTR and proof, retry failed payments, reconcile and export reports.' },
      { title: 'Organization admins', text: 'Invite people, set up departments, teams and roles, write reimbursement policies with a live tester, build the approval workflow, and manage budgets, payment cycles and the audit log.' },
    ],
  },

  solves: [
    {
      problem: 'Employees find out what the policy covers only after a claim is rejected.',
      solution: 'Check eligibility answers before anything is spent, with per-claim caps, remaining monthly and annual limits, receipt and GST invoice rules and approval thresholds. Nothing is saved or submitted.',
    },
    {
      problem: 'Typing a claim from a paper bill is slow and error-prone.',
      solution: 'The receipt pipeline reads the bill and pre-fills merchant, date, amount, invoice number, GSTIN and tax, with a confidence score on each field and “not found” shown honestly, so the employee only reviews and submits.',
    },
    {
      problem: 'The same bill gets claimed twice, by mistake or on purpose.',
      solution: 'Each receipt is scored against earlier ones on file hash, perceptual image hash, invoice number, merchant similarity, date and amount. A possible duplicate needs an explanation before submitting, and approvers and finance see it.',
    },
    {
      problem: 'A claim disappears into an inbox and nobody knows who has it.',
      solution: 'An eight-step timeline and a “currently with” card show the person and the days waiting against the organization’s SLA, and hourly reminders nudge approvers and finance when claims go stale.',
    },
    {
      problem: 'An approver needs one more document, and the claim starts over.',
      solution: 'Request info pauses the claim with a note. The employee replies and attaches the document from the claim page, and approval resumes at the same step instead of restarting.',
    },
    {
      problem: 'Part of an expense is within policy and part is not.',
      solution: 'Approvers and finance can approve a lower amount with a mandatory reason, and the employee sees the difference and why on the claim.',
    },
    {
      problem: 'A bank transfer fails and the employee is never told.',
      solution: 'Finance records the failure with the bank’s reason, the employee and finance are notified, and finance retries and records the successful payment with its UTR.',
    },
    {
      problem: 'Approval routes differ by amount and department, and are hard to change.',
      solution: 'A workflow builder sets the steps (reporting manager, department head above an amount, finance), with conditions by amount or category. Steps that don’t apply are skipped and nobody approves their own claim.',
    },
  ],

  features: [
    { icon: CameraAltRoundedIcon, title: 'Receipt capture', text: 'Rear-camera capture with a framing guide and an OS-camera fallback, drag-and-drop or browse for up to 10 files at once, with real upload progress.' },
    { icon: DocumentScannerRoundedIcon, title: 'OCR and extraction', text: 'Tesseract for photos and the text layer for digital PDFs, parsed into fields with per-field confidence. Gemini can be switched on for image-based extraction.' },
    { icon: FactCheckRoundedIcon, title: 'Eligibility check', text: 'Advisory per-claim, monthly and annual limits, receipt, GST and purpose rules and the submission window, shown to employees and approvers alike.' },
    { icon: ContentCopyRoundedIcon, title: 'Duplicate detection', text: 'Exact file matches plus likely and possible matches scored on image similarity, invoice number, merchant, date and amount.' },
    { icon: TimelineRoundedIcon, title: 'Claim timeline', text: 'Receipt uploaded, information extracted, submitted, manager review, finance verification, approved, payment processing and reimbursed, with who and when.' },
    { icon: DirectionsCarRoundedIcon, title: 'Mileage and manual claims', text: 'Per-km mileage claims at the organization’s rates and manual claims for expenses without a receipt.' },
    { icon: EventRepeatRoundedIcon, title: 'Recurring expenses', text: 'Internet, mobile and other monthly bills with reminders when a new claim period starts.' },
    { icon: ReceiptLongRoundedIcon, title: 'Receipt vault and reports', text: 'Every receipt stored privately with search, filters and possible-duplicate view, plus expense reports that group claims for a trip or project.' },
    { icon: QuestionAnswerRoundedIcon, title: 'Policy assistant', text: 'Ask how much is left this month, whether a bill is covered or why a claim was rejected. Answers come only from your policy and claims, with sources.' },
    { icon: ApprovalRoundedIcon, title: 'Approvals', text: 'Pending queue oldest first with policy flags, bulk approve, and a review screen with approve, partial approval, reject, request info and internal notes.' },
    { icon: SwapHorizRoundedIcon, title: 'Delegation and limits', text: 'Managers delegate approvals while away and have an approval limit; larger claims escalate to their own manager.' },
    { icon: AccountBalanceRoundedIcon, title: 'Finance verification', text: 'Receipt beside the claim with invoice number, supplier GSTIN and tax, then verify for payment, request info, reject or lower the amount.' },
    { icon: PaymentsRoundedIcon, title: 'Payouts and reconciliation', text: 'Record payments with UTR and proof, settle initiated payments, retry failed ones, reconcile and keep the payment history.' },
    { icon: AccountTreeRoundedIcon, title: 'Workflow builder', text: 'Steps, approvers, amount and category conditions and an approval target in days, previewed as a flow from submission to payment.' },
    { icon: RuleRoundedIcon, title: 'Policy editor', text: 'Rules for all categories and per category (caps, receipt and GST thresholds, purpose, annual limits) with a live tester using real claim history.' },
    { icon: SavingsRoundedIcon, title: 'Budgets and payment settings', text: 'Department budgets, payment cycle and cut-off day, and mileage rates per vehicle type.' },
    { icon: InsightsRoundedIcon, title: 'Analytics', text: 'Claimed, reimbursed, outstanding and not reimbursed, a monthly trend and spend by category for employees, teams and the organization.' },
    { icon: NotificationsActiveRoundedIcon, title: 'Reminders', text: 'Hourly checks for stale drafts, the monthly cut-off, slow approvals, late payments and recurring bills, as in-app notifications.' },
    { icon: FileDownloadRoundedIcon, title: 'Exports', text: 'PDF claim summaries and XLSX or CSV reports, with CSV protected against formula injection.' },
    { icon: AdminPanelSettingsRoundedIcon, title: 'Platform admin', text: 'Organizations, users, subscriptions, platform analytics, AI and OCR usage, system health, support tickets and feature flags.' },
    { icon: LockRoundedIcon, title: 'Security', text: 'bcrypt passwords, 15-minute access tokens in memory, rotating httpOnly refresh cookies with reuse detection, per-request permission checks and AES-256-GCM bank details.' },
    { icon: GroupsRoundedIcon, title: 'Multiple organizations', text: 'One person can belong to several organizations and switch between them; every query is scoped by organization and unknown IDs return 404.' },
  ],

  steps: [
    { icon: LoginRoundedIcon, title: 'Pick a demo account', text: 'Open the live preview, go to Sign in and choose an account under Demo accounts (Employee, Manager, Finance or Org admin). It fills the form for you; the demo is read-only sample data.' },
    { icon: TimelineRoundedIcon, title: 'Follow a claim as Priya', text: 'As the employee, open Claims and pick “Client visit — Electronic City” to see the reviewer’s question, the eight-step timeline and who the claim is waiting on.' },
    { icon: SearchRoundedIcon, title: 'Ask before you spend', text: 'Try Check eligibility with a category and amount, or ask the Policy assistant “How much can I claim this month?” to see limits left per category.' },
    { icon: ApprovalRoundedIcon, title: 'Review as Arjun', text: 'Sign in as the manager, open Pending approvals and a claim to see the receipt, policy findings and the approve, partial, reject and request-info actions.' },
    { icon: AccountBalanceRoundedIcon, title: 'Verify as Vikram', text: 'As finance, open Verification and payouts and a claim to compare the receipt with the invoice number, supplier GSTIN and tax before verifying for payment.' },
    { icon: AccountTreeRoundedIcon, title: 'Set the rules as Ananya', text: 'As the org admin, look through Reimbursement policies and the Approval workflow builder. Saving is turned off in the demo.' },
    { icon: SwapHorizRoundedIcon, title: 'Switch organizations', text: 'Priya belongs to two demo organizations; use the switcher at the top to move between them.' },
    { icon: CloudOffRoundedIcon, title: 'Beyond the demo', text: 'The full version runs the Express API on PostgreSQL with OCR, uploads, approvals, payments, reminders and exports working for real. Run it locally with npm run setup and npm run dev.' },
  ],
  shortcuts: [
    { keys: ['Enter'], action: 'Send a question to the policy assistant' },
    { keys: ['Tab'], action: 'Move through claim, approval and policy forms' },
    { keys: ['Esc'], action: 'Close dialogs such as the camera and confirmations' },
  ],

  screenshots: [
    {
      src: shot('01-landing.webp'),
      icon: ReceiptLongRoundedIcon,
      title: 'Landing page',
      text: '“Your Expenses. Your Receipts. Your Money Back.” with a product preview built from sample data: a Truffles Cafe bill, the details read from it including GSTIN and CGST + SGST, and the claim on its way to manager review.',
    },
    {
      src: shot('02-employee-dashboard.webp'),
      icon: InsightsRoundedIcon,
      title: 'Employee dashboard',
      text: 'Priya at Northwind Labs (demo): ₹9,720 on its way back across 4 claims, a reviewer’s request for information, totals for the month, a six-month reimbursement trend and what needs attention, from a draft’s deadline to a broadband bill that is due.',
    },
    {
      src: shot('03-capture-receipt.webp'),
      icon: CameraAltRoundedIcon,
      title: 'Capture a receipt',
      text: 'Take a photo or drag in up to 10 receipts (JPG, PNG, WEBP, HEIC or PDF), or claim another way: manual entry, a mileage claim or forwarding by email once an admin connects it. Recently uploaded receipts sit on the right.',
    },
    {
      src: shot('04-claim-timeline.webp'),
      icon: TimelineRoundedIcon,
      title: 'Claim with its timeline',
      text: 'A mileage claim paused at manager review: the reviewer asks for the client name and meeting invite, Priya can reply and attach to resume it, and the timeline and “currently with” card show it has been with her for a day.',
    },
    {
      src: shot('05-policy-assistant.webp'),
      icon: QuestionAnswerRoundedIcon,
      title: 'Policy assistant',
      text: '“How much can I claim this month?” answered from the organization’s limits and Priya’s claims: food and meals ₹4,820 left of ₹6,000, internet and mobile untouched, office equipment and education per year, with the sources it used.',
    },
    {
      src: shot('06-pending-approvals.webp'),
      icon: ApprovalRoundedIcon,
      title: 'Pending approvals',
      text: 'Arjun’s queue, oldest first, with each employee, claim, category, policy check, amount and how long it has waited, a filter for policy flags only, and checkboxes for bulk approval.',
    },
    {
      src: shot('07-approval-review.webp'),
      icon: FactCheckRoundedIcon,
      title: 'Approval review',
      text: 'A ₹13,250 certification claim that has waited 19 days with no receipt attached: the claim details, invoice number and policy findings, and request info, reject, approve partially or approve along the bottom.',
    },
    {
      src: shot('08-finance-verification.webp'),
      icon: AccountBalanceRoundedIcon,
      title: 'Finance verification',
      text: 'Vikram checks the Digital Bazaar Electronics tax invoice next to the claim: ₹6,890, invoice number, supplier GSTIN and ₹1,051.02 of tax read from the bill, then verifies for payment, requests info, rejects or lowers the amount.',
    },
    {
      src: shot('09-policy-rules.webp'),
      icon: RuleRoundedIcon,
      title: 'Reimbursement policies',
      text: 'The standard policy’s rules: submit within 60 days, receipts above ₹500, GST invoices above ₹5,000, senior approval above ₹25,000 and per-category caps and annual limits, with a tester on the right that runs the same advisory check employees see.',
    },
    {
      src: shot('10-approval-workflow.webp'),
      icon: AccountTreeRoundedIcon,
      title: 'Approval workflow',
      text: 'The flow from employee submission through reporting manager, department head from ₹25,000 and finance verification to payment with UTR, an approval target of 3 days and the step editor with amount and category conditions.',
    },
  ],
};
