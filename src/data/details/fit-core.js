import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import ContactsRoundedIcon from '@mui/icons-material/ContactsRounded';
import CardMembershipRoundedIcon from '@mui/icons-material/CardMembershipRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import RestaurantMenuRoundedIcon from '@mui/icons-material/RestaurantMenuRounded';
import MonitorWeightRoundedIcon from '@mui/icons-material/MonitorWeightRounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded';
import DomainRoundedIcon from '@mui/icons-material/DomainRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import GppGoodRoundedIcon from '@mui/icons-material/GppGoodRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import SwitchAccountRoundedIcon from '@mui/icons-material/SwitchAccountRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';

// Case study for https://github.com/raiden-56/fit-core (FITCORE – multi-tenant gym & fitness management SaaS for gym
// owners, trainers and members). The live GitHub Pages site https://raiden-56.github.io/fit-core/ is a static build
// (VITE_STATIC_DEMO=true) with no API: every request is answered in the browser from snapshots of real API responses
// (client/public/demo/*.json, captured 8 Dec 2026 from a seeded server) whose dates are rolled forward by whole weeks,
// and every write is refused with a “not saved” notice. Screenshots were captured headless at 1440×770 with
// puppeteer-core on 8 Dec 2026, entering each role only through the site’s own “Try as guest” role picker (the
// guest role lives in sessionStorage); no password was typed and no account was created. Shot 03 clicked a member row
// to open the profile drawer, shot 05 picked Wednesday in the class timetable and shot 07 opened a workout plan in the
// builder; nothing was submitted. The floating AI-coach button and toasts were hidden with CSS so they don’t cover
// content. The owner dashboard greeting follows the viewer’s clock, and names and counts come from the seed data.
const shot = (file) => `/projects/fit-core/${file}`;

export default {
  product: 'FITCORE',
  accent: '#4D7C0F',
  tagline:
    'One platform for the whole gym: owners run memberships, classes, payments and CRM, trainers build workout and meal plans and coach their clients, and members book classes, check in with a QR code and watch their progress.',
  cover: shot('02-owner-dashboard.webp'),
  overview: [
    'FITCORE is a multi-tenant gym and fitness management SaaS with four roles in one app. Gym owners sign up, get approved by the FITCORE team and pay a monthly or yearly SaaS plan; they then manage members with a CRM of leads and WhatsApp, SMS or email campaigns, trainers with salaries, commissions and payouts, branches, membership plans with coupons, a weekly class timetable, bookings, QR attendance, payments with GST invoices and refunds, expenses, equipment maintenance, challenges, reviews and 12-month reports with Excel export. Trainers keep a public profile with availability and leave, run their classes and personal-training sessions on one conflict-checked calendar, build day-by-day workout programmes from an exercise library, write meal plans with calories and macros, log client measurements and see their earnings. Members book classes and trainers, follow today’s workout, log food and water, check in with their own QR code, track weight, BMI and body fat with progress photos, earn points, streaks and badges, and renew their membership through Razorpay (UPI, cards, net banking, wallets). A Super Admin approves gyms and runs SaaS plans, revenue, analytics, roles and permissions, platform settings, automation and audit logs.',
    'Most gym software is either a front-desk billing tool for the owner or a workout app for the member; FITCORE puts owner, trainer and member on the same data, so a plan a trainer assigns appears on the member’s home screen, a member’s check-in moves the owner’s dashboard and an expiring membership triggers the renewal campaign. In this portfolio, WINDGUARD records shift attendance of a contractor’s guards on a supervisor-run register, GateFlow admits outside visitors with QR passes and host approval, and SpaceFlow books desks and rooms by time slot; FITCORE’s QR check-in and class booking are part of a paid membership, with seats limited by class capacity and sessions limited by the member’s plan. The full app is an Express + Prisma API on PostgreSQL (59 models, every gym-owned row scoped to its gym) with Socket.IO for live seat counts and chat, node-cron automation, Razorpay webhooks and an optional Claude-powered AI coach, and a React 19 + Vite + Tailwind v4 client with a React Three Fiber hero and Recharts. The hosted preview has no server: guest mode replays recorded API responses in the browser, so it is read-only, and payments, uploads, downloads and messages need the backend.',
  ],
  highlights: [
    { value: 4, label: 'Roles in one app' },
    { value: 9, label: 'Automation jobs' },
    { value: 59, label: 'Prisma data models' },
    { value: 262, label: 'API routes' },
  ],
  stack: [
    'React 19',
    'Vite 8',
    'Tailwind CSS 4',
    'React Router 7',
    'Framer Motion',
    'React Three Fiber + drei',
    'Recharts',
    'React Hook Form + Zod',
    'qrcode.react + BarcodeDetector',
    'Socket.IO',
    'Express 4',
    'Prisma 6',
    'PostgreSQL',
    'node-cron',
    'Razorpay',
    'Anthropic SDK (Claude)',
    'PDFKit · ExcelJS',
    'Cloudinary · Nodemailer · Twilio',
    'JWT + refresh rotation',
    'Vitest + Supertest',
  ],
  architecture: [
    { title: 'client/src/pages', text: 'One folder per role (public site, super admin, gym admin, trainer, member) behind role guards, each lazy-loaded with its own sidebar and phone tab bar. The Three.js hero loads only on the home page and is skipped when the visitor prefers reduced motion.' },
    { title: 'client/src/lib/guest.js', text: 'Guest mode as an axios adapter: GET requests are answered from recorded responses per role, dates are shifted forward by whole weeks so the timetable stays current, writes return a polite read-only error, and the AI chat falls back to a small rules-based FAQ.' },
    { title: 'server/src/routes + services', text: 'Express routers for auth, public, super admin, gym admin, trainer, member and payments over services for booking, scheduling, payments, invoices, notifications, gamification and AI. Gym staff never send a gym ID: it comes from their account, and records from other gyms return 404.' },
    { title: 'server/prisma + jobs', text: 'A 59-model PostgreSQL schema (gyms, branches, SaaS and member subscriptions, classes, schedules, bookings, waitlists, attendance, workouts, nutrition, payments, invoices, leads, campaigns, challenges, equipment, audit logs) and nine idempotent cron jobs for reminders, expiries, follow-ups, campaigns and session generation.' },
  ],

  why: {
    intro:
      'A typical independent gym runs on a register at the desk, a spreadsheet of who has paid, a WhatsApp group for class changes and trainers who keep workout plans on paper. Owners can’t see who is about to lapse, members don’t know whether tonight’s class has a seat, and trainers can’t tell whether clients follow their plans. FITCORE is what the owner, the trainers and the members open every day to run the gym, coach and train in one place.',
    points: [
      {
        icon: DashboardRoundedIcon,
        title: 'The owner sees the business at a glance',
        text: 'Revenue this month, active and expired memberships, today’s check-ins, renewals due in seven days and unpaid checkouts, with revenue, plan mix and daily check-in charts and a list of today’s classes.',
      },
      {
        icon: FitnessCenterRoundedIcon,
        title: 'Trainers coach from the same data',
        text: 'Each trainer sees only their assigned clients, assigns workout and meal plans, logs measurements, runs class rosters and personal-training sessions, and reviews any AI-drafted plan before a member can see it.',
      },
      {
        icon: QrCode2RoundedIcon,
        title: 'Members book, check in and track',
        text: 'Members book a class seat or a trainer slot, show their QR code at the desk or scan the gym’s, follow today’s workout and meal plan, and see weight, streaks and points move.',
      },
      {
        icon: DomainRoundedIcon,
        title: 'How it differs',
        text: 'Every gym is its own tenant on one platform, with plan limits on members, trainers and branches and Professional-only features such as CRM, campaigns and equipment. Unlike the attendance and booking apps elsewhere in this portfolio, check-in and booking here depend on a paid, active membership.',
      },
    ],
    audience: [
      { title: 'Gym owners and managers', text: 'Run members, CRM and campaigns, trainers and payroll, plans and coupons, classes, attendance, payments, expenses, branches and reports.' },
      { title: 'Trainers and coaches', text: 'Build workout and meal plans, run classes and PT sessions, track client progress, request leave and follow their earnings.' },
      { title: 'Gym members', text: 'Book classes and trainers, check in, log workouts, food and water, follow progress, earn badges and renew online.' },
      { title: 'The FITCORE team', text: 'Approve gyms, manage SaaS plans and subscriptions, see platform revenue and analytics, edit roles, run automation and read audit logs.' },
    ],
  },

  solves: [
    {
      problem: 'Two members grab the last seat in a popular class at the same moment.',
      solution: 'Seats are claimed with one atomic update that only succeeds while bookings are below capacity, so a class can never be overbooked; the next member joins the waiting list and is booked automatically when a seat opens.',
    },
    {
      problem: 'A member books overlapping classes, or a trainer is double-booked.',
      solution: 'Bookings check the member’s other sessions for overlaps, and classes and PT sessions check the trainer’s availability, approved leave and existing sessions before they are saved.',
    },
    {
      problem: 'Members keep training after their plan runs out or its sessions are used up.',
      solution: 'Booking requires an active membership, session-pack plans count every booking, and a daily job expires lapsed memberships and reminds members seven days before the end date.',
    },
    {
      problem: 'The desk register doesn’t say who came in, when or for what.',
      solution: 'QR attendance: staff scan or search a member, members can scan the printed front-desk QR, and trainers show a class QR for class check-in, all logged with time, method and class, plus a busiest-hours chart.',
    },
    {
      problem: 'Collecting fees in cash and chasing renewals by phone.',
      solution: 'Razorpay checkout for memberships, paid classes and PT, with renewals that start when the current plan ends, upgrades that credit unused days, coupons, GST invoices and refunds. Unpaid seats are released after 30 minutes.',
    },
    {
      problem: 'Lapsed members and walk-in enquiries are forgotten.',
      solution: 'A CRM with leads from new to converted or lost, hourly lead follow-up reminders, inactive-member follow-ups, birthday messages and scheduled campaigns by WhatsApp, SMS, email or in-app to audiences such as expiring or inactive members.',
    },
    {
      problem: 'Workout and diet plans live on paper and nobody knows if they are followed.',
      solution: 'Day-by-day workout programmes and meal plans with calories and macros are assigned in the app; members log sets, meals and water, and trainers see who is on track and who needs a nudge.',
    },
    {
      problem: 'An AI-written plan could reach a member with unsafe advice.',
      solution: 'AI workout and meal plans are drafts that stay hidden until a trainer reviews and approves them, health-related questions get a “see a doctor” reply, and without an API key a rules engine builds plans from the exercise library instead.',
    },
  ],

  features: [
    { icon: DashboardRoundedIcon, title: 'Owner dashboard', text: 'Eight KPIs from revenue and active memberships to renewals due and pending payments, a 12-month revenue chart, active plan mix, daily check-ins, today’s classes, new members and upcoming PT.' },
    { icon: ContactsRoundedIcon, title: 'Members & CRM', text: 'Members filtered by active, expiring, frozen or inactive and by trainer, with export; a profile drawer to assign a trainer and goal, assign, renew, freeze or cancel memberships and see payments; plus leads and campaigns.' },
    { icon: CardMembershipRoundedIcon, title: 'Membership plans and coupons', text: 'Trial, monthly, quarterly, half-yearly, annual and PT-pack plans with duration, session limits, features and a Popular flag, and percentage or fixed coupon codes.' },
    { icon: CalendarMonthRoundedIcon, title: 'Classes and timetable', text: 'Classes with trainer, branch, capacity, fee, level and daily, weekly or monthly recurrence; sessions are generated ahead automatically and shown as a weekly timetable with seats booked.' },
    { icon: EventAvailableRoundedIcon, title: 'Class and trainer booking', text: 'Members pick a day and category, see seats left and book, pay or join the waiting list; they can also find a trainer and book an open personal-training slot.' },
    { icon: QrCode2RoundedIcon, title: 'QR attendance', text: 'A personal QR per member, a printable front-desk QR, class QR codes, camera scanning with the browser’s BarcodeDetector, a 28-day consistency ring, streaks, a 12-week heatmap and a check-in log.' },
    { icon: FitnessCenterRoundedIcon, title: 'Workout builder', text: 'Daily, weekly or monthly programmes by level and duration, built day by day with sets, reps, weight, rest and notes, drag-to-reorder exercises, templates and assignment to clients.' },
    { icon: RestaurantMenuRoundedIcon, title: 'Nutrition plans and food log', text: 'Meal plans with times, calories and protein, carbs and fat; members tap a meal to log it, add other food and water, and see a calorie ring, macro bars and the last seven days.' },
    { icon: MonitorWeightRoundedIcon, title: 'Progress tracking', text: 'Weight, BMI, body fat and body measurements over time with a metric picker, target weight, measurement history and private progress photos shared only with the trainer.' },
    { icon: AutoAwesomeRoundedIcon, title: 'AI coach and plan drafts', text: 'Claude-generated workout and meal drafts for trainer review and a chat assistant for members, with a deterministic rules engine when no API key is set and a medical-topic safety check.' },
    { icon: EmojiEventsRoundedIcon, title: 'Points, streaks and challenges', text: 'Points for check-ins, workouts and classes, activity streaks, seven badges, weekly and monthly challenges by workouts, attendance or classes, and a member leaderboard.' },
    { icon: PaymentsRoundedIcon, title: 'Payments and invoices', text: 'Razorpay checkout (UPI, cards, net banking, wallets) verified by webhook, a payment ledger with filters, receipts, refunds and GST-inclusive PDF invoices, and a labelled demo checkout in development.' },
    { icon: AccountBalanceWalletRoundedIcon, title: 'Expenses and payroll', text: 'Running costs by category and month, trainer salaries plus PT commission, payout history, and a trainer earnings page with monthly income.' },
    { icon: AssessmentRoundedIcon, title: 'Reports', text: 'Revenue against expenses, member growth, attendance, renewals, revenue by type and class occupancy over 12 months, with a full Excel workbook export and a CSV download per chart.' },
    { icon: CampaignRoundedIcon, title: 'Campaigns and messages', text: 'Campaigns to all, expiring, expired or inactive members by WhatsApp, SMS, email or in-app, scheduled or sent now, plus one-to-one chat between members, trainers and the gym.' },
    { icon: DomainRoundedIcon, title: 'Platform console', text: 'Gym approval and suspension, users, trainers, SaaS plans with member, trainer and branch limits, subscriptions and SaaS payments, analytics, roles and permissions, website settings and audit logs.' },
    { icon: NotificationsActiveRoundedIcon, title: 'Automation and notifications', text: 'Class and PT reminders, expiry reminders, unpaid-seat release, follow-ups, birthdays, maintenance reminders and scheduled campaigns, delivered in-app over Socket.IO and by email, SMS or WhatsApp when configured.' },
    { icon: GppGoodRoundedIcon, title: 'Security and tenancy', text: 'Bcrypt passwords, 15-minute access tokens in memory, rotating refresh cookies that revoke every session on reuse, rate-limited auth, a role and permission table, and gym-scoped queries.' },
  ],

  steps: [
    { icon: HomeRoundedIcon, title: 'Open the website', text: 'Open the live preview: the public site lists partner gyms, trainers, classes and SaaS pricing over a 3D dumbbell hero.' },
    { icon: LoginRoundedIcon, title: 'Try as guest', text: 'Press Try as guest and pick a role: Member, Trainer, Gym Owner or Super Admin. Every screen opens on sample data from three gyms; nothing you click is saved.' },
    { icon: DashboardRoundedIcon, title: 'Run the gym', text: 'As the Gym Owner of IronPulse Fitness, read the dashboard, open Members and click a member to see their memberships and payments, then look at Memberships, Classes and Payments.' },
    { icon: FitnessCenterRoundedIcon, title: 'Coach as a trainer', text: 'Switch role to Trainer and open the Workout builder. Click a plan to see it day by day, and look at the AI draft waiting for review under Awaiting review.' },
    { icon: EventAvailableRoundedIcon, title: 'Book as a member', text: 'Switch to Member, open Classes, pick a day and see which sessions are booked, included in the plan or still have seats.' },
    { icon: QrCode2RoundedIcon, title: 'Check in with QR', text: 'Open Attendance to see the member’s personal QR code, the self check-in box, the 28-day consistency ring and the 12-week heatmap.' },
    { icon: SwitchAccountRoundedIcon, title: 'Follow progress and food', text: 'Open Nutrition for today’s meal plan, macros and water, and Progress for weight, BMI and body fat over time. Use Switch role in the lime banner at any time.' },
    { icon: RocketLaunchRoundedIcon, title: 'Beyond the demo', text: 'The full version runs the Express API on PostgreSQL: real sign-up and gym onboarding, bookings and check-ins that save, Razorpay payments with GST invoices, live seat counts and chat over Socket.IO, scheduled reminders and campaigns, uploads and the Claude-powered AI coach.' },
  ],
  shortcuts: [
    { keys: ['Ctrl / ⌘', 'K'], action: 'Focus the “Jump to…” page search' },
    { keys: ['Enter'], action: 'Open the first matching page' },
    { keys: ['Esc'], action: 'Close a dialog or drawer' },
  ],

  screenshots: [
    {
      src: shot('01-landing.webp'),
      icon: HomeRoundedIcon,
      title: 'Website',
      text: 'The public site for gyms and members: search gyms or trainers by city, explore the live demo or list a gym with a 14-day trial, over a React Three Fiber scene of floating dumbbells.',
    },
    {
      src: shot('02-owner-dashboard.webp'),
      icon: DashboardRoundedIcon,
      title: 'Owner dashboard',
      text: 'IronPulse Fitness on the Professional plan: ₹10.8k revenue this month, 9 active and 8 expired memberships, 9 check-ins today and 2 renewals due this week, above 12 months of membership revenue and the active plan mix.',
    },
    {
      src: shot('03-member-profile.webp'),
      icon: ContactsRoundedIcon,
      title: 'Member profile',
      text: 'From Members & CRM, one member’s profile: assigned trainer and goal, an Annual Elite membership with Freeze and Cancel, Assign / renew, and every payment with its receipt. Seeded payments carry a Demo badge.',
    },
    {
      src: shot('04-membership-plans.webp'),
      icon: CardMembershipRoundedIcon,
      title: 'Membership plans',
      text: 'The plans members can buy, from a ₹499 seven-day trial to the ₹25,999 Annual Elite and a 12-session PT pack, each with its duration, session limit, included features and active members.',
    },
    {
      src: shot('05-book-a-class.webp'),
      icon: EventAvailableRoundedIcon,
      title: 'Book a class',
      text: 'A member’s Wednesday: already booked into Morning HIIT and Yoga, three of eight seats left in Strength Fundamentals, and Evening Zumba further down. Classes are included in the plan or show their fee.',
    },
    {
      src: shot('06-qr-check-in.webp'),
      icon: QrCode2RoundedIcon,
      title: 'QR check-in',
      text: 'The member’s personal check-in QR for the front desk, self check-in by scanning the gym or class QR, 93% consistency over 28 days with a 15-day streak, weekly visits and a 12-week heatmap.',
    },
    {
      src: shot('07-workout-builder.webp'),
      icon: FitnessCenterRoundedIcon,
      title: 'Workout builder',
      text: 'A trainer editing a 12-week push / pull / legs programme: Day 1 with sets, reps, weight, rest and notes per exercise, drag handles to reorder, and the exercise library on the right to add more.',
    },
    {
      src: shot('08-nutrition.webp'),
      icon: RestaurantMenuRoundedIcon,
      title: 'Nutrition',
      text: 'A vegetarian fat-loss plan from the member’s trainer: 385 of 1,800 kcal eaten, protein, carbs and fat against targets, water intake and today’s meals, with breakfast already logged.',
    },
    {
      src: shot('09-progress.webp'),
      icon: MonitorWeightRoundedIcon,
      title: 'Fitness progress',
      text: 'Down 6.1 kg since July to 66.2 kg, with BMI 24.9, 26% body fat and 2.2 kg to the target. The chart can switch to BMI, body fat or any body measurement.',
    },
    {
      src: shot('10-payments.webp'),
      icon: ReceiptLongRoundedIcon,
      title: 'Payments',
      text: 'The gym’s payment ledger for memberships, class fees and personal training: today’s and this month’s takings, pending balances and refunds, with receipts and refunds on every UPI payment.',
    },
  ],
};
