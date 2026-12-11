import ArchitectureRoundedIcon from '@mui/icons-material/ArchitectureRounded';
import ViewInArRoundedIcon from '@mui/icons-material/ViewInArRounded';
import DirectionsWalkRoundedIcon from '@mui/icons-material/DirectionsWalkRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import HomeWorkRoundedIcon from '@mui/icons-material/HomeWorkRounded';
import ChairRoundedIcon from '@mui/icons-material/ChairRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import ThreeSixtyRoundedIcon from '@mui/icons-material/ThreeSixtyRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';
import RateReviewRoundedIcon from '@mui/icons-material/RateReviewRounded';
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded';
import CameraAltRoundedIcon from '@mui/icons-material/CameraAltRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';

// Case study for https://github.com/raiden-56/Interior-design (Interior Studio), as of commit ea1dc22.
// Live studio: https://planwalk-app.vercel.app/login (Vercel; was interior-design-lemon-one.vercel.app). It has no guest mode.
// Screenshots: the hosted accounts are not ours to use, so apps/web was built and served on localhost
// (`next build` + `next start`) with AUTH_SECRET and AUTH_ACCOUNTS set for that one process only: a throwaway
// super-admin test account whose random password was generated in the capture script and typed only into the
// localhost sign-in page. No backend was run (projects are kept in the browser). Everything shown was made through
// the UI: three projects from the plan gallery (3 BHK apartment, two-storey house, modern elevation), a "Budget fit"
// design option built from the sample products that ship in apps/web/public/catalogue, and a view-only client link
// for a made-up client ("Asha Rao") opened in a separate, signed-out browser profile. No API key was entered and
// nothing was sent anywhere. Captured at 1440×770 with puppeteer-core in headless Chrome on the laptop's graphics
// card (ANGLE/D3D11); the floor-plan shot uses the light theme, the rest the default dark theme. The photoreal
// render is the app's own path tracer at HD, High quality. Nothing was hidden with CSS.
const shot = (file) => `/projects/dream-interior-design/${file}`;

export default {
  product: 'Interior Studio',
  accent: '#0284c7',
  tagline:
    'Design a home in the browser, walk a client through it, then price it, fit it to their budget and send a link they can approve from their phone.',
  cover: shot('04-3d-dollhouse.webp'),
  overview: [
    'Dream Interior Design (Interior Studio) is a browser-based studio for interior designers. You start from one of twelve furnished house plans (1 to 3 BHK flats, a duplex, a two-storey house and three finished street elevations) or a blank canvas, draw walls, doors, windows and rooms on a 2D plan, and furnish it from a catalogue of 100+ pieces modelled from real parts. The same model is the 3D view, with a dollhouse wall cut, an exterior view, every storey pulled apart, a sun you move through the day and clouds, and a first-person walkthrough with doors, stairs, a lift and a minimap. A path tracer turns any view into a photoreal render, and 360° panoramas and phone AR put a piece or a whole room at real size in the client’s own room.',
    'What sets it apart is that it carries on after the drawing is done. Typical home planners stop at a plan and a render, and the closest project in this portfolio, SpaceFlow, uses 3D to book desks in a building that already exists. Interior Studio works out a bill of quantities from the design (paint, flooring, skirting, doors, furniture, fee and GST), suggests cheaper or better products from sellers to fit a budget, keeps design options side by side, and sends a signed, watermarked client link with a shopping list where the client approves or questions each piece and sends the answer back. It also has five account roles, a branded proposal PDF, lead capture and an AI plan builder that works with your own Claude or OpenAI key or over MCP. The live demo opens on a sign-in page with no guest mode; clients never need an account.',
  ],
  highlights: [
    { value: 12, label: 'Furnished house plans' },
    { value: 100, suffix: '+', label: 'Catalogue pieces' },
    { value: 100, suffix: '+', label: 'Materials and finishes' },
    { value: 5, label: 'Account roles' },
  ],
  stack: [
    'Next.js 15',
    'React 19',
    'TypeScript',
    'Three.js',
    'React Three Fiber + drei',
    'three-gpu-pathtracer',
    'WebXR',
    'PixiJS 8',
    'Zustand 5',
    'Tailwind CSS 4',
    'driver.js',
    'FastAPI',
    'SQLAlchemy',
    'Anthropic SDK',
    'MCP',
    'Vercel',
  ],
  architecture: [
    { title: 'packages/core', text: 'The project model and editor engine in plain TypeScript: geometry, snapping, collision, units and commands with exact inverses, so undo is precise and nothing depends on the DOM or Three.js.' },
    { title: 'apps/web', text: 'The Next.js studio. The 2D plan (PixiJS), the 3D view (React Three Fiber) and the walkthrough all read one project. Middleware and API routes check the signed session role, sign client links and proxy the storage service.' },
    { title: 'apps/web/src/lib', text: 'The selling side: estimate, budget swaps, design options, feedback links, leads, branding, proposal PDF, panoramas and AR alignment, plus the 20 MCP tools that let an AI assistant build a project.' },
    { title: 'backend', text: 'An optional FastAPI + SQLAlchemy store for projects, behind a shared token, with a Claude-backed planner for the in-editor assistant when an Anthropic key is configured.' },
  ],

  why: {
    intro:
      'An interior designer’s week is a CAD drawing, a separate renderer, a spreadsheet of quantities, a PDF of products and a WhatsApp thread where the client tries to explain which sofa they meant. Interior Studio is the one tab where the design, the price and the client’s answer live together.',
    points: [
      {
        icon: ViewInArRoundedIcon,
        title: 'One model, every view',
        text: 'Plan, 3D, walkthrough, render, 360° view, AR and drawings are all made from the same project, so a wall moved in the plan is solid in the walkthrough on the next frame.',
      },
      {
        icon: DirectionsWalkRoundedIcon,
        title: 'Clients see it before it is built',
        text: 'Instead of reading dimensions, a client walks the rooms, opens doors, looks round a 360° view on their phone or stands a sofa on their own floor in AR.',
      },
      {
        icon: CalculateRoundedIcon,
        title: 'The price follows the design',
        text: 'Quantities, budget swaps and option totals are worked out from what is drawn, so the estimate never lags behind the last change.',
      },
      {
        icon: RateReviewRoundedIcon,
        title: 'Approval without a call',
        text: 'The client marks each piece Looks good or Change this, picks an option and sends it back as a link that drops into the designer’s feedback inbox.',
      },
    ],
    audience: [
      { title: 'Interior designers and studios', text: 'Design, present, price and win the job, with the team on designer, admin and super-admin accounts.' },
      { title: 'Clients and homeowners', text: 'Open a link on any phone, walk through the design, compare options and approve it. No account needed.' },
      { title: 'Contractors on site', text: 'A read-only site view with the plan, 3D, walkthrough, a quantities list without money, and the PDF and CAD drawings.' },
      { title: 'Furniture sellers', text: 'Their products, prices, buy links and 3D models appear in designs, estimates and the client’s shopping list.' },
    ],
  },

  solves: [
    {
      problem: 'Clients can’t read a floor plan.',
      solution: 'Press 2 for 3D or Walk to step inside. Room labels show each room’s size and area, and a client link includes the walkthrough unless you switch it off.',
    },
    {
      problem: 'Starting from a blank page is slow.',
      solution: 'Twelve furnished plans with footprint, carpet area, rooms and furniture count to compare first, an AI builder that draws a plan from a brief, or trace a photographed paper sketch.',
    },
    {
      problem: 'Furniture is placed where it doesn’t fit.',
      solution: 'Will it fit marks every catalogue card Fits, Just fits, Too big or Too tall for the chosen room, and a piece being moved turns amber or red when it touches another piece, a wall or a doorway.',
    },
    {
      problem: 'Renders need a separate tool.',
      solution: 'Photoreal render path-traces the current 3D view in the browser at HD to 2K, using the same sun and clouds, and the PNG can carry the studio’s badge.',
    },
    {
      problem: 'Quoting takes an evening with a spreadsheet.',
      solution: 'The cost estimate measures furniture, paint (with litres), flooring with wastage, ceiling, skirting, doors and windows, then adds the design fee and GST. Every rate can be typed over and the whole thing exported as CSV.',
    },
    {
      problem: 'The design is over the client’s budget.',
      solution: 'Fit to budget suggests cheaper products of the same kind and size from the catalogue (or upgrades when there is room) and saves them as a separate design option to compare.',
    },
    {
      problem: 'Feedback arrives as vague messages.',
      solution: 'On the link the client approves or questions each piece with a note, chooses an option and sends it back by WhatsApp or email. Show takes the designer straight to that piece.',
    },
    {
      problem: 'Shared designs get copied.',
      solution: 'Client links are signed, expire on a date you choose, can have a passcode, are watermarked with the recipient’s name and have no export, download or printing.',
    },
  ],

  features: [
    { icon: ArchitectureRoundedIcon, title: '2D floor plan', text: 'Walls, doors (in, out or both ways, single or double), windows, rooms, measuring, grid snapping, box select, exact undo and metres, centimetres, feet and inches or inches.' },
    { icon: HomeWorkRoundedIcon, title: 'Plan gallery', text: 'Twelve furnished plans, including a duplex, a two-storey house on a 35 × 50 ft plot and three finished street elevations, each with areas, rooms and furniture count.' },
    { icon: ChairRoundedIcon, title: 'Catalogue and fit checks', text: 'Over 100 pieces built from real parts, facade pieces, dividers and curtains, stairs and lifts, drag and drop, and a fit verdict per room on every card.' },
    { icon: PaletteRoundedIcon, title: 'Materials', text: 'Over 100 finishes with textures drawn in the browser: woods, marbles, tiles, concrete, brick, metals, fabrics and glass, with a different finish allowed on each side of a wall.' },
    { icon: ViewInArRoundedIcon, title: '3D view panel', text: 'Dollhouse with a wall cut, Exterior, a rendered Plan and Walk, floor-by-floor or all floors pulled apart, sun and clouds, room labels and a turntable.' },
    { icon: DirectionsWalkRoundedIcon, title: 'First-person walkthrough', text: 'Collision with walls and furniture, doors, seats, stairs and a lift, routes drawn on the floor, a minimap, third-person and free cameras, and MP4 recording.' },
    { icon: CameraAltRoundedIcon, title: 'Photoreal render', text: 'A GPU path tracer with Draft, High and Ultra quality at HD to 2K, plus PNG snapshots and PDF and DXF drawing sets with or without a watermark.' },
    { icon: ThreeSixtyRoundedIcon, title: '360° views and AR', text: 'Quick or path-traced panoramas you look round by dragging or moving the phone, a single piece or a whole room in AR on Android (WebXR) and iPhone.' },
    { icon: StorefrontRoundedIcon, title: 'Seller products', text: 'Products with price, seller, SKU, buy link, WhatsApp number, finishes and an optional .glb model shown at real size, added by hand or imported from a catalogue file.' },
    { icon: CalculateRoundedIcon, title: 'Estimate and proposal', text: 'A bill of quantities measured from the design, editable rates, CSV export, and a branded proposal PDF with renders, plans, product cards, terms and a place to sign.' },
    { icon: SavingsRoundedIcon, title: 'Budget and options', text: 'Fit to budget suggests swaps to meet a figure, and design options (A, B, C…) each keep their own total for the client to compare.' },
    { icon: ShareRoundedIcon, title: 'Client links', text: 'View only or can edit, expiry and passcode, walkthrough on or off, prices and a shopping list on or off. The link carries the design, so it opens without a server.' },
    { icon: RateReviewRoundedIcon, title: 'Feedback and leads', text: 'Per-piece approval, option choice and budget requests come back into a feedback inbox. A Book a consultation form on links fills a Leads list with status and notes.' },
    { icon: AutoAwesomeRoundedIcon, title: 'AI assistant', text: 'Ctrl+K: “add a grey sofa near the window”. Changes are previewed and applied only when you confirm, using built-in rules or Claude when the server has a key.' },
    { icon: SmartToyRoundedIcon, title: 'AI plan builder and MCP', text: 'Describe a home and have it drawn with your own Claude or OpenAI key, or let Claude Desktop, Cursor, Codex or Claude Code build it with 20 studio tools over MCP.' },
    { icon: AdminPanelSettingsRoundedIcon, title: 'Roles and themes', text: 'Super admin, admin, designer, contractor and viewer, checked on the server; light, dark or system theme; guided tour; phone layouts for client links and the walkthrough.' },
  ],

  steps: [
    { icon: LoginRoundedIcon, title: 'Sign in (or open a client link)', text: 'The live demo opens on a sign-in page. There is no guest mode, so the studio needs an account set up by its owner. Clients don’t: they open the read-only link a designer sends them.' },
    { icon: HomeWorkRoundedIcon, title: 'Start a project', text: 'New project, compare plans in the gallery, then Use this plan. Or pick Blank canvas, trace a paper sketch, or have the AI builder draw one from a brief.' },
    { icon: ArchitectureRoundedIcon, title: 'Draw and furnish', text: 'B walls, D doors, N windows, R rooms, M measure. Drag pieces from the Furniture tab onto the plan, and pick a room under Will it fit to see what fits.' },
    { icon: PaletteRoundedIcon, title: 'Finish it', text: 'Select a wall, floor or piece and click a finish in the Materials tab. In 3D, click one face of a wall to finish only that side.' },
    { icon: DirectionsWalkRoundedIcon, title: 'Look and walk', text: 'Press 2, open the View panel for Dollhouse, Exterior or All floors, then Walk: WASD to move, E for doors and seats, double-click the floor to walk there.' },
    { icon: CameraAltRoundedIcon, title: 'Render and present', text: 'Export, then Photoreal render or 360° panorama. AR in the top bar puts a room on the client’s floor through a phone camera.' },
    { icon: CalculateRoundedIcon, title: 'Price and share', text: 'The calculator icon opens the estimate, the megaphone has Fit to budget and the proposal, and the share icon makes a client link with the options you choose.' },
    { icon: DnsRoundedIcon, title: 'Beyond the demo', text: 'Connected to its FastAPI storage service, projects sync across devices and client links always show the latest saved version; with an Anthropic key on the server, the assistant plans with Claude.' },
  ],
  shortcuts: [
    { keys: ['V'], action: 'Select' },
    { keys: ['B'], action: 'Draw walls' },
    { keys: ['D', 'N'], action: 'Door / window' },
    { keys: ['R'], action: 'Room' },
    { keys: ['M'], action: 'Measure' },
    { keys: ['H'], action: 'Pan (or hold Space)' },
    { keys: ['1', '2'], action: 'Plan / 3D' },
    { keys: ['F'], action: 'Fit to screen' },
    { keys: ['G', 'R', 'S'], action: 'Grab / rotate / scale in 3D' },
    { keys: ['[', ']'], action: 'Rotate 15°' },
    { keys: ['Ctrl', 'K'], action: 'AI assistant' },
    { keys: ['Ctrl', 'Z'], action: 'Undo' },
    { keys: ['Ctrl', 'D'], action: 'Duplicate' },
    { keys: ['Ctrl', 'S'], action: 'Save now' },
    { keys: ['Ctrl', 'B'], action: 'Hide the left panel' },
    { keys: ['?'], action: 'Shortcuts and tour' },
  ],

  screenshots: [
    {
      src: shot('01-dashboard.webp'),
      icon: DashboardRoundedIcon,
      title: 'Projects dashboard',
      text: 'Signed in as a super admin: three projects saved in this browser, the ready-made plans below, and buttons for the Platform, Team and Leads pages, the default unit, import and the light, dark or system theme. The pill on the left says projects are local only because no storage service is connected.',
    },
    {
      src: shot('02-plan-gallery.webp'),
      icon: HomeWorkRoundedIcon,
      title: 'Compare plans before you start',
      text: 'The plan gallery with the two-storey house on a 35 × 50 ft plot selected: 3 floors, 494 m² carpet area, 5 bedrooms and 120 pieces of furniture, with every room’s area and what the plan is good for. Filters cover 1 to 3 BHK, duplex, house elevations, studio, single room and blank.',
    },
    {
      src: shot('03-floor-plan.webp'),
      icon: ArchitectureRoundedIcon,
      title: 'Floor plan in the light theme',
      text: 'The 3 BHK apartment as ink on paper, with the L-shaped sofa selected: position, rotation, footprint, a ₹75,000 unit price and See it in a room (AR) on the right. On the left, every catalogue card says whether it fits the Living & Dining room.',
    },
    {
      src: shot('04-3d-dollhouse.webp'),
      icon: ViewInArRoundedIcon,
      title: 'Dollhouse view',
      text: 'The same apartment in 3D with the walls cut down to 1.7 m and room labels giving each room’s size and area. The View panel sets the cut, the time of day, clouds, furniture on or off and the graphics quality, and names the graphics card in use.',
    },
    {
      src: shot('05-all-floors.webp'),
      icon: LayersRoundedIcon,
      title: 'Every floor at once',
      text: 'The two-storey house with All floors on: ground floor, first floor and roof terrace pulled 2.7 m apart, each with a clickable tag, so you can see the stacked staircase, the car porch and the terraces together.',
    },
    {
      src: shot('06-walkthrough.webp'),
      icon: DirectionsWalkRoundedIcon,
      title: 'Walking through the living room',
      text: 'First person in the Living & Dining room with the side panels hidden: the sofa, the dining table and chairs, and a ceiling fan above. The minimap shows where you stand, and the bar below lists the keys for moving, doors, ceiling, navigation, cameras and recording.',
    },
    {
      src: shot('07-photoreal-render.webp'),
      icon: CameraAltRoundedIcon,
      title: 'Photoreal render of the facade',
      text: 'The modern elevation house path-traced from its Exterior view at 4:30 PM: 1280 × 720 at High quality, rendered in the browser on the graphics card and ready to download as a PNG, with an optional studio badge.',
    },
    {
      src: shot('08-cost-estimate.webp'),
      icon: CalculateRoundedIcon,
      title: 'Cost estimate from the design',
      text: 'Wall paint measured at 4,918.7 sq ft (about 84 L for two coats), three floor finishes with 8% wastage, ceiling, skirting along the room perimeters, and 9 doors and 9 windows, each with a rate you can type over. At the bottom, the ₹18,14,696 subtotal gets a 10% design fee and then GST.',
    },
    {
      src: shot('09-fit-to-budget.webp'),
      icon: SavingsRoundedIcon,
      title: 'Fit to budget',
      text: 'The ₹23,55,476 design against a ₹23,00,000 budget. Swapping the sofa, dining table, beds and TV unit for products from the sample seller catalogue brings it to ₹22,94,210, ₹5,790 under. Each swap can be changed or kept, then saved as a new design option.',
    },
    {
      src: shot('10-client-link.webp'),
      icon: GroupsRoundedIcon,
      title: 'What the client sees',
      text: 'The view-only link opened without signing in: watermarked with the client’s name, access ending in 14 days, Option A and Budget fit with their totals and an I prefer this button, and a shopping list of every piece with seller and price.',
    },
  ],
};
