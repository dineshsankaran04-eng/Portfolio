import type { CaseStudy, Img } from "./types";

/*
  CASE STUDIES: the long version and the short "conscious version" of each project.
  Written from Dinesh's Behance case studies. Every number here comes from them; nothing is invented.
  Both projects are self-initiated concepts, so outcomes are "intended", never "results".
*/
const img = (path: string, width: number, height: number, alt: string): Img => ({ src: `/images/projects/${path}`, width, height, alt });

const decathlon = {
  cover: img("decathlon-gamification/cover.webp", 1814, 625, "Campaign banner: a runner with the Decathlon app, DecaCoins and the three reward club cards."),
  screens: img("decathlon-gamification/screens.webp", 1560, 840, "Three redesigned screens: running stats, the new homepage with the Compete, Collect, Climb banner, and DecaHub with the progress card and challenges."),
  flow: img("decathlon-gamification/flow.webp", 1640, 810, "Flow diagram: the existing flow and the new DecaHub both come from Home; DecaHub leads to Run, Challenges, Rewards and Stats."),
  focused: img("decathlon-gamification/kept-focused.webp", 660, 730, "Old and new homepage side by side: the new one adds the challenge banner and a DecaHub tab."),
  interface: img("decathlon-gamification/interface.webp", 916, 1050, "Six screens: Home, DecaHub, Stats, Rewards, Challenges and Run."),
};

const block = {
  cover: img("block/cover.webp", 801, 435, "The Block wordmark behind three phones: gym search, splash screen and a gym listing."),
  problem: img("block/problem.webp", 801, 770, "Problem statement card with five user needs: low-friction booking, real-time availability, flexibility, safety and trust, transparency."),
  architecture: img("block/architecture.webp", 801, 530, "Information architecture: from Home to search, map, list, filters, favourites, bookings and profile, ending in slot list, booking and payment."),
  home: img("block/home.webp", 801, 740, "Annotated home screen: search bar, day selector, time-slot chips, gym photo card, distance indicator, favourite button and location selector."),
  screens: img("block/screens.webp", 801, 1020, "All screens: splash, sign-up, login, home, map view, filters, listing, confirmation, favourites, history, upcoming and profile."),
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "decathlon-gamification",
    readMinutes: { full: 6, short: 2 },
    full: [
      { image: decathlon.cover },
      {
        heading: "The Instagram discovery",
        body: [
          "I never followed Decathlon closely. I knew the big stores and the fun of trying gear in person, and that was it. Then, scrolling Instagram, I kept seeing people tag **#DecathlonPlay** while running a **10K**. Decathlon wasn't just selling gear; it was bringing people together for **fitness activities**.",
          "Out of curiosity I opened their e-commerce app, and that's where it turned. **The app felt disconnected from the brand's vibrant offline energy.** People were excited about the events and the stores, but the app felt purely transactional. Delayed deliveries and an inconsistent online experience made it feel out of sync with everything else Decathlon stood for.",
        ],
        list: ["Disconnected from the in-store experience", "Delivery and service concerns", "Limited user engagement"],
      },
      {
        body: ["If Decathlon could bring people together for challenges offline, why not online? That's when the idea hit me."],
      },
      {
        heading: "The solution",
        body: [
          "To boost engagement, I centred the gamification around **running challenges**, a sport that already sees high participation through Decathlon's offline events.",
          "I introduced a new **DecaPoints system**, where users earn coins by completing challenges of varying difficulty. These coins help them climb three membership tiers: **Beginner Boosters, Active Achievers and Peak Performers**, each unlocking exclusive rewards. Coins and tier status **reset every quarter**, so there is always a reason to come back.",
        ],
        image: decathlon.screens,
      },
      {
        heading: "The flow",
        body: ["The existing shopping flow stays untouched. A new **DecaHub** sits next to it, and leads to Run, Challenges, Rewards and Stats."],
        image: decathlon.flow,
      },
      {
        heading: "Decision 1: Kept it focused",
        body: [
          "Since engagement was the main goal, I **limited the redesign to the homepage**. That kept the impact high without overcomplicating the journey.",
          "To fit the new DecaHub icon into the bottom navigation, I reorganised it, and repositioned the homepage's features by how often they're used. The challenge banner went in only after the layout was reworked around it, inside a fixed space, so it blends in instead of fighting for attention.",
        ],
        image: decathlon.focused,
      },
      {
        heading: "Learning from the competition",
        body: ["Before deciding anything, I studied Nike Run Club, Adidas Running and Strava closely."],
        list: [
          "**Nike Run Club**: guided motivation and progress that feels rewarding without being overwhelming. I borrowed the central space for tracking milestones, and made the rewards more explicit.",
          "**Adidas Running**: detailed performance data. I kept the useful stats (distance, pace, steps) but in a lighter, beginner-friendly layout.",
          "**Strava**: fitness as a social game. I took the challenge format, but left out the heavy social pressure so the app stays inclusive for casual runners.",
        ],
      },
      {
        heading: "Decision 2: A three-tier reward system",
        body: [
          "Airline points, credit card perks and game rankings mostly stick to three levels, like Silver, Gold and Platinum. People get it right away, and it makes levelling up feel familiar.",
          "**Beginner Booster Club** (10% off) welcomes new users with low-pressure, early wins. **Active Achievers Club** (15% off) rewards consistency. **Peak Performers Club** (20% off) celebrates the most dedicated runners with premium rewards.",
          "Coins come from two places: finishing challenges (the harder the challenge, the more coins) and shopping (**10 DecaCoins for every ₹500 spent**). Every new user starts with a welcome bonus of 50 coins. The tiers open at 100, 500 and 1000 coins.",
        ],
      },
      {
        heading: "Decision 3: A banner that explains itself",
        body: [
          "The homepage banner is the first touchpoint for the new feature. Its headline, **\"Compete. Collect. Climb.\"**, sums up the whole journey: take on challenges, earn coins, climb the tiers. It shows the welcome bonus, a clear Take Challenge button and a preview of the three clubs, and keeps the detailed rules for later.",
        ],
      },
      {
        heading: "Decision 4: What usability testing taught me",
        body: ["My first progress card was a tall, vertical tier ladder with the coin count on the side. Testers were honest:"],
        list: [
          "\"The tiers make sense, but I still don't feel my progress moving.\"",
          "\"Why is it vertical? I can't tell what's happening at a glance.\"",
          "\"It looks like a status poster, not a progress tracker.\"",
        ],
      },
      {
        body: [
          "So I combined coins and progress into **one horizontal bar**, kept only the meaningful milestones (100, 500, 1000), added smooth progress motion, and replaced the random info card with a clear **Rewards** button and a next-milestone indicator.",
        ],
        image: decathlon.interface,
      },
      {
        heading: "Intended outcome",
        body: [
          "This is a self-initiated concept, so there are no live numbers. The system is designed to bring people back every quarter, keep them in the app between store visits, and turn rewards into reasons to shop.",
        ],
      },
      {
        heading: "What I learned",
        list: [
          "**It's not just about features, it's about fit.** The same feature means different things to a casual shopper and a serious runner.",
          "**Gamification works best when it actually means something.** Points matter only when people feel they're working toward something.",
          "**User feedback can totally flip ideas.** Testing turned my favourite card into the one I changed most.",
        ],
      },
    ],
    short: [
      { image: decathlon.cover },
      {
        heading: "The spark",
        body: [
          "Scrolling Instagram, I saw people tagging #DecathlonPlay from a 10K run. Decathlon clearly builds community offline. Its app didn't: it felt like a checkout, with none of that energy.",
        ],
      },
      {
        heading: "The idea",
        body: [
          "Centre the app around **running challenges**. Users earn DecaCoins by finishing challenges and by shopping (₹500 = 10 coins), and climb three tiers: **Beginner Boosters** (10% off), **Active Achievers** (15%) and **Peak Performers** (20%). Everything resets every quarter, so there's always a reason to return.",
        ],
        image: decathlon.screens,
      },
      {
        heading: "Key decisions",
        list: [
          "**Kept it focused.** Only the homepage changed, plus one new DecaHub tab.",
          "**Borrowed the right things.** Milestones and visible progress from Nike Run Club, Adidas Running and Strava, without the social pressure.",
          "**Made progress readable.** Testing showed my first progress card was confusing, so coins and tier became one horizontal bar with a clear next reward.",
        ],
        image: decathlon.interface,
      },
      {
        heading: "Intended outcome",
        body: ["More repeat visits and more time in the app, with rewards that pull people back into stores."],
      },
    ],
  },
  {
    slug: "block",
    readMinutes: { full: 4, short: 2 },
    full: [
      { image: block.cover },
      {
        heading: "The spark",
        body: [
          "People want to stay fit, but rigid monthly subscriptions don't fit unpredictable schedules. Travellers and people who move often lose access to their gym the moment they change city. And most people are tired of walking into a gym with no idea about timings or crowds.",
        ],
        list: [
          "\"I'm wasting money every month because I don't go regularly.\"",
          "\"I don't want a subscription. I just want to work out when I'm free.\"",
          "\"Gyms don't tell you the real price upfront. It feels sketchy.\"",
          "\"When I travel, I have no idea where to work out.\"",
        ],
      },
      {
        heading: "What I asked users",
        list: [
          "How often do you go to the gym, and why do you skip days?",
          "What frustrates you about monthly subscriptions?",
          "What happens when you travel?",
          "Do you trust unknown gyms in new places?",
          "How would you feel about pay-per-session?",
        ],
      },
      {
        heading: "Key insights",
        list: [
          "Subscription waste is the biggest pain point.",
          "Travellers and people who relocate need location flexibility.",
          "Per-visit pricing is extremely attractive.",
          "Transparency matters more than discounts.",
        ],
      },
      {
        heading: "The problem",
        body: [
          "People with **irregular schedules** or who **frequently travel** struggle with **traditional gym memberships**, which are rigid, location-bound and give no clarity on real-time availability. The result is wasted money, missed workouts and no reliable, flexible access to fitness when people actually need it.",
        ],
        image: block.problem,
      },
      {
        heading: "The question",
        quote: "How might we allow users to access gyms without long-term commitment?",
        body: [
          "Every other user problem depends on the booking event itself. If the flow is slow, confusing or trust-breaking, people drop off. So the answer had to be **speed, convenience and actual usage**.",
        ],
      },
      {
        heading: "Information architecture",
        body: ["Everything starts at Home and leads, in as few steps as possible, to a slot, a booking and a confirmation."],
        image: block.architecture,
      },
      {
        heading: "The design",
        body: [
          "Block is a **session-based booking platform**. You discover, compare and book gym sessions on demand, with no subscription or long-term commitment. Real-time availability, transparent pricing and a frictionless booking flow give people the freedom to train wherever their day takes them.",
        ],
        image: block.home,
      },
      {
        heading: "Key decisions on the home screen",
        list: [
          "**Search bar and location selector**: set where you'll be working out, whether that's home, office or a new city.",
          "**Day selector and time-slot chips**: most workouts are last-minute decisions, so the screen answers \"when can I go?\" instantly.",
          "**Gym photo card**: real equipment and real photos build trust at first glance.",
          "**Distance indicator and favourites**: how close your next workout is, and your go-to spots saved for days you don't want to think.",
        ],
        image: block.screens,
      },
      {
        heading: "Intended outcome",
        body: [
          "This is a self-initiated concept, so there are no live numbers. Block is designed to make booking a session effortless, help people stop paying for gyms they don't use, and give partner gyms a steady flow of new walk-in customers.",
        ],
      },
      {
        heading: "What I learned",
        list: [
          "**Real life rarely fits into fixed systems.** The more flexible the product, the more naturally it fits into people's lives.",
          "**Transparency builds trust faster than features.** Showing real photos, prices and availability mattered more than adding options.",
          "**Speed is not just a UX goal, it's a motivator.** A quick path from search to booking supports the spontaneous decisions most people make.",
        ],
      },
    ],
    short: [
      { image: block.cover },
      {
        heading: "The problem",
        body: [
          "Interviews kept saying the same thing: \"I'm wasting money every month because I don't go regularly.\" Travellers and people who move often can't commit to one gym, and most gyms hide prices and timings until you walk in.",
        ],
      },
      {
        heading: "What I learned from users",
        body: [
          "Subscription waste was the biggest pain. People wanted location flexibility and a fair per-visit price, and they valued **transparency more than discounts**.",
        ],
        quote: "How might we let people access gyms without a long-term commitment?",
      },
      {
        heading: "The design",
        body: [
          "Block is a session-based booking app. You search or browse a map, filter by time slot, see real photos, distance and price up front, and book in a few taps. Upcoming and past sessions sit in one place.",
        ],
        image: block.home,
      },
      {
        heading: "Key decisions",
        list: [
          "**Booking first.** Every screen leads to a booking quickly, because friction is where people drop off.",
          "**Show the real thing.** Real gym photos, live availability and the full price, so nothing feels sketchy.",
          "**Built for movers.** Location can be set to home, office or a new city.",
        ],
      },
      {
        heading: "Intended outcome",
        body: ["Effortless sessions for flexible schedules, less money wasted on unused memberships, and new walk-in customers for gyms."],
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
