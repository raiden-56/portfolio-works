import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded';
import ShoppingCartCheckoutRoundedIcon from '@mui/icons-material/ShoppingCartCheckoutRounded';
import StoreRoundedIcon from '@mui/icons-material/StoreRounded';
import WarehouseRoundedIcon from '@mui/icons-material/WarehouseRounded';
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import MapRoundedIcon from '@mui/icons-material/MapRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import QrCodeScannerRoundedIcon from '@mui/icons-material/QrCodeScannerRounded';
import SwipeRightRoundedIcon from '@mui/icons-material/SwipeRightRounded';
import PasswordRoundedIcon from '@mui/icons-material/PasswordRounded';
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import InstallMobileRoundedIcon from '@mui/icons-material/InstallMobileRounded';
import GppGoodRoundedIcon from '@mui/icons-material/GppGoodRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloudOffRoundedIcon from '@mui/icons-material/CloudOffRounded';

// Case study for https://github.com/raiden-56/sante (SANTHE · ಸಂತೆ – multi-vendor quick commerce for Gadag district,
// Karnataka). The live GitHub Pages site https://raiden-56.github.io/sante/ is the guest-demo build (`pnpm build:demo`,
// VITE_DEMO=true) deployed by .github/workflows/pages.yml. It has no API: browsing replays responses recorded from a
// real SANTHE server on 8 Dec 2026 (apps/web/public/demo/data, so the dashboards stay on that date), and the order
// journey is simulated in the browser by apps/web/src/demo/engine.ts with the shared pricing engine and order state
// machine, keeping each visitor's carts and orders in localStorage. Screenshots were captured headless at 1440×770
// with puppeteer-core on 8 Dec 2026, entering each role only through the /guest page’s “Enter as …” buttons (no
// sign-in, password, OTP or account). One demo order from Shree Basaveshwar Kirana (UPI) and one from the SANTHE Gadag
// Dark Store (cash on delivery) were placed and taken through shop, dark store and rider in that browser; they never
// left it. The rider’s location was emulated at Gadag for “Go online”. The floating “Guest demo” role switcher and
// the PWA install snackbar were hidden with CSS so they don’t cover content. The sample merchant QR image does not load
// on the Pages build, so the UPI payment and rider verification screens were left out of the set.
const shot = (file) => `/projects/sante/${file}`;

export default {
  product: 'SANTHE',
  accent: '#1F5D3A',
  tagline:
    'Groceries and daily essentials for Gadag district from SANTHE’s own dark stores and approved local shops in one storefront, while every shop and store keeps its own stock, orders, payments and payouts.',
  cover: shot('03-choose-seller.webp'),
  overview: [
    'SANTHE (ಸಂತೆ, “market”) is a multi-vendor quick-commerce app for Gadag district in Karnataka, serving Gadag-Betageri, Nargund, Ron, Mundargi, Shirahatti, Lakshmeshwar and Gajendragad. Customers set a delivery point and browse one bilingual storefront (English and Kannada) stocked by company-owned dark stores and approved local retailers. On a product page they choose who delivers, with each seller’s price, distance and ETA side by side. The cart keeps one card per seller with its own delivery fee, minimum order and coupon, and each seller checks out as its own order, paid by the store’s UPI QR or cash on delivery. One installable PWA holds five role areas. Shop owners accept orders with a prep time, pack them and see commission and settlements. Dark-store staff pick by scanning barcodes and manage batches, expiry, purchase orders and transfers. Delivery partners take 60-second offers, verify payment with slide-to-confirm and hand over with the customer’s OTP. Admins run approvals, payment reconciliation, refunds, settlements, zones and business rules.',
    'What sets it apart is that stock and money stay per location. Typical grocery apps sell from one shared catalogue and take payment up front. SANTHE has no global stock figure: every shop and warehouse holds its own inventory rows, checkout reserves units with one conditional update so two customers can’t both buy the last packet, and a manual UPI payment only counts once the assigned rider, the shop owner or that warehouse’s staff records a verification that can’t be edited. The customer’s “I have paid” is never treated as proof. In this portfolio, Nyou Market and Namma Vastrika are storefront front ends with listings and a cart, ReWear buys used clothes from households and pays them out, and Karavali Go matches travellers with drivers in Gokarna. SANTHE is the one where many sellers with separate stock fulfil from one storefront, and it covers the whole chain from shelf to doorstep. The full app is a pnpm monorepo: a React 19 PWA, an Express 5 + Prisma API on PostgreSQL (59 models, Socket.IO, scheduled jobs) and a shared package with the pricing engine, state machines and permission matrix. The hosted preview has no server: it replays recorded data and simulates orders in your browser.',
  ],
  highlights: [
    { value: 5, label: 'Role areas in one PWA' },
    { value: 10, label: 'Order states' },
    { value: 59, label: 'Prisma data models' },
    { value: 7, label: 'Gadag towns served' },
  ],
  stack: [
    'React 19',
    'TypeScript',
    'Vite 7',
    'Material UI 7',
    'Tailwind CSS 4',
    'Redux Toolkit + RTK Query',
    'React Router 7',
    'React Hook Form + Zod',
    'Framer Motion',
    'i18next (English · Kannada)',
    'Leaflet + OpenStreetMap',
    'Recharts',
    'vite-plugin-pwa (Workbox)',
    'Express 5',
    'Prisma 6',
    'PostgreSQL',
    'Socket.IO',
    'Argon2id + JWT refresh rotation',
    'WebAuthn passkeys',
    'Vitest',
    'pnpm workspaces',
  ],
  architecture: [
    { title: 'apps/web', text: 'One React PWA with five areas: storefront at /, shop dashboard at /retailer, dark-store operations at /warehouse, rider app at /delivery and admin console at /admin. Each feature owns its routes, guards and English/Kannada strings, and server state comes through RTK Query.' },
    { title: 'apps/api', text: 'An Express 5 modular API: auth, locations, catalogue, inventory, cart, orders, payments, delivery, retailers, warehouses, admin, support, notifications, reviews and coupons. Routers only validate and authorise, services run Prisma transactions, and Socket.IO rooms push order updates to the customer, the store, the rider and admins.' },
    { title: 'packages/shared', text: 'Code both sides must agree on: Zod request schemas, response DTOs, the paise-based pricing engine, the order and payment state machines, the permission matrix and geo/ETA helpers. The server reprices every checkout with it and refuses a total that changed.' },
    { title: 'apps/web/src/demo', text: 'The guest build behind the live preview: a role picker instead of sign-in, a fetch layer that serves responses recorded per role from a real instance, and an in-browser engine that runs carts, checkout, shop, dark store and rider steps with the shared pricing and state machine.' },
  ],

  why: {
    intro:
      'In a district like Gadag, people buy groceries from the neighbourhood kirana, the weekly santhe and a few bigger stores, and none of them can deliver quickly on their own. National quick-commerce apps run their own warehouses and leave local shops out. SANTHE is what the customers, shop owners, dark-store staff, riders and the operations team use every day: to order from whichever nearby store can deliver fastest, run the shop or store’s own stock and orders, deliver, and settle the money.',
    points: [
      {
        icon: CompareArrowsRoundedIcon,
        title: 'Local shops and dark stores side by side',
        text: 'A product shows every serviceable seller with its own price, distance and ETA. Admins choose how offers are ranked (warehouse first, nearest, fastest or retailer first) and set a maximum distance.',
      },
      {
        icon: Inventory2RoundedIcon,
        title: 'Stock that belongs to one place',
        text: 'Each shop and warehouse keeps its own inventory per variant, with a ledger row for every reservation, release, sale, inward, transfer or write-off. A sale in one shop never touches another shop’s count.',
      },
      {
        icon: PaymentsRoundedIcon,
        title: 'UPI without a payment gateway',
        text: 'Customers pay the store’s admin-verified UPI QR or pay cash. Only the rider, the shop owner or the warehouse staff can confirm the money arrived, and the rider can’t complete the handover until the payment is verified.',
      },
      {
        icon: SavingsRoundedIcon,
        title: 'Payouts the shop can follow',
        text: 'Every shop order carries its commission, and weekly settlements turn delivered orders into a payout. The shop sees revenue, commission and estimated settlement, and admins reconcile expected against received money.',
      },
    ],
    audience: [
      { title: 'Customers in Gadag district', text: 'Browse in English or Kannada, compare sellers, check out per store, pay by UPI QR or cash and track the order to the doorstep with an OTP.' },
      { title: 'Local shop owners', text: 'Accept or reject orders with a prep time, mark items unavailable or suggest replacements, confirm UPI payments, manage products and stock, and follow earnings and settlements.' },
      { title: 'Dark-store managers and pickers', text: 'Pick orders by scanning barcodes, hand packed orders to riders, and handle stock inward, batches and expiry, damage, suppliers, purchase orders and transfers.' },
      { title: 'Delivery partners and admins', text: 'Riders go online, accept offers and deliver. Admins approve shops, riders and QR codes, reconcile payments, issue refunds, run settlements and set zones, fees and business rules.' },
    ],
  },

  solves: [
    {
      problem: 'A neighbourhood kirana has no way to sell online next to a big warehouse operator.',
      solution: 'Approved retailers list from the global catalogue or add their own products, set their own prices and stock, and appear beside SANTHE’s dark stores on the same product page, ranked by the strategy admins choose.',
    },
    {
      problem: 'Two customers order the last unit at the same moment.',
      solution: 'Checkout reserves stock with a single conditional update per line (only if enough is available). If any line fails, the whole order rolls back with a clear out-of-stock message, so exactly one customer gets it.',
    },
    {
      problem: 'Prices change between the cart and the confirm button.',
      solution: 'The server reprices the order inside the checkout transaction with the shared pricing engine and refuses it if the total differs from what the customer saw, returning the fresh breakdown instead of charging a surprise amount.',
    },
    {
      problem: 'A dropped network connection makes a customer tap “Place order” twice.',
      solution: 'Every checkout carries a client idempotency key that is unique per customer, so a retried request returns the original order instead of a duplicate. Repeated payment confirmations are no-ops too.',
    },
    {
      problem: 'With manual UPI, a screenshot or a typed transaction ID is easy to fake.',
      solution: 'The customer’s reference is stored as information only. A payment is verified only when the assigned rider, the shop owner or that warehouse’s staff confirms it, and each confirmation is a row that can’t be updated or deleted. Admins can reverse one only with a reason.',
    },
    {
      problem: 'Orders reach the wrong person at the door.',
      solution: 'A 4-digit OTP appears only on the customer’s order page. The rider must enter it to complete delivery, with limited attempts, and UPI orders also need a verified payment first.',
    },
    {
      problem: 'Quick-commerce apps promise a fixed 10 minutes whatever the load.',
      solution: 'The ETA is estimated from distance with a road factor, prep time, the store’s current queue against capacity and rider availability, and each seller shows its own estimate.',
    },
    {
      problem: 'Short-dated stock expires on the shelf.',
      solution: 'Dark stores receive stock in batches with expiry dates and see what expires within 7 days, what has already expired and damaged units. Purchase orders, suppliers and transfers between stores are handled in the same area.',
    },
  ],

  features: [
    { icon: StorefrontRoundedIcon, title: 'Storefront', text: 'Delivery point and live ETA in the header, banners, 14 categories, buy-again, bestsellers, trending, SANTHE-store picks, local Gadag products, festive collections and nearby shops.' },
    { icon: SearchRoundedIcon, title: 'Bilingual search', text: 'Search in English or Kannada, with suggestions, recent searches, filters and sorting, and Kannada names on products.' },
    { icon: CompareArrowsRoundedIcon, title: 'Choose who delivers', text: 'Pick a pack size, then a seller: each dark store and shop that can deliver shows its own price, distance and ETA, with the best match marked.' },
    { icon: ShoppingCartCheckoutRoundedIcon, title: 'One cart per seller', text: 'Separate cards with their own delivery fee, ETA, minimum-order and free-delivery nudges, coupon and save-for-later. Checkout picks an address, contact, instructions and UPI QR or cash on delivery.' },
    { icon: QrCode2RoundedIcon, title: 'UPI QR payment', text: 'The store’s verified QR, the exact amount and steps to pay. “I have paid” only moves the payment to awaiting verification.' },
    { icon: TimelineRoundedIcon, title: 'Live tracking', text: 'An eight-step timeline from placed to delivered, the rider’s name and vehicle number, a Leaflet map with store, rider and home, the handover OTP, invoice, help and payment problem reports.' },
    { icon: StoreRoundedIcon, title: 'Shop dashboard', text: 'Today’s sales and orders, revenue, platform commission, estimated settlement, low stock, a 14-day sales chart, best sellers and items running low. Opening or closing the shop is one switch in Settings.' },
    { icon: FactCheckRoundedIcon, title: 'Shop orders', text: 'Accept with a 5 to 20-minute prep time or reject, mark items unavailable or suggest replacements, confirm UPI payments, pack and request a rider.' },
    { icon: QrCodeScannerRoundedIcon, title: 'Dark-store picking', text: 'A pick queue oldest first, items in bin order, scanning with a hardware scanner or the camera (BarcodeDetector), and a dispatch board of packed orders and riders.' },
    { icon: WarehouseRoundedIcon, title: 'Dark-store stock', text: 'Inventory, stock inward with batches, expiry and write-offs, damaged stock, suppliers, purchase orders, transfers between stores, reports and the store’s payment QR.' },
    { icon: TwoWheelerRoundedIcon, title: 'Rider app', text: 'Go online (location shared every 15 seconds), accept or reject offers within 60 seconds, collect the items, navigate with Google Maps or OpenStreetMap, and follow earnings and history.' },
    { icon: SwipeRightRoundedIcon, title: 'Slide to confirm', text: 'Riders confirm UPI payments or cash collected with a slider that also works by keyboard, after ticking that the merchant app shows the money arrived.' },
    { icon: PasswordRoundedIcon, title: 'OTP handover', text: 'A 4-digit code from the customer’s order page completes the delivery. It is refused while a UPI payment is still unverified.' },
    { icon: AdminPanelSettingsRoundedIcon, title: 'Admin console', text: 'District KPIs and analytics, approvals for shops, riders and payment QRs, users, shops, warehouses, riders, catalogue, coupons, notifications, support desk, roles and audit log.' },
    { icon: PaymentsRoundedIcon, title: 'Money trail', text: 'Payments expected against received per status, store and rider cash in hand, a reconciliation table with each verification, refunds and weekly retailer settlements.' },
    { icon: MapRoundedIcon, title: 'Zones and fees', text: 'Towns, PIN codes and circular delivery zones on a map, each with base and per-km fees, a free-delivery threshold and a minimum order.' },
    { icon: TuneRoundedIcon, title: 'Business rules', text: 'Allocation strategy and maximum distance, automatic rider offers, when stock is reserved, the cancellation window, auto-reject time and rider pay per delivery and per km.' },
    { icon: TranslateRoundedIcon, title: 'English and Kannada', text: 'Every area is translated, with a one-tap language switch, plus light and optional dark mode.' },
    { icon: GppGoodRoundedIcon, title: 'Security', text: 'Argon2id passwords, OTP and passkey sign-in, 15-minute access tokens in memory, rotating refresh cookies with reuse detection, CSRF checks, permission and ownership checks on every route and an audit log that can’t be edited.' },
    { icon: InstallMobileRoundedIcon, title: 'Installable PWA', text: 'Manifest, Workbox service worker, offline page, install prompt and web push support (keys pending configuration).' },
  ],

  steps: [
    { icon: LoginRoundedIcon, title: 'Pick a role', text: 'Open the live preview’s guest page and choose Customer, Shop owner, Dark-store manager, Delivery partner or Super admin. There is no sign-up, and the yellow Guest demo button switches roles later.' },
    { icon: CompareArrowsRoundedIcon, title: 'Choose who delivers', text: 'As Asha, open a product such as Cold-pressed Groundnut Oil and pick the SANTHE dark store or Shree Basaveshwar Kirana, each with its own price and ETA.' },
    { icon: ShoppingCartCheckoutRoundedIcon, title: 'Check out per store', text: 'Fill the cart from both sellers and check out the kirana order with UPI (scan QR), then tap I have paid. Demo orders are simulated and stay in your browser.' },
    { icon: StoreRoundedIcon, title: 'Accept and pack', text: 'Switch to Shop owner, open the new order, choose a prep time, accept it, start preparing and mark it packed.' },
    { icon: WarehouseRoundedIcon, title: 'Pick at the dark store', text: 'Order something from the SANTHE store too, then as Dark-store manager open Picking, accept, start picking, add each item (or type its SKU) and mark the order packed.' },
    { icon: TwoWheelerRoundedIcon, title: 'Deliver it', text: 'As Delivery partner, go online, accept the offer, tick the items and confirm pickup, start the trip, verify the payment with the slider and enter the OTP from Asha’s order page.' },
    { icon: AdminPanelSettingsRoundedIcon, title: 'Look over the district', text: 'As Super admin, browse the dashboard, approvals, payments, zones and settings. Admin changes are read-only in the demo, and Reset my demo data clears your orders.' },
    { icon: CloudOffRoundedIcon, title: 'Beyond the demo', text: 'The full version runs the Express API on PostgreSQL, so orders, stock reservations and payment verifications are real and shared, updates arrive live over Socket.IO, and sign-in uses OTP, password or passkeys. SMS, email, cloud storage, web push and a payment gateway have interfaces ready for live credentials.' },
  ],
  shortcuts: [
    { keys: ['↑', '↓'], action: 'Move through search suggestions' },
    { keys: ['Enter'], action: 'Open the selected suggestion or search for the typed text' },
    { keys: ['Esc'], action: 'Close the search suggestions' },
    { keys: ['→', '↑'], action: 'Move the slide-to-confirm handle (release early to spring back)' },
    { keys: ['End'], action: 'Confirm on the focused slide-to-confirm control' },
    { keys: ['Home', 'Esc'], action: 'Reset the slide-to-confirm control' },
    { keys: ['Enter'], action: 'Submit a scanned or typed SKU while picking' },
    { keys: ['←', '→'], action: 'Move between the boxes of the delivery OTP' },
  ],

  screenshots: [
    {
      src: shot('01-guest-entry.webp'),
      icon: LoginRoundedIcon,
      title: 'Guest entry',
      text: 'The hosted preview replaces sign-in with a role picker: Customer, Shop owner, Dark-store manager, Delivery partner and Super admin, each as a named person from the Gadag sample data, with a hint for taking one order from customer to shop to rider.',
    },
    {
      src: shot('02-storefront.webp'),
      icon: StorefrontRoundedIcon,
      title: 'Storefront',
      text: 'Asha’s home screen for Gadag-Betageri 582101: delivery in 12 minutes, a festival and pooja banner, the free-delivery and UPI-or-cash promises, and collections for fresh produce, Made in Gadag products and pooja items above the category grid.',
    },
    {
      src: shot('03-choose-seller.webp'),
      icon: CompareArrowsRoundedIcon,
      title: 'Choose who delivers',
      text: 'Cold-pressed groundnut oil from Nargund, with a Kannada name and two pack sizes. The SANTHE Gadag Dark Store (₹223.25, 12 min) is marked best for you, and Shree Basaveshwar Kirana offers it for ₹225 in 16 min.',
    },
    {
      src: shot('04-checkout.webp'),
      icon: ShoppingCartCheckoutRoundedIcon,
      title: 'Checkout per store',
      text: 'The kirana’s part of the cart checks out alone: Asha’s saved Home and Work addresses, the four items, free delivery above ₹199, a ₹5 handling charge and ₹491.70 to pay. The dark-store items wait in their own cart.',
    },
    {
      src: shot('05-shop-order.webp'),
      icon: StoreRoundedIcon,
      title: 'Shop order',
      text: 'The same order in Shree Basaveshwar Kirana’s dashboard: pick a 10-minute prep time, accept or reject, confirm the UPI payment, and mark single items unavailable or suggest a replacement.',
    },
    {
      src: shot('06-dark-store-picking.webp'),
      icon: QrCodeScannerRoundedIcon,
      title: 'Dark-store picking',
      text: 'A cash-on-delivery order being picked at WH-GDG-01: 2 of 6 units done. Staff scan a barcode or type the SKU, or tap +. Simulated demo orders carry no bin locations, so the Bin tiles show a dash.',
    },
    {
      src: shot('07-rider-offers.webp'),
      icon: TwoWheelerRoundedIcon,
      title: 'Rider offers',
      text: 'Manjunath is online and sharing his location. Both orders are offered with a countdown, what he earns, the trip and pickup distance, the item count and the payment type, and he accepts or rejects each one.',
    },
    {
      src: shot('08-live-tracking.webp'),
      icon: TimelineRoundedIcon,
      title: 'Live tracking',
      text: 'Out for delivery on Asha’s order page: the handover OTP 5743, the rider’s name and vehicle number with a call button, and a live OpenStreetMap view of the store, rider and home in Gadag.',
    },
    {
      src: shot('09-payments-reconciliation.webp'),
      icon: PaymentsRoundedIcon,
      title: 'Payments',
      text: 'The admin’s last 30 days: ₹90,583.70 expected from 129 payments, ₹81,666.80 received, ₹8,916.90 outstanding and ₹1,197 of cash still with a rider, broken down by status, by shop or warehouse and by rider.',
    },
    {
      src: shot('10-delivery-zones.webp'),
      icon: MapRoundedIcon,
      title: 'Locations & zones',
      text: 'Seven delivery zones across Gadag district on the map, from Nargund to Mundargi. The Gadag-Betageri City zone (6 km) charges ₹25 + ₹5/km, is free above ₹199, needs a ₹99 minimum order and has 1 warehouse, 2 shops and 2 riders.',
    },
  ],
};
