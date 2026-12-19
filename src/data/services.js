import { serviceContent } from "@/data/service-content";
// All service content. Add a service here and its page, menu entry, sitemap and SEO tags appear automatically.
const baseServices = [
  {
    slug: "web-development",
    cardText: "Business sites, landing pages and online stores built for speed, search and conversions.",
    name: "Web Development",
    icon: "web",
    short: "Fast, custom websites and web stores",
    tags: [
      "Next.js",
      "WordPress",
      "Shopify"
    ],
    lead: "Fast, search-ready websites and online stores that look sharp on every device and turn visitors into enquiries.",
    timeline: "2 to 6 weeks",
    steps: [
      {
        label: "Brief",
        title: "Sitemap and goals",
        text: "We map your pages, audience and what each page must achieve."
      },
      {
        label: "Design",
        title: "See it before we build",
        text: "Wireframes and a full visual design in your brand colours."
      },
      {
        label: "Build",
        title: "Clean code, regular demos",
        text: "Development in short cycles, with a staging link you can test."
      },
      {
        label: "Launch",
        title: "Tested and live",
        text: "Speed, mobile and SEO checks, then a smooth go-live."
      }
    ],
    tools: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "WordPress",
      "Shopify",
      "Vercel",
      "Figma",
      "Google Analytics 4"
    ],
    faqs: [
      {
        q: "How long does a website take?",
        a: "Most business websites take two to six weeks, depending on the number of pages and how quickly feedback arrives."
      },
      {
        q: "Can I update the site myself?",
        a: "Yes. We set up a simple way to edit text, images, blogs and products, and we show you how it works."
      },
      {
        q: "Will the website rank on Google?",
        a: "We build every page to be search-friendly. Rankings also depend on content and competition, which is where our SEO service helps."
      },
      {
        q: "Do you provide hosting?",
        a: "We can set up and manage hosting for you, or deploy to your own account. You always own your domain and files."
      }
    ],
    features: [
      {
        title: "Custom design",
        text: "Every site is designed from scratch around your brand. No recycled templates."
      },
      {
        title: "Mobile-first build",
        text: "Most visitors arrive on a phone, so we design and test there first."
      },
      {
        title: "SEO-ready structure",
        text: "Clean URLs, headings, schema and sitemaps are set up while we build."
      },
      {
        title: "Speed optimised",
        text: "Compressed images, lean code and fast hosting keep pages loading quickly."
      },
      {
        title: "Editable by you",
        text: "Add pages, blogs and products yourself, without calling a developer."
      },
      {
        title: "Secure and tracked",
        text: "SSL, backups and analytics are included from the first day."
      }
    ],
    startingPrice: "₹4,999",
    bestFor: "Businesses, clinics, schools, shops",
    priceFactors: ["Number of pages and sections","Custom design versus a ready layout","Online store, booking or payment features","Content writing, photos and translations","Hosting, domain and yearly maintenance"],
    related: [
      "seo",
      "digital-marketing",
      "software-development"
    ],
    visual: "web"
  },
  {
    slug: "software-development",
    cardText: "Custom CRMs, admin panels, booking systems and internal tools that fit how you really work.",
    name: "Software Development",
    icon: "software",
    short: "Dashboards, CRMs and business tools",
    tags: [
      "Dashboards",
      "APIs",
      "Automation"
    ],
    lead: "Custom business software: CRMs, admin panels, booking and billing systems, built around the way your team actually works.",
    timeline: "6 to 16 weeks",
    steps: [
      {
        label: "Discover",
        title: "Understand the workflow",
        text: "We sit with your team, map the process and list what must change."
      },
      {
        label: "Design",
        title: "Screens and data",
        text: "Clickable prototypes and a clear data plan before development starts."
      },
      {
        label: "Build",
        title: "Weekly releases",
        text: "Working software every week, so you can test and steer."
      },
      {
        label: "Launch",
        title: "Train and support",
        text: "Data migration, team training and support after go-live."
      }
    ],
    tools: [
      "Node.js",
      "Python",
      "React",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Docker",
      "AWS"
    ],
    faqs: [
      {
        q: "Do I own the source code?",
        a: "Yes. You receive the code, the accounts and the documentation once the project is paid for."
      },
      {
        q: "Can you connect with our existing tools?",
        a: "In most cases, yes. We check the tool’s API during discovery and tell you what is possible."
      },
      {
        q: "How do you price software?",
        a: "We scope the work in phases and give a fixed quote for each phase, so you can start small and expand."
      },
      {
        q: "Is maintenance available?",
        a: "Yes. Monthly plans cover fixes, updates, backups and small improvements."
      }
    ],
    features: [
      {
        title: "Custom CRMs and dashboards",
        text: "See leads, orders and team activity in one clear place."
      },
      {
        title: "Workflow automation",
        text: "Remove repeat data entry, reminders and manual follow-ups."
      },
      {
        title: "Integrations",
        text: "Connect payments, SMS, email and the tools you already use."
      },
      {
        title: "Roles and permissions",
        text: "Give each person the access they need and nothing more."
      },
      {
        title: "Reports and exports",
        text: "Download clean reports for accounts, sales and operations."
      },
      {
        title: "Built to scale",
        text: "A solid setup that grows as your team and data grow."
      }
    ],
    startingPrice: "₹49,999",
    bestFor: "Teams outgrowing spreadsheets",
    priceFactors: ["Number of user roles and screens","Integrations such as payments, SMS and email","Data migration from spreadsheets or old tools","Reports, exports and automation rules","Hosting size and ongoing maintenance"],
    related: [
      "app-development",
      "web-development",
      "digital-marketing"
    ],
    visual: "software"
  },
  {
    slug: "app-development",
    cardText: "Smooth Android and iOS apps, from MVP to store launch and long-term updates.",
    name: "App Development",
    icon: "app",
    short: "Android and iOS apps people keep",
    tags: [
      "Flutter",
      "React Native",
      "Play Store"
    ],
    lead: "Android and iOS apps that feel native, load fast and keep users coming back, from first prototype to store launch.",
    timeline: "8 to 20 weeks",
    steps: [
      {
        label: "Plan",
        title: "Features and flow",
        text: "We define the first version and what can wait for later."
      },
      {
        label: "Design",
        title: "Prototype on a phone",
        text: "Tap through the real flow on your own device before coding."
      },
      {
        label: "Build",
        title: "Test builds every sprint",
        text: "You get installable builds regularly, not a surprise at the end."
      },
      {
        label: "Launch",
        title: "Stores and beyond",
        text: "Store approval, analytics and a plan for the first updates."
      }
    ],
    tools: [
      "Flutter",
      "React Native",
      "Firebase",
      "Node.js",
      "Play Console",
      "App Store Connect",
      "Figma",
      "Sentry"
    ],
    faqs: [
      {
        q: "Android, iOS or both?",
        a: "Most projects launch on both using one codebase. If budget is tight we can start with the platform your customers use most."
      },
      {
        q: "How much does an app cost?",
        a: "It depends on features. An MVP starts from ₹1,49,000, and we give a fixed quote after a short discovery call."
      },
      {
        q: "Who publishes the app?",
        a: "We guide you through creating your developer accounts, then submit and manage the release for you."
      },
      {
        q: "Can you update my existing app?",
        a: "Yes. We review the code first and tell you honestly whether to improve it or rebuild."
      }
    ],
    features: [
      {
        title: "One codebase, two platforms",
        text: "Flutter or React Native lets you launch on Android and iOS together."
      },
      {
        title: "Thoughtful UI and UX",
        text: "Simple flows, clear screens and smooth motion that people enjoy using."
      },
      {
        title: "Push notifications",
        text: "Bring users back with timely, relevant messages."
      },
      {
        title: "Works on weak networks",
        text: "Smart caching so the app stays useful when the signal drops."
      },
      {
        title: "Backend and admin panel",
        text: "Manage users, content and orders from a clean web dashboard."
      },
      {
        title: "Store publishing",
        text: "We prepare listings and handle Play Store and App Store submission."
      }
    ],
    startingPrice: "₹59,999",
    bestFor: "Startups, service brands, retail",
    priceFactors: ["Android only, iOS only or both","Number of screens and features","Payments, maps, chat and push notifications","Admin panel and backend work","Store listing, publishing and updates"],
    related: [
      "software-development",
      "web-development",
      "digital-marketing"
    ],
    visual: "app"
  },
  {
    slug: "seo",
    cardText: "Technical fixes, content and local SEO that move you up the results page and keep you there.",
    name: "SEO",
    icon: "seo",
    short: "Rank higher and get found on Google",
    tags: [
      "Local SEO",
      "Technical",
      "Content"
    ],
    lead: "Technical fixes, content and local SEO that move you up Google and bring in customers who are already searching for you.",
    timeline: "First movement in 2 to 3 months",
    steps: [
      {
        label: "Audit",
        title: "Where you stand today",
        text: "A full review of your site, competitors and keyword gaps."
      },
      {
        label: "Fix",
        title: "Foundations first",
        text: "We repair technical issues and optimise your core pages."
      },
      {
        label: "Create",
        title: "Content that ranks",
        text: "New pages and articles planned around real search demand."
      },
      {
        label: "Grow",
        title: "Measure and improve",
        text: "Monthly reports and steady improvements to what is working."
      }
    ],
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "Looker Studio",
      "Ahrefs",
      "Semrush",
      "Screaming Frog"
    ],
    faqs: [
      {
        q: "How long does SEO take?",
        a: "Early movement usually shows in two to three months. Competitive keywords can take longer. We share progress every month so you can judge it."
      },
      {
        q: "Can you guarantee first place?",
        a: "No honest agency can. Google decides rankings. We guarantee the work, the transparency and a clear plan."
      },
      {
        q: "Do I need a new website for SEO?",
        a: "Not always. We audit the current site first, and only recommend a rebuild when it is truly holding you back."
      },
      {
        q: "Do you do local SEO?",
        a: "Yes. We optimise your Google Business Profile, local pages and reviews so nearby customers find you."
      }
    ],
    features: [
      {
        title: "Technical audit",
        text: "We find and fix speed, crawling and indexing problems first."
      },
      {
        title: "Keyword research",
        text: "Target the phrases your customers really type, not vanity terms."
      },
      {
        title: "On-page optimisation",
        text: "Titles, headings, content and links tuned for every key page."
      },
      {
        title: "Content and blogs",
        text: "Useful articles and pages that earn traffic month after month."
      },
      {
        title: "Local SEO",
        text: "Google Business Profile, citations and reviews for nearby customers."
      },
      {
        title: "Monthly reporting",
        text: "Rankings, traffic and leads explained in plain language."
      }
    ],
    startingPrice: "₹7,999/mo",
    bestFor: "Local businesses, B2B, e-commerce",
    priceFactors: ["Size of the website and number of pages","How competitive your keywords are","Local SEO versus national or global SEO","Content volume: blogs, service and location pages","Current technical health of the site"],
    related: [
      "web-development",
      "social-media-marketing",
      "digital-marketing"
    ],
    visual: "seo"
  },
  {
    slug: "social-media-marketing",
    cardText: "Posts, reels and community management that build an audience and turn followers into customers.",
    name: "Social Media Marketing",
    icon: "social",
    short: "Content, reels and community growth",
    tags: [
      "Instagram",
      "Facebook",
      "LinkedIn"
    ],
    lead: "Posts, reels and community management that build an audience and turn followers into customers.",
    timeline: "Steady growth from month 2",
    steps: [
      {
        label: "Listen",
        title: "Brand and audience",
        text: "We study your brand, competitors and what your audience responds to."
      },
      {
        label: "Plan",
        title: "Calendar and themes",
        text: "A monthly plan of formats, topics and posting days."
      },
      {
        label: "Create",
        title: "Design, shoot, write",
        text: "Posts, carousels and reels produced and sent for approval."
      },
      {
        label: "Grow",
        title: "Publish and learn",
        text: "We post, engage and refine the plan using real results."
      }
    ],
    tools: [
      "Instagram",
      "Facebook",
      "LinkedIn",
      "YouTube",
      "Meta Business Suite",
      "Canva",
      "CapCut",
      "Buffer"
    ],
    faqs: [
      {
        q: "Which platforms do you manage?",
        a: "Instagram, Facebook, LinkedIn and YouTube. We recommend the ones where your customers actually spend time."
      },
      {
        q: "Do you create the content too?",
        a: "Yes. Designs, copy and short videos are part of the plan, and every post is approved by you before it goes live."
      },
      {
        q: "How many posts are included?",
        a: "Plans start with a set number of posts and reels per month. The exact mix depends on your goals and platform."
      },
      {
        q: "Will you handle ads on social?",
        a: "Yes. Boosted posts are part of social plans, and full campaign management is available under Digital Marketing."
      }
    ],
    features: [
      {
        title: "Content calendar",
        text: "A planned month of posts, so you never scramble for ideas."
      },
      {
        title: "Designs and reels",
        text: "Scroll-stopping creatives made in your brand style."
      },
      {
        title: "Community management",
        text: "We reply to comments and messages so people feel heard."
      },
      {
        title: "Paid boosts",
        text: "Small, targeted ad budgets that extend your best posts."
      },
      {
        title: "Collaborations",
        text: "Outreach to creators and partners who fit your audience."
      },
      {
        title: "Monthly insights",
        text: "Clear numbers on reach, engagement and enquiries."
      }
    ],
    startingPrice: "₹7,999/mo",
    bestFor: "Retail, food, education, services",
    priceFactors: ["Number of platforms managed","Posts, reels and stories per month","Shoots, video editing and design effort","Community replies and engagement work","Paid promotion budget (paid separately)"],
    related: [
      "digital-marketing",
      "seo",
      "web-development"
    ],
    visual: "social"
  },
  {
    slug: "digital-marketing",
    cardText: "Google Ads, Meta Ads and email campaigns planned around one goal: more qualified enquiries.",
    name: "Digital Marketing",
    icon: "digital",
    short: "Google and Meta ads that bring leads",
    tags: [
      "Google Ads",
      "Meta Ads",
      "Email"
    ],
    lead: "Google Ads, Meta Ads and email campaigns planned around one goal: more qualified enquiries at a cost that makes sense.",
    timeline: "First leads within weeks",
    steps: [
      {
        label: "Goal",
        title: "Define success",
        text: "We agree the target: leads, calls or sales, and the cost you can accept."
      },
      {
        label: "Build",
        title: "Campaigns and pages",
        text: "Ads, audiences, tracking and landing pages set up properly."
      },
      {
        label: "Launch",
        title: "Controlled start",
        text: "We start with a test budget and watch the first results closely."
      },
      {
        label: "Scale",
        title: "Double down",
        text: "Winning campaigns get more budget, weak ones are fixed or paused."
      }
    ],
    tools: [
      "Google Ads",
      "Meta Ads Manager",
      "Google Tag Manager",
      "GA4",
      "Mailchimp",
      "Looker Studio"
    ],
    faqs: [
      {
        q: "Is ad spend included in the fee?",
        a: "No. Our fee covers strategy, setup and management. Ad spend is paid directly to Google or Meta from your own account."
      },
      {
        q: "How soon will I see leads?",
        a: "Paid campaigns can bring first enquiries within days or weeks. The first month is used to learn and tune."
      },
      {
        q: "What budget should I start with?",
        a: "We suggest a budget after learning your market, and start with a small test before scaling."
      },
      {
        q: "Will I see the results?",
        a: "Yes. You get access to your ad accounts and a plain monthly report covering spend, leads and cost per lead."
      }
    ],
    features: [
      {
        title: "Campaign strategy",
        text: "One clear goal, budget and audience before a rupee is spent."
      },
      {
        title: "Landing pages",
        text: "Focused pages built to convert ad clicks into enquiries."
      },
      {
        title: "Ad creative",
        text: "Images, videos and copy tested against each other."
      },
      {
        title: "Conversion tracking",
        text: "Calls, forms and sales tracked so you see what ads really deliver."
      },
      {
        title: "A/B testing",
        text: "We keep what works and drop what does not."
      },
      {
        title: "Budget optimisation",
        text: "Spend moves to the campaigns that bring the best leads."
      }
    ],
    startingPrice: "₹14,999/mo",
    bestFor: "Lead generation and sales growth",
    priceFactors: ["Channels used: Google Ads, Meta Ads, email","Landing pages needed for the campaign","Creative volume: images, videos and copy","Tracking and reporting depth","Ad spend (paid directly to Google or Meta)"],
    related: [
      "seo",
      "social-media-marketing",
      "web-development"
    ],
    visual: "digital"
  },
  {
    slug: "ai-chatbot",
    cardText: "AI chatbots for your website and WhatsApp that answer customers, capture leads and book calls around the clock.",
    name: "AI Chatbot",
    icon: "bot",
    short: "Chatbots that answer and capture leads 24/7",
    tags: ["Website chat", "WhatsApp", "Lead capture"],
    lead: "AI chatbots for your website and WhatsApp that answer customer questions, capture leads and book calls, even when your team is offline.",
    timeline: "1 to 3 weeks",
    steps: [
      { label: "Discover", title: "Questions and goals", text: "We list what customers ask most and what the bot must achieve: answers, leads or bookings." },
      { label: "Train", title: "Your business knowledge", text: "The bot learns from your website, price lists, FAQs and documents, so it answers in your words." },
      { label: "Connect", title: "Chat, forms and CRM", text: "We place it on your website or WhatsApp and send every lead to your email, sheet or CRM." },
      { label: "Improve", title: "Review real chats", text: "We read the conversations, fix wrong answers and teach it what it missed." }
    ],
    tools: ["OpenAI", "Claude API", "WhatsApp Business API", "Next.js", "Node.js", "Google Sheets", "Zapier", "HubSpot"],
    faqs: [
      { q: "What can the chatbot do?", a: "It answers common questions, shares prices and details, collects name and phone number, books calls and hands tricky chats to your team." },
      { q: "Will it give wrong answers?", a: "We limit it to your approved information and test it before launch. If it does not know, it says so and passes the chat to a person." },
      { q: "Can it work on WhatsApp?", a: "Yes. We connect it to the WhatsApp Business API. Meta charges a small per-conversation fee, which is paid directly to Meta." },
      { q: "Does it support Hindi and other languages?", a: "Yes. It can reply in Hindi, English and Hinglish, and in many other languages if your customers need them." },
      { q: "Do I need a website first?", a: "No. A WhatsApp or Instagram chatbot works without one, though a website lets the bot answer from your pages." }
    ],
    features: [
      { title: "24/7 instant replies", text: "Customers get an answer in seconds, day or night, instead of waiting for your team." },
      { title: "Lead capture", text: "Names, phone numbers and requirements arrive in your inbox or sheet automatically." },
      { title: "Trained on your business", text: "It answers from your services, prices, policies and FAQs, not from guesswork." },
      { title: "Website and WhatsApp", text: "One bot can serve your site chat and your WhatsApp number." },
      { title: "Human handover", text: "When a customer wants a person, the chat moves to your team with the full history." },
      { title: "Chat reports", text: "See common questions, leads gained and where the bot needs improvement." }
    ],
    startingPrice: "₹9,999",
    bestFor: "Service businesses, clinics, schools, shops",
    priceFactors: ["Website chat only or WhatsApp too", "Amount of business content to train on", "Number of languages", "CRM, sheet or booking integrations", "Monthly chat volume and AI usage cost"],
    related: ["web-development", "software-development", "digital-marketing"],
    visual: "ai"
  }
];

// Detail-page content (hero, features, benefits, steps, tools, FAQs, CTA) lives in data/service-content.js
export const services = baseServices.map((s) => ({ ...s, ...(serviceContent[s.slug] || {}) }));

export const getService = (slug) => services.find((s) => s.slug === slug);
export const serviceSlugs = services.map((s) => s.slug);
