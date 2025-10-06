/* Truth or FUD — Rialo Edition
   - 100 Rialo-focused questions included
   - At runtime:
     * questions are shuffled
     * choices for each question are shuffled
     * game picks 10 random questions per play
   - Score: +10 correct, -5 wrong (min 0)
   - Place your logo at assets/rialo-logo.png
*/

const TOTAL_PER_GAME = 10;
const CORRECT_SCORE = 10;
const WRONG_PENALTY = 5;

/* ---------- RAW QUESTIONS ----------
   Each object contains:
   - q: question string
   - choices: array of 4 strings (one is correct)
   - answer: exact string matching the correct choice
*/
const RAW_QUESTIONS = [
  { q: "Rialo describes itself as which of the following?",
    choices: [
      "Not a Layer 1/2/3 — a real-world blockchain",
      "A traditional Layer 1 chain",
      "A payments-only network",
      "An NFT marketplace"
    ],
    answer: "Not a Layer 1/2/3 — a real-world blockchain"
  },
  { q: "A key feature of Rialo is that smart contracts can:",
    choices: [
      "Call the internet natively",
      "Only run on-chain without external data",
      "Require manual oracle setups for every call",
      "Never access off-chain data"
    ],
    answer: "Call the internet natively"
  },
  { q: "Rialo is built to remove the need for which middleware?",
    choices: [
      "Oracles, bridges and glue middleware",
      "CSS frameworks",
      "Email providers",
      "Operating systems"
    ],
    answer: "Oracles, bridges and glue middleware"
  },
  { q: "Rialo’s smart contracts are primarily described as:",
    choices: [
      "Event-driven and reactive",
      "Batch-only and delayed",
      "Manual-pull only",
      "Stateless and non-reactive"
    ],
    answer: "Event-driven and reactive"
  },
  { q: "Which VM or instruction set compatibility is Rialo reported to support?",
    choices: [
      "Solana VM and RISC-V",
      "EVM only",
      "Bitcoin Script only",
      "WASM only"
    ],
    answer: "Solana VM and RISC-V"
  },
  { q: "What latency target does Rialo aim for in user-facing actions?",
    choices: [
      "Sub-second, near-instant",
      "Minutes-long confirmations",
      "Hours",
      "Days"
    ],
    answer: "Sub-second, near-instant"
  },
  { q: "Rialo’s UX improvements reduce reliance on:",
    choices: [
      "External oracle fleets and polling bots",
      "Front-end teams",
      "Graphic designers",
      "Database admins"
    ],
    answer: "External oracle fleets and polling bots"
  },
  { q: "Which login method is part of Rialo’s user experience vision?",
    choices: [
      "Email / social login and social recovery",
      "Seed phrases only",
      "Hardware wallets only",
      "Paper backups only"
    ],
    answer: "Email / social login and social recovery"
  },
  { q: "Rialo’s native web calls enable contracts to:",
    choices: [
      "React to webhooks and call APIs directly",
      "Only read internal storage",
      "Only read on-chain logs",
      "Only mine blocks"
    ],
    answer: "React to webhooks and call APIs directly"
  },
  { q: "Which company is reported to be building Rialo?",
    choices: [
      "Subzero Labs",
      "A random hobby project",
      "A university club",
      "A payments company"
    ],
    answer: "Subzero Labs"
  },

  { q: "Rialo emphasizes which developer ergonomics?",
    choices: [
      "Web2-like event-driven programming",
      "Only low-level assembly",
      "Forced CLI-only tooling",
      "No tooling at all"
    ],
    answer: "Web2-like event-driven programming"
  },
  { q: "Rialo aims to provide predictable which of the following?",
    choices: [
      "Fees and performance",
      "Random spikes",
      "No fee model",
      "Only zero fees"
    ],
    answer: "Fees and performance"
  },
  { q: "Which UX problem does Rialo specifically target?",
    choices: [
      "'Pending' / long wait screens in dApps",
      "Choosing color themes",
      "File storage size",
      "Desktop compatibility"
    ],
    answer: "'Pending' / long wait screens in dApps"
  },
  { q: "Rialo reduces the need for which common Web3 pattern?",
    choices: [
      "Polling external data sources",
      "Drawing UIs",
      "Writing unit tests",
      "Choosing fonts"
    ],
    answer: "Polling external data sources"
  },
  { q: "RISC-V compatibility for Rialo provides:",
    choices: [
      "Broader toolchain reuse",
      "Better CSS",
      "Smaller logos",
      "Faster fonts"
    ],
    answer: "Broader toolchain reuse"
  },
  { q: "Rialo’s devnet is primarily for:",
    choices: [
      "Onboarding builders and testing features",
      "Final production traffic",
      "Selling tokens",
      "Hosting podcasts"
    ],
    answer: "Onboarding builders and testing features"
  },
  { q: "A typical Rialo use-case is:",
    choices: [
      "Automated refunds when payment gateway confirms",
      "Only minting images",
      "Hosting PDFs",
      "FTP mirroring"
    ],
    answer: "Automated refunds when payment gateway confirms"
  },
  { q: "Rialo’s native web calls are conceptually similar to:",
    choices: [
      "Webhooks / serverless events",
      "Desktop widgets",
      "Screen savers",
      "File explorers"
    ],
    answer: "Webhooks / serverless events"
  },
  { q: "Which stack components are part of Rialo’s vision?",
    choices: [
      "Identity, privacy, triggers, cross-chain flows",
      "Only mining pools",
      "Only NFT galleries",
      "Only wallets"
    ],
    answer: "Identity, privacy, triggers, cross-chain flows"
  },
  { q: "Why reduce external oracles according to Rialo messaging?",
    choices: [
      "They increase complexity and trust surface",
      "They always reduce costs",
      "They are always secure",
      "They never fail"
    ],
    answer: "They increase complexity and trust surface"
  },

  { q: "Rialo’s contracts can trigger which off-chain actions directly?",
    choices: [
      "Send emails, call APIs, interact with payment processors",
      "Only mint tokens",
      "Only change on-chain state",
      "Only log events"
    ],
    answer: "Send emails, call APIs, interact with payment processors"
  },
  { q: "Which investor group reportedly backed Rialo early on?",
    choices: [
      "Crypto VCs and ecosystem investors",
      "Local mom-and-pop shops",
      "Only universities",
      "No investors"
    ],
    answer: "Crypto VCs and ecosystem investors"
  },
  { q: "A key developer benefit from Rialo is:",
    choices: [
      "Fewer moving parts and faster iteration",
      "Longer development cycles",
      "More manual integration",
      "More oracle vendors"
    ],
    answer: "Fewer moving parts and faster iteration"
  },
  { q: "Rialo's fee design aims to avoid:",
    choices: [
      "Gas spikes and sandwich attack-style UX issues",
      "Predictable costing",
      "Free operations",
      "No fees"
    ],
    answer: "Gas spikes and sandwich attack-style UX issues"
  },
  { q: "Rialo’s identity features include:",
    choices: [
      "Social login, 2FA, and social recovery",
      "Only seed phrases",
      "Only hardware wallets",
      "No identity"
    ],
    answer: "Social login, 2FA, and social recovery"
  },
  { q: "What does 'full-stack' mean for Rialo?",
    choices: [
      "Identity, triggers, execution and cross-chain flows integrated",
      "Only front-end UI",
      "Only database layer",
      "Only wallets"
    ],
    answer: "Identity, triggers, execution and cross-chain flows integrated"
  },
  { q: "Which app type benefits most from Rialo’s model?",
    choices: [
      "Consumer apps that need real-world integrations",
      "Only research simulations",
      "Only local apps",
      "Only CLI tools"
    ],
    answer: "Consumer apps that need real-world integrations"
  },
  { q: "Rialo avoids strict use of which labels?",
    choices: [
      "Layer 1/2/3 layer labels",
      "HTTP status codes",
      "CSS frameworks",
      "Fonts"
    ],
    answer: "Layer 1/2/3 layer labels"
  },
  { q: "Rialo's native web calls simplify handling of:",
    choices: [
      "Payments, shipping updates, messaging and marketplaces",
      "Only image galleries",
      "Only file backups",
      "Only research papers"
    ],
    answer: "Payments, shipping updates, messaging and marketplaces"
  },

  { q: "Stable predictable fees provide what for apps?",
    choices: [
      "Predictability for users and developers",
      "Random surprises",
      "Higher complexity",
      "Worse UX"
    ],
    answer: "Predictability for users and developers"
  },
  { q: "Rialo reduces reliance on which patterns?",
    choices: [
      "Polling jobs, cron scripts and custom oracle fleets",
      "Front-end engineers",
      "CSS frameworks",
      "Design systems"
    ],
    answer: "Polling jobs, cron scripts and custom oracle fleets"
  },
  { q: "Rialo’s native web-connectivity intends to:",
    choices: [
      "Make on-chain contracts useful for real-world apps",
      "Make contracts offline-only",
      "Make contracts UI-free",
      "Make contracts ephemeral"
    ],
    answer: "Make on-chain contracts useful for real-world apps"
  },
  { q: "An example Rialo improvement is a contract issuing a refund when:",
    choices: [
      "An external return is confirmed by a merchant API",
      "A user clicks a link manually",
      "A developer runs a script once",
      "An admin emails support"
    ],
    answer: "An external return is confirmed by a merchant API"
  },
  { q: "Rialo’s architecture is pitched to improve:",
    choices: [
      "Developer velocity and UX parity with Web2 apps",
      "Only token prices",
      "Only mining operations",
      "Only desktop compatibility"
    ],
    answer: "Developer velocity and UX parity with Web2 apps"
  },
  { q: "Eliminating unnecessary middleware reduces:",
    choices: [
      "Attack surface and operational complexity",
      "User growth",
      "Font choices",
      "Screen sizes"
    ],
    answer: "Attack surface and operational complexity"
  },
  { q: "Rialo’s messaging stack includes:",
    choices: [
      "Encrypted messaging to real users via email/phone",
      "Public broadcasts only",
      "No messaging features",
      "Always public chat logs"
    ],
    answer: "Encrypted messaging to real users via email/phone"
  },
  { q: "Solana VM compatibility suggests Rialo aims for:",
    choices: [
      "Easier reuse of existing tooling and programs",
      "No developer tools",
      "Platform locks",
      "No VM support"
    ],
    answer: "Easier reuse of existing tooling and programs"
  },

  { q: "Which of the following is NOT part of Rialo’s value proposition?",
    choices: [
      "Forcing more third-party oracles for simple web calls",
      "Real-world integrations",
      "Better developer ergonomics",
      "Improved UX"
    ],
    answer: "Forcing more third-party oracles for simple web calls"
  },
  { q: "How would you explain Rialo to non-technical people?",
    choices: [
      "A blockchain that lets contracts talk to the web so apps behave like the ones you already use",
      "A new font",
      "A file server",
      "A chatroom"
    ],
    answer: "A blockchain that lets contracts talk to the web so apps behave like the ones you already use"
  },
  { q: "Which practical flow becomes easier on Rialo?",
    choices: [
      "Triggering on-chain actions when shipping status updates occur",
      "Adding more middlemen",
      "Manual reconciliation only",
      "Only on-chain timers"
    ],
    answer: "Triggering on-chain actions when shipping status updates occur"
  },
  { q: "Rialo’s 'real-world blockchain' label emphasizes:",
    choices: [
      "Native access to internet data from contracts",
      "No external IO",
      "Only research use",
      "Only token minting"
    ],
    answer: "Native access to internet data from contracts"
  },
  { q: "Engineering advantage of reduced middleware is:",
    choices: [
      "Less deployment surface and simpler debugging",
      "More services to manage",
      "More latency",
      "More complexity"
    ],
    answer: "Less deployment surface and simpler debugging"
  },
  { q: "When would a team choose Rialo over many-piece stacks?",
    choices: [
      "When they want low-latency, simpler integration with existing web services",
      "When they want to add more glue components",
      "When they want to increase ops",
      "When they want more vendors"
    ],
    answer: "When they want low-latency, simpler integration with existing web services"
  },
  { q: "A plausible Rialo-enabled product example is:",
    choices: [
      "An on-chain marketplace that updates prices from real-time APIs",
      "Only a token faucet",
      "Only a static website",
      "Only a wallet UI"
    ],
    answer: "An on-chain marketplace that updates prices from real-time APIs"
  },

  { q: "Which problem does Rialo address for dApps?",
    choices: [
      "Complexity of stitching oracles, bridges and polling",
      "Selecting colors for UI",
      "Storing huge binaries",
      "Writing long blogs"
    ],
    answer: "Complexity of stitching oracles, bridges and polling"
  },
  { q: "Rialo is helpful for what type of interactions?",
    choices: [
      "Real-time interactions like payments and messaging",
      "Only nightly batches",
      "Only CLI tasks",
      "Only scheduled jobs"
    ],
    answer: "Real-time interactions like payments and messaging"
  },
  { q: "Rialo’s intended fee behavior is:",
    choices: [
      "Predictable and stable cost behavior",
      "Wild gas spikes",
      "Always free",
      "Always expensive"
    ],
    answer: "Predictable and stable cost behavior"
  },
  { q: "Rialo’s UX goals include:",
    choices: [
      "Familiar login flows and social recoveries",
      "Long manual onboarding only",
      "Only wallet imports",
      "Only hardware tokens"
    ],
    answer: "Familiar login flows and social recoveries"
  },
  { q: "How does Rialo reduce trust assumptions?",
    choices: [
      "Fewer intermediaries between on-chain logic and real-world data",
      "More third parties",
      "Less cryptography",
      "More manual steps"
    ],
    answer: "Fewer intermediaries between on-chain logic and real-world data"
  },
  { q: "Which teams are likely to find Rialo attractive?",
    choices: [
      "Consumer dApp developers and product teams",
      "Only kernel developers",
      "Only SPV miners",
      "Only storage vendors"
    ],
    answer: "Consumer dApp developers and product teams"
  },

  { q: "Native web calls impact which layer most?",
    choices: [
      "Application & middleware layers (integration)",
      "Physical hardware",
      "Only the OS kernel",
      "Only the GPU"
    ],
    answer: "Application & middleware layers (integration)"
  },
  { q: "Expected developer win on Rialo is:",
    choices: [
      "Faster iteration cycles and fewer glue systems",
      "Slower deploys",
      "More manual testing",
      "More polling"
    ],
    answer: "Faster iteration cycles and fewer glue systems"
  },
  { q: "Which background is reported among Rialo's team members?",
    choices: [
      "Mysten Labs, Meta (Diem), Google, Netflix",
      "Local cafes",
      "Only universities",
      "Only games"
    ],
    answer: "Mysten Labs, Meta (Diem), Google, Netflix"
  },
  { q: "Which statement about Rialo is FALSE?",
    choices: [
      "Rialo increases dependency on extra oracles for each web call",
      "Rialo reduces middleware",
      "Rialo focuses on UX",
      "Rialo supports event-driven contracts"
    ],
    answer: "Rialo increases dependency on extra oracles for each web call"
  },
  { q: "A consequence of event-driven contracts is:",
    choices: [
      "Less polling and more reactive flows",
      "More polling",
      "No change",
      "Slower UX"
    ],
    answer: "Less polling and more reactive flows"
  },
  { q: "An example of a 'real-world trigger' Rialo could listen for:",
    choices: [
      "A shipping provider marking an item delivered via webhook",
      "A font load event",
      "A CSS change",
      "A local file rename"
    ],
    answer: "A shipping provider marking an item delivered via webhook"
  },

  { q: "How can Rialo help marketplaces?",
    choices: [
      "Update listings or settle trades when external payment or delivery systems confirm events",
      "Only allow manual updates",
      "Only use static prices",
      "Not useful for marketplaces"
    ],
    answer: "Update listings or settle trades when external payment or delivery systems confirm events"
  },
  { q: "Why might enterprises test Rialo devnet?",
    choices: [
      "To validate predictable fees and real-world integration patterns",
      "To drop all security",
      "To eliminate QA",
      "To remove networking"
    ],
    answer: "To validate predictable fees and real-world integration patterns"
  },
  { q: "Rialo compares to Web2 by promising:",
    choices: [
      "Developer-friendly APIs and instant-feel UX",
      "Only CLI tools",
      "Only offline apps",
      "Only desktop apps"
    ],
    answer: "Developer-friendly APIs and instant-feel UX"
  },
  { q: "Reducing trust surface means:",
    choices: [
      "Fewer external parties to compromise and simpler system reasoning",
      "More external parties",
      "Less security",
      "More trust assumptions"
    ],
    answer: "Fewer external parties to compromise and simpler system reasoning"
  },
  { q: "Rialo's native web calls can remove the need for:",
    choices: [
      "Custom middle-layer servers that poll and push to the chain",
      "Front-end UIs",
      "Local files",
      "Email newsletters"
    ],
    answer: "Custom middle-layer servers that poll and push to the chain"
  },
  { q: "A direct UX benefit for end users on Rialo-powered apps is:",
    choices: [
      "Fewer waiting/pending states and smoother interactions",
      "More complex flows",
      "Harder onboarding",
      "Longer confirmations"
    ],
    answer: "Fewer waiting/pending states and smoother interactions"
  },

  { q: "Rialo’s integrated privacy features enable:",
    choices: [
      "Encrypted messaging and private UX primitives",
      "Public-only feeds",
      "No messaging",
      "Only open logs"
    ],
    answer: "Encrypted messaging and private UX primitives"
  },
  { q: "Reported early traction for Rialo included:",
    choices: [
      "Raised institutional funding and running devnet",
      "No funding",
      "Only community donations",
      "Only internal tests"
    ],
    answer: "Raised institutional funding and running devnet"
  },
  { q: "Rialo's event-driven model helps fintech because it:",
    choices: [
      "Reactively settles or reconciles when a payment gateway confirms transactions",
      "Prevents payments",
      "Only mints NFTs",
      "Only for games"
    ],
    answer: "Reactively settles or reconciles when a payment gateway confirms transactions"
  },
  { q: "Which of these does Rialo simplify for builders?",
    choices: [
      "Integration with web APIs and real services",
      "Designing icons",
      "Printing posters",
      "Writing blogs"
    ],
    answer: "Integration with web APIs and real services"
  },
  { q: "Rialo’s pitch to builders can be summarized as:",
    choices: [
      "Make your dApps feel like Web2 — with secure web connectivity",
      "Only mine tokens",
      "Only create art",
      "Only build wallets"
    ],
    answer: "Make your dApps feel like Web2 — with secure web connectivity"
  },
  { q: "Rialo reduces the need for:",
    choices: [
      "Specialized oracle teams and constant polling infrastructure",
      "Frontend devs",
      "Designers",
      "Customer support"
    ],
    answer: "Specialized oracle teams and constant polling infrastructure"
  },

  { q: "A typical action a Rialo smart contract might take is:",
    choices: [
      "Trigger an off-chain notification when a condition is met",
      "Only transfer tokens internally",
      "Only write logs",
      "Only create keys"
    ],
    answer: "Trigger an off-chain notification when a condition is met"
  },
  { q: "Rialo’s 'real-world' claim addresses which mass-user friction?",
    choices: [
      "Usability and seamless integration with services people already use",
      "Color themes",
      "Only developer docs",
      "Only wallets"
    ],
    answer: "Usability and seamless integration with services people already use"
  },
  { q: "Rialo’s stance on oracles is to:",
    choices: [
      "Make reliance on separate oracles optional by providing native web connectivity",
      "Use more oracle layers",
      "Ban all data",
      "Force manual oracles"
    ],
    answer: "Make reliance on separate oracles optional by providing native web connectivity"
  },
  { q: "Which component is part of Rialo’s full-stack approach?",
    choices: [
      "Privacy & identity features",
      "Only NFT galleries",
      "Only mining pools",
      "Only wallets"
    ],
    answer: "Privacy & identity features"
  },
  { q: "Rialo can shorten time-to-market because teams don't need to:",
    choices: [
      "Build specialized oracle fleets and bridge glue",
      "Write UI",
      "Buy servers",
      "Outsource testing"
    ],
    answer: "Build specialized oracle fleets and bridge glue"
  },
  { q: "A cross-chain flow Rialo might simplify would:",
    choices: [
      "Coordinate an event from one chain to trigger actions on another via unified tooling",
      "Only single chain operations",
      "Only token transfers",
      "Only wallets"
    ],
    answer: "Coordinate an event from one chain to trigger actions on another via unified tooling"
  },

  { q: "Rialo's event-driven model is comparable to which server pattern?",
    choices: [
      "Serverless functions/webhooks",
      "Static servers",
      "FTP cron jobs",
      "Legacy batch jobs"
    ],
    answer: "Serverless functions/webhooks"
  },
  { q: "A community benefit of building on Rialo is:",
    choices: [
      "Easier onboarding and shareable UX primitives",
      "Harder login flows",
      "More manual steps",
      "More complexity"
    ],
    answer: "Easier onboarding and shareable UX primitives"
  },
  { q: "Rialo's messaging about fees emphasizes:",
    choices: [
      "Predictable fees avoid surprising user costs",
      "Unpredictable spikes are fine",
      "Fees don't matter",
      "Fees are always zero"
    ],
    answer: "Predictable fees avoid surprising user costs"
  },
  { q: "An example of Rialo helping marketplaces is:",
    choices: [
      "Auto-settle trades when an off-chain payment confirms",
      "Manual settlement only",
      "No settlement",
      "Only token swaps"
    ],
    answer: "Auto-settle trades when an off-chain payment confirms"
  },
  { q: "Rialo addresses which internal developer pain?",
    choices: [
      "Maintaining glue code between oracles, polling bots and bridges",
      "Choosing fonts",
      "Only frontend styles",
      "Only images"
    ],
    answer: "Maintaining glue code between oracles, polling bots and bridges"
  },

  { q: "Rialo's native web calls reduce which operational burden?",
    choices: [
      "Operational overhead for real-time integrations",
      "Developer velocity",
      "UX quality",
      "Security"
    ],
    answer: "Operational overhead for real-time integrations"
  },
  { q: "Rialo encourages contract designs that are:",
    choices: [
      "Reactive to real-world events instead of constant polling",
      "Static",
      "Only offline",
      "Manual"
    ],
    answer: "Reactive to real-world events instead of constant polling"
  },
  { q: "A reasonable statement about Rialo devnet is:",
    choices: [
      "It lets builders test native web calls and triggers",
      "It is the final mainnet",
      "It is only a marketing page",
      "It is closed to all devs"
    ],
    answer: "It lets builders test native web calls and triggers"
  },
  { q: "Identity and recovery features on Rialo aim to reduce:",
    choices: [
      "Lost account friction and complex onboarding",
      "Privacy",
      "Security",
      "UX"
    ],
    answer: "Lost account friction and complex onboarding"
  },
  { q: "Which verticals are likely beneficiaries of Rialo?",
    choices: [
      "Fintech, logistics, marketplaces, messaging",
      "Only mining",
      "Only storage",
      "Only databases"
    ],
    answer: "Fintech, logistics, marketplaces, messaging"
  },
  { q: "Rialo's approach is likely to produce which developer outcome?",
    choices: [
      "Faster, simpler integrations with fewer moving parts",
      "More complex ops",
      "Longer test cycles",
      "More manual checks"
    ],
    answer: "Faster, simpler integrations with fewer moving parts"
  },

  { q: "The primary technical selling point of Rialo is:",
    choices: [
      "Native contract-level web connectivity",
      "Only token issuance",
      "Only wallets",
      "Only UI kits"
    ],
    answer: "Native contract-level web connectivity"
  },
  { q: "Rialo is pitched as removing friction between:",
    choices: [
      "On-chain logic and real-world services",
      "Design and development",
      "Only testing and production",
      "Only fonts and layouts"
    ],
    answer: "On-chain logic and real-world services"
  },
  { q: "A likely near-term benefit for Rialo builders is:",
    choices: [
      "Faster prototypes and less infra to maintain",
      "Longer setups",
      "No benefit",
      "More vendors"
    ],
    answer: "Faster prototypes and less infra to maintain"
  },
  { q: "How would you summarize Rialo to a non-technical user?",
    choices: [
      "Blockchain that lets contracts talk to the internet for better apps",
      "A new font pack",
      "A chat client only",
      "A file server"
    ],
    answer: "Blockchain that lets contracts talk to the internet for better apps"
  },
  { q: "Which automated workflow can Rialo help with?",
    choices: [
      "Refunds, notifications and status-driven settlements",
      "Only static content",
      "Only images",
      "Only NFTs"
    ],
    answer: "Refunds, notifications and status-driven settlements"
  },

  { q: "Reducing middleware leads to which operational advantage?",
    choices: [
      "Fewer services to run and secure",
      "More services to run",
      "More vendors",
      "More complexity"
    ],
    answer: "Fewer services to run and secure"
  },
  { q: "Rialo's Web2-like UX goal aims for:",
    choices: [
      "Mainstream adoption via smoother user experiences",
      "Only researchers",
      "Only miners",
      "Only designers"
    ],
    answer: "Mainstream adoption via smoother user experiences"
  },
  { q: "A realistic example of reducing dev work with Rialo is:",
    choices: [
      "No need for custom off-chain polling + bridging code for common integrations",
      "More polling scripts",
      "More glue code",
      "More manual ops"
    ],
    answer: "No need for custom off-chain polling + bridging code for common integrations"
  },
  { q: "Rialo’s model helps teams focus on product features instead of:",
    choices: [
      "Operating oracle fleets and glue infrastructure",
      "Colors and fonts",
      "Only logos",
      "Only icons"
    ],
    answer: "Operating oracle fleets and glue infrastructure"
  },
  { q: "The crux of Rialo’s pitch for builders is:",
    choices: [
      "Make dApps act like modern apps by connecting contracts to the web securely",
      "Only mint tokens faster",
      "Only run a wallet",
      "Only provide an explorer"
    ],
    answer: "Make dApps act like modern apps by connecting contracts to the web securely"
  },
  { q: "An accurate short claim about Rialo is:",
    choices: [
      "Contracts can natively call the web, removing some middlemen",
      "Contracts can’t call the web",
      "Rialo is just an explorer",
      "Rialo is a wallet"
    ],
    answer: "Contracts can natively call the web, removing some middlemen"
  },

  { q: "If you want your dApp to notify a user when an off-chain event occurs, Rialo lets you:",
    choices: [
      "Trigger the notification from a contract reacting to that event",
      "Only schedule manual notifications",
      "Require manual intervention",
      "Only email admins"
    ],
    answer: "Trigger the notification from a contract reacting to that event"
  },
  { q: "A likely future benefit as Rialo matures is:",
    choices: [
      "Richer primitives for secure web-to-chain interactions and improved UX patterns",
      "No change",
      "Less integration",
      "More cost"
    ],
    answer: "Richer primitives for secure web-to-chain interactions and improved UX patterns"
  },
  { q: "A short pitch line for Rialo to app builders would be:",
    choices: [
      "Rialo: let your contracts talk to the web so your app behaves like the ones users already love",
      "Rialo: only for CLI tools",
      "Rialo: only for miners",
      "Rialo: only for logos"
    ],
    answer: "Rialo: let your contracts talk to the web so your app behaves like the ones users already love"
  }
]; /* end RAW_QUESTIONS */

/* ---------- Utility functions ---------- */
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

/* Build working QUESTIONS: each will have q, choices (shuffled) and a (index) */
function buildShuffledPool() {
  // copy raw then shuffle choices for each question, but keep RAW intact
  const pool = RAW_QUESTIONS.map(item => {
    const choices = [...item.choices];
    shuffleArray(choices);
    const a = choices.findIndex(c => c === item.answer);
    return { q: item.q, choices, a };
  });
  return pool;
}

/* ---------- UI binding ---------- */
const startBtn = document.getElementById('start-btn');
const howBtn = document.getElementById('how-btn');
const howBack = document.getElementById('how-back');
const startScreen = document.getElementById('start-screen');
const howScreen = document.getElementById('how-screen');
const qScreen = document.getElementById('question-screen');
const endScreen = document.getElementById('end-screen');
const nextBtn = document.getElementById('next-btn');
const quitBtn = document.getElementById('quit-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const shareBtn = document.getElementById('share-btn');

const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const qnumEl = document.getElementById('qnum');
const scoreEl = document.getElementById('score');
const progressBar = document.getElementById('progress-bar');
const feedbackEl = document.getElementById('feedback');
const finalScoreEl = document.getElementById('final-score');
const rankEl = document.getElementById('rank');
const bestScoreEl = document.getElementById('best-score');

let workingPool = []; // built pool with shuffled choices
let chosenQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedChoice = null;

/* ---------- Best score ---------- */
function getBestScore(){
  const v = localStorage.getItem('truthorfud_best');
  return v ? parseInt(v,10) : null;
}
function setBestScore(s){
  localStorage.setItem('truthorfud_best', String(s));
  updateBestScoreUI();
}
function updateBestScoreUI(){
  const b = getBestScore();
  bestScoreEl.textContent = `Best Score: ${b === null ? '—' : b}`;
}
updateBestScoreUI();

/* ---------- Game logic ---------- */
function pickQuestions() {
  // Build fresh shuffled pool each game to reshuffle choices positions
  workingPool = buildShuffledPool();
  // shuffle question order
  shuffleArray(workingPool);
  // pick first TOTAL_PER_GAME
  return workingPool.slice(0, TOTAL_PER_GAME);
}

function startGame(){
  chosenQuestions = pickQuestions();
  currentIndex = 0;
  score = 0;
  selectedChoice = null;
  startScreen.classList.add('hidden');
  howScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  qScreen.classList.remove('hidden');
  renderQuestion();
  updateScore();
  updateProgress();
  feedbackEl.textContent = '';
}

function renderQuestion(){
  const qobj = chosenQuestions[currentIndex];
  qnumEl.textContent = `Question ${currentIndex+1} / ${TOTAL_PER_GAME}`;
  questionEl.textContent = qobj.q;
  choicesEl.innerHTML = '';
  nextBtn.disabled = true;
  selectedChoice = null;
  qobj.choices.forEach((ch, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.type = 'button';
    btn.textContent = ch;
    btn.dataset.idx = i;
    btn.addEventListener('click', () => handleChoice(btn, i));
    choicesEl.appendChild(btn);
  });
  feedbackEl.textContent = '';
  updateProgress();
}

function handleChoice(btn, i){
  if(selectedChoice !== null) return;
  selectedChoice = i;
  const qobj = chosenQuestions[currentIndex];
  const correctIdx = qobj.a;
  Array.from(choicesEl.children).forEach(c => {
    c.classList.remove('correct','wrong');
    c.disabled = true;
  });
  if(i === correctIdx){
    btn.classList.add('correct');
    score += CORRECT_SCORE;
    feedbackEl.textContent = '✅ Truth Verified +10';
    feedbackEl.style.color = 'var(--success)';
  } else {
    btn.classList.add('wrong');
    const correctBtn = Array.from(choicesEl.children).find(c => Number(c.dataset.idx) === correctIdx);
    if(correctBtn) correctBtn.classList.add('correct');
    score -= WRONG_PENALTY;
    if(score < 0) score = 0;
    feedbackEl.textContent = '❌ FUD Injected -5';
    feedbackEl.style.color = 'var(--danger)';
  }
  updateScore();
  nextBtn.disabled = false;
  feedbackEl.scrollIntoView({behavior:'smooth', block:'nearest'});
}

function updateScore(){
  scoreEl.textContent = String(score);
}

function updateProgress(){
  const pct = Math.round(((currentIndex) / TOTAL_PER_GAME) * 100);
  progressBar.style.width = `${pct}%`;
}

function nextQuestion(){
  if(selectedChoice === null) return;
  currentIndex++;
  if(currentIndex >= TOTAL_PER_GAME){
    endGame();
  } else {
    renderQuestion();
  }
}

function endGame(){
  qScreen.classList.add('hidden');
  endScreen.classList.remove('hidden');
  finalScoreEl.textContent = String(score);
  const rank = computeRank(score);
  rankEl.textContent = `Rank: ${rank}`;
  const best = getBestScore();
  if(best === null || score > best){
    setBestScore(score);
  }
}

function computeRank(s){
  if(s >= 80) return 'Rialo Verified ✅';
  if(s >= 50) return 'Truth Seeker 🔍';
  if(s >= 20) return 'Curious 🧭';
  return 'Injected with FUD 🧟';
}

function shareScore(){
  const text = `I scored ${score} in Truth or FUD: Rialo Edition 🔎 — can you beat me? #Rialo`;
  const url = encodeURIComponent(window.location.href);
  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;
  window.open(tweet, '_blank');
}

function quitToStart(){
  qScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
}

/* ---------- Events ---------- */
startBtn.addEventListener('click', startGame);
howBtn.addEventListener('click', ()=>{ startScreen.classList.add('hidden'); howScreen.classList.remove('hidden'); });
howBack.addEventListener('click', ()=>{ howScreen.classList.add('hidden'); startScreen.classList.remove('hidden'); });
nextBtn.addEventListener('click', nextQuestion);
quitBtn.addEventListener('click', quitToStart);
playAgainBtn.addEventListener('click', startGame);
shareBtn.addEventListener('click', shareScore);

/* Accessibility: number keys 1-4 to choose */
document.addEventListener('keydown', (e) => {
  if(qScreen.classList.contains('hidden')) return;
  if(!isNaN(parseInt(e.key,10))){
    const n = parseInt(e.key,10) - 1;
    const btn = Array.from(choicesEl.children)[n];
    if(btn){
      btn.click();
    }
  }
});
