import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import ViewModuleRoundedIcon from '@mui/icons-material/ViewModuleRounded';
import TouchAppRoundedIcon from '@mui/icons-material/TouchAppRounded';
import LocalFloristRoundedIcon from '@mui/icons-material/LocalFloristRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import RedeemRoundedIcon from '@mui/icons-material/RedeemRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import CakeRoundedIcon from '@mui/icons-material/CakeRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import RsvpRoundedIcon from '@mui/icons-material/RsvpRounded';
import CollectionsRoundedIcon from '@mui/icons-material/CollectionsRounded';
import MusicNoteRoundedIcon from '@mui/icons-material/MusicNoteRounded';
import TimerRoundedIcon from '@mui/icons-material/TimerRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import TheatersRoundedIcon from '@mui/icons-material/TheatersRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import SmartphoneRoundedIcon from '@mui/icons-material/SmartphoneRounded';
import Diversity3RoundedIcon from '@mui/icons-material/Diversity3Rounded';

// Case study for https://github.com/raiden-56/wedding-invitation (The Invitation Atelier – a dashboard of bespoke,
// cinematic Indian invitation and wishes websites). Counts come from the repo: packages/shared/src/sites.js (17
// published designs in 6 categories), apps/* (17 design apps + the dashboard), packages/shared and scripts/.
// Screenshots were captured headless at 1440×770 with puppeteer-core from the GitHub Pages build at
// https://raiden-56.github.io/wedding-invitation/, where the dashboard is the root and every design lives in its own
// sub-folder. Each invitation was opened with its own opening button (seal, lamp, “Start the show”, letter, cradle,
// “Dive in”), then scrolled in steps so the Framer Motion reveals and lazy images had played before each capture;
// shot 04 is the Botanical Garden intro before the gate is touched. Shot 07 tapped three “reasons” cards, shot 08
// pressed “Discover the baby’s name”, and shot 09 opened the family-function app with ?occasion=engagement and then
// its own Occasion picker. No form was filled in or sent (the Bollywood RSVP ticket is shown empty) and no CSS was
// hidden. Countdowns, the “Live” badges and the birthday countdown move with the day you visit.
const shot = (file) => `/projects/wedding-invitation/${file}`;

export default {
  product: 'The Invitation Atelier',
  accent: '#A8874A',
  tagline:
    'A collection of seventeen bespoke Indian invitation and wishes websites — seven weddings, three birthday surprises, a baby shower, a naming ceremony, four first birthdays and one configurable family-function system — each a complete React app with its own palette, typography and opening ritual.',
  cover: shot('03-royal-burgundy.webp'),
  overview: [
    'The Invitation Atelier is a dark, gold-accented dashboard that groups seventeen invitation designs under six categories: Wedding Invitations, Birthday Wishes, Baby Shower, Naming Ceremony, First Birthday and Family Functions. Each card shows the design’s numeral, style, sample family and date, its four-colour palette and feature chips; pressing it drops a curtain in that design’s own colour with the hosts’ names and opens the invitation. Every invitation starts with a small ritual before the page unlocks: breaking a wax seal, touching a palace seal, opening a garden gate, touching the moon, lighting a Kerala nilavilakku, a film-reel countdown, opening a gift box or a heart-sealed envelope, opening a golden cradle or diving under the sea. Then it tells the occasion its own way: family blessings, a love story or the baby’s story, a gallery with a lightbox, event cards with calendar files, a live countdown, the venue with an embedded map and directions, and, in several designs, an RSVP. The birthday designs are personal surprises with a typed letter, candles to blow out and a last gift; the naming ceremony has an interactive name reveal; the first-birthday designs walk through the baby’s twelve months.',
    'It is an npm-workspaces monorepo of 18 Vite apps (React 19, Tailwind CSS 4, Framer Motion, Lenis smooth scrolling, Lucide icons and canvas-confetti) sharing one package for the site registry, countdown and scroll hooks, calendar (.ics and Google Calendar), map and RSVP helpers, motion primitives, a lightbox, background music and celebration effects, plus a first-birthday kit that four apps theme with their own colour tokens. All of a design’s content — names, dates, venues, story, photos, messages — sits in one data file, and dates carry the venue’s time-zone offset so a guest abroad still reads the muhurtham in Indian time. Locally each app runs on its own port; a GitHub Actions workflow builds them all and assembles one static GitHub Pages site. There is no server: RSVPs are composed into a WhatsApp or email message for the family, photos are Unsplash placeholders, and every couple and family is sample content.',
  ],
  highlights: [
    { value: 17, label: 'Invitation and wishes designs' },
    { value: 6, label: 'Categories on the dashboard' },
    { value: 18, label: 'Vite apps in one workspace' },
    { value: 6, label: 'Occasions in the configurable family app' },
  ],
  stack: [
    'React 19',
    'Vite 8',
    'Tailwind CSS 4',
    'Framer Motion',
    'Lenis smooth scroll',
    'Lucide icons',
    'canvas-confetti',
    'Web Audio API (music-box melodies)',
    'Canvas 2D (starfield)',
    'Google Maps embed',
    '.ics calendar files',
    'Google Fonts (Cormorant Garamond, Cinzel, Rozha One, Noto Serif Kannada …)',
    'npm workspaces',
    'concurrently',
    'GitHub Actions',
    'GitHub Pages',
  ],
  architecture: [
    { title: 'apps/dashboard', text: 'The Atelier itself: six category sections with jump links and design counts, a card per design with its palette, feature chips and a live-status badge, and an exit curtain in the design’s own colour before it navigates to the invitation.' },
    { title: 'apps/<design>', text: 'Seventeen independent React apps, from ivory-gold, royal-burgundy and kasavu to birthday-love, naming-ceremony, family-function and fb-sea. Each has its own components, @theme colours and fonts, opening ritual and a single data file for wedding, birthday, event or party content.' },
    { title: 'packages/shared', text: 'sites.js is the single source of truth for ports, hosted paths, categories and dashboard cards. Alongside it: useCountdown and scroll hooks, calendar, maps, RSVP and time-zone formatting utilities, Img, Lightbox, SiteNav and Reveal primitives, music and confetti effects, and the FirstBirthdayApp kit.' },
    { title: 'scripts + vite.js', text: 'run-all and build-all discover every app; the shared Vite config gives each app its own port locally or its sub-folder on GitHub Pages; assemble-pages.mjs copies the dashboard to the root and each design into its path, ready for the gh-pages branch.' },
  ],

  why: {
    intro:
      'In India an invitation is passed around on WhatsApp long before the card arrives: a PDF, a flat image or a video that guests have to search through for the date, the muhurtham time, the venue and a phone number to reply to. The Invitation Atelier treats each invitation as a small website a family sends as one link: it opens like a card, tells their story, puts every function on a calendar and a map, and lets guests reply in a tap. It is for families planning a wedding or a family function, for anyone sending a birthday surprise, and for the guests and relatives who open it on their phones.',
    points: [
      {
        icon: TouchAppRoundedIcon,
        title: 'An opening worth sharing',
        text: 'Every design begins with its own ritual — a wax seal, a garden gate, a temple lamp, a film countdown, a gift box — so the link feels like receiving a card, not opening a web page.',
      },
      {
        icon: CalendarMonthRoundedIcon,
        title: 'Every function in one place',
        text: 'Haldi, Mehendi, Sangeet, Pheras, Reception or the cradle ceremony each get a card with time, venue and dress code, a calendar file with a reminder the day before, and directions.',
      },
      {
        icon: RsvpRoundedIcon,
        title: 'Replies without accounts',
        text: 'Guests choose attending or not, how many seats and which functions; the answer opens as a ready WhatsApp or email message to the family. No sign-up and no server.',
      },
      {
        icon: LayersRoundedIcon,
        title: 'How it differs',
        text: 'Most e-invite tools swap names and colours into one template or export a video. Here each of the 17 designs is its own React app with its own layout, type and motion, built for Indian occasions (Malayalam, Devanagari and Kannada lettering, a sadya menu, muhurtham times in the venue’s time zone). Unlike Saanjh Studio, a photography studio’s single site with a server, database and client galleries, the Atelier has no backend at all: it is a catalogue of static guest-facing sites in one monorepo, each personalised through one data file.',
      },
    ],
    audience: [
      { title: 'Families and couples', text: 'Send a wedding, engagement, housewarming, baby shower or naming ceremony invitation as one link with every detail inside.' },
      { title: 'Guests and relatives', text: 'Open it on a phone, save each function to their calendar, get directions and reply on WhatsApp.' },
      { title: 'Someone planning a surprise', text: 'Send a birthday wish with photos, a letter, reasons, music, candles to blow out and a final gift.' },
      { title: 'Designers and developers', text: 'Copy a design folder, edit its data file and register it in sites.js to publish a new invitation.' },
    ],
  },

  solves: [
    {
      problem: 'A forwarded PDF hides the details guests actually need.',
      solution: 'Dates, muhurtham times, venues, dress codes and notes such as parking or temple attire sit in clear sections, with buttons for calendar, directions and copying the address.',
    },
    {
      problem: 'Guests abroad misread the time.',
      solution: 'Every date is stored with the venue’s offset and formatted in the event’s time zone, so a 9:15 AM muhurtham shows as 9:15 AM wherever the guest is.',
    },
    {
      problem: 'Multi-day weddings need several calendar entries.',
      solution: 'Each function has its own Calendar button, and one button downloads every function as a single .ics file with a reminder the day before; Google Calendar links are there too.',
    },
    {
      problem: 'Collecting RSVPs means chasing messages.',
      solution: 'The RSVP forms in Botanical Garden, Bollywood Premiere and every first-birthday design compose name, attendance, seat or adult and kid counts, functions and a note into a WhatsApp or email message.',
    },
    {
      problem: 'Templates make every invitation look the same.',
      solution: 'Seventeen designs with their own palettes, fonts and layouts, from palace burgundy and Kerala kasavu to a magazine issue, a starry night and a retro movie premiere.',
    },
    {
      problem: 'A birthday wish is just a text message.',
      solution: 'Three surprise designs with a gift box or envelope opening, a memory gallery, a typed letter, tap-to-reveal reasons, a cake whose candles you blow out, confetti or fireworks and a final gift.',
    },
    {
      problem: 'Each family function would need a new site.',
      solution: 'Celebrate is one configurable app for six occasions: change the active occasion in one config file and the colours, fonts, decorations, opening, floaters and melody follow, with each section switchable.',
    },
    {
      problem: 'Personalising code is hard for non-developers.',
      solution: 'All content lives in one data file per design; photos and music can be dropped into public/ and referenced by path.',
    },
  ],

  features: [
    { icon: DashboardRoundedIcon, title: 'The Atelier dashboard', text: 'Six category sections with pill links and counts, a card per design with its numeral, style, sample hosts, palette swatches, feature chips and a status badge, and a curtain in the design’s colour on the way in.' },
    { icon: TouchAppRoundedIcon, title: 'Opening rituals', text: 'Each design locks the page behind its own intro until the guest acts: a wax seal, palace seal, garden gate, moon, nilavilakku lamp, film-reel countdown, gift box, heart-sealed envelope, golden cradle, star lighting, jungle leaves, balloon or a dive under the sea.' },
    { icon: FavoriteRoundedIcon, title: 'Seven wedding designs', text: 'Ivory & Gold, Royal Burgundy, The Editorial, Botanical Garden, Celestial Night, Kasavu Kerala and Bollywood Premiere, each with families, story, gallery, events, countdown and venue told in its own style.' },
    { icon: CalendarMonthRoundedIcon, title: 'Event cards and calendar', text: 'Function cards with times, venue and dress code; per-event or all-events .ics downloads with a one-day reminder, and Google Calendar links.' },
    { icon: PlaceRoundedIcon, title: 'Venue, map and directions', text: 'Venue photo and notes, a key-less Google Maps embed, Google Maps and Apple Maps directions, and Copy address.' },
    { icon: TimerRoundedIcon, title: 'Live countdowns', text: 'Days, hours, minutes and seconds to the muhurtham or party; birthdays count down to the next date each year, or celebrate on the day.' },
    { icon: RsvpRoundedIcon, title: 'WhatsApp and email RSVP', text: 'Attending or not, guest or seat counts, the functions to join and a note, sent as a pre-written message to the family’s number or address.' },
    { icon: CollectionsRoundedIcon, title: 'Galleries and lightbox', text: 'Masonry, polaroid, film-still, arch and album layouts, Royal Burgundy’s cinematic slideshow with pause and full screen, and a shared lightbox with keyboard navigation.' },
    { icon: CakeRoundedIcon, title: 'Birthday surprises', text: 'Pastel Dreams, Love Letter and Black & Gold Gala: memory galleries, a typewriter letter, six tap-to-reveal reasons, a story timeline, a cake to make a wish on, confetti, hearts or golden fireworks and a mystery gift.' },
    { icon: RedeemRoundedIcon, title: 'Naming ceremony reveal', text: 'Little Star’s gift box reveals the baby’s name in script with its Kannada and Sanskrit spelling and meaning; the reveal can replay, be hidden, or say the name is still a secret.' },
    { icon: SmartphoneRoundedIcon, title: 'First-birthday kit', text: 'One set of sections — invitation, twelve monthly milestones with photos, all about me, album, one-candle cake smash, party and an adults-and-kids RSVP — themed four ways: starry night, jungle, pastel rainbow and under the sea.' },
    { icon: PaletteRoundedIcon, title: 'Celebrate, one config for six occasions', text: 'Housewarming, engagement, wedding, birthday, baby shower and naming ceremony, each with its own colours, fonts, decor (toran, rings, balloons, cradle…), door, envelope or gift opening and melody; a floating Occasion picker updates ?occasion= for sharing.' },
    { icon: MusicNoteRoundedIcon, title: 'Music after a tap', text: 'Birthday, baby, naming and family designs start music only after the guest taps, with play, pause and mute; without an mp3 a Web Audio music box plays Happy Birthday, Twinkle Twinkle or a Brahms lullaby.' },
    { icon: TranslateRoundedIcon, title: 'Indian detail', text: 'Shri Ganesh invocations in Devanagari, Malayalam headings in Kasavu Kerala, a Hindi tagline for the Bollywood poster, an 18-dish sadya on a banana leaf and family blessings from both sides.' },
    { icon: AutoAwesomeRoundedIcon, title: 'Motion', text: 'Framer Motion reveals, image wipes and page curtains, Lenis smooth scrolling paused during intros and lightboxes, and a canvas starfield in Celestial Night, all toned down for reduced-motion users.' },
    { icon: TuneRoundedIcon, title: 'One data file per design', text: 'Names, ISO dates with offset, venues with coordinates, story, photos, RSVP number and music for each design, with responsive Unsplash images until real photos are added.' },
    { icon: TerminalRoundedIcon, title: 'One site from 18 apps', text: 'A shared Vite config runs every app on its own port locally and builds it into a sub-folder for GitHub Pages, where the dashboard is the root.' },
  ],

  steps: [
    { icon: DashboardRoundedIcon, title: 'Open the Atelier', text: 'Open the live site and read the six category pills with their counts; click one to jump to that group of cards.' },
    { icon: ViewModuleRoundedIcon, title: 'Pick a design', text: 'Each card shows the style, sample hosts and date, palette and features. Press it: a curtain in the design’s colours shows the names, then the invitation loads.' },
    { icon: TouchAppRoundedIcon, title: 'Perform the opening', text: 'The page waits for you: touch the seal, the lamp, the wreath or the moon, press Start the show or open the envelope or gift.' },
    { icon: CollectionsRoundedIcon, title: 'Scroll the story', text: 'Use the top menu to jump between sections. Open any photo in the gallery and move through it with the arrow keys; Esc closes it.' },
    { icon: PlaceRoundedIcon, title: 'Save the date and find the venue', text: 'Press Calendar on a function or the all-events button, then Google Maps, Apple Maps or Copy address in the venue section.' },
    { icon: ConfirmationNumberRoundedIcon, title: 'Try an RSVP', text: 'In Bollywood Premiere, Botanical Garden or a first-birthday design, fill in the form and press WhatsApp or Email: it only opens a pre-written message, which you can close without sending.' },
    { icon: Diversity3RoundedIcon, title: 'Open the other occasions', text: 'Tap the reasons in Love Letter, blow out the candles, reveal the name in Little Star, and use the Occasion button at the bottom left of Celebrate to switch between six occasions.' },
    { icon: TheatersRoundedIcon, title: 'Beyond the demo', text: 'Each design is a ready template: for a real event the family’s names, dates, venues, photos, music and WhatsApp number go into its one data file and it is published as their own link. Replies arrive as WhatsApp or email messages; there is no guest database or server.' },
  ],
  shortcuts: [
    { keys: ['←', '→'], action: 'Previous or next photo in a gallery lightbox' },
    { keys: ['Esc'], action: 'Close the lightbox' },
  ],

  screenshots: [
    {
      src: shot('01-collection.webp'),
      icon: DashboardRoundedIcon,
      title: 'The Atelier',
      text: '“The Invitation Atelier”, Collection MMXXVII, with the six category pills and their counts: Wedding Invitations 7, Birthday Wishes 3, Baby Shower 1, Naming Ceremony 1, First Birthday 4 and Family Functions 1. The pills jump to each group; the first, Wedding Invitations, begins below.',
    },
    {
      src: shot('02-wedding-cards.webp'),
      icon: ViewModuleRoundedIcon,
      title: 'Design cards',
      text: 'The first three of seven wedding cards: I · Ivory & Gold (Aarohi & Kabir, 13 February 2027), II · Royal Burgundy (Meera & Rajveer, 5 March 2027) and III · The Editorial (Isha & Arjun, 24 April 2027), each with its palette, Live badge, Open button, description and feature chips.',
    },
    {
      src: shot('03-royal-burgundy.webp'),
      icon: FavoriteRoundedIcon,
      title: 'Royal Burgundy',
      text: 'After the seal is touched: “Two royal houses. One eternal union.” over a flower-hung palace pavilion, Meera & Rajveer, Friday 5 March 2027, Udaipur, Rajasthan, inside a gold frame with Families, Journey, Gallery, Events and Venue in the menu.',
    },
    {
      src: shot('04-garden-gate.webp'),
      icon: LocalFloristRoundedIcon,
      title: 'Botanical Garden opening',
      text: 'The intro before anything else loads: a blossom wreath for Ananya & Rohan, 20 · 02 · 2027, on a wall of drifting leaves, and “Touch the wreath to open the garden gate”.',
    },
    {
      src: shot('05-kasavu-venue.webp'),
      icon: PlaceRoundedIcon,
      title: 'Kasavu Kerala venue',
      text: 'Guruvayur Sree Krishna Temple with its address, the request for traditional attire, the embedded map with the temple pinned, and Google Maps, Apple Maps, Copy address and All ceremonies for the calendar.',
    },
    {
      src: shot('06-bollywood-rsvp.webp'),
      icon: ConfirmationNumberRoundedIcon,
      title: 'Bollywood ticket RSVP',
      text: '“Book Your Seats” by 1 April 2027: a cinema ticket with the name, Count me in! or Can’t make it, a seat counter, the Mehendi, Sangeet Night, The Wedding and Reception chips, Book via WhatsApp or Email, and a stub for Grand Lawns, 08.05.2027. Shown empty; nothing was sent.',
    },
    {
      src: shot('07-birthday-love.webp'),
      icon: FavoriteRoundedIcon,
      title: 'Love Letter: reasons',
      text: 'Meher’s birthday letter, “Reasons I adore you”: six cards, three of them tapped (your laugh, your courage, the way you dance) to show the note written for each.',
    },
    {
      src: shot('08-name-reveal.webp'),
      icon: RedeemRoundedIcon,
      title: 'Naming ceremony reveal',
      text: 'Little Star after Discover the baby’s name: “Introducing Aadhya” in gold script, spelt ಆದ್ಯಾ in Kannada and आद्या in Sanskrit, with its meaning and Watch the reveal again.',
    },
    {
      src: shot('09-family-function.webp'),
      icon: PaletteRoundedIcon,
      title: 'Celebrate: occasion picker',
      text: 'The family-function app as an engagement — “We’re Engaged!”, Kavya & Nikhil, Sunday 14 February 2027 at Taj Falaknuma Palace — with the Occasion picker open on its six occasions, each with its own colours and opening.',
    },
    {
      src: shot('10-first-birthday.webp'),
      icon: CakeRoundedIcon,
      title: 'Under the Sea: my first year',
      text: 'Kiaan’s first birthday, “My First Year” month by month: eight of the twelve milestone photos, from Hello, world! and My very first smile to Rolled over all by myself, each opening in the lightbox.',
    },
  ],
};
