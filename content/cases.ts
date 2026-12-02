/**
 * Casos del portafolio (versión Paylocity, dic 2026).
 * Fuente: doc "Portafolio · Sprint de 2 días (Paylocity)" + decisiones del 1 dic.
 * Reglas: sin nombres ni marcas de clientes anteriores; métricas solo medidas
 * o atribuidas a su fuente; sin imágenes generadas con IA salvo Tlacuilito,
 * donde el video con IA es el producto (va con nota).
 * Las pantallas recreadas usan datos ficticios: los números dentro de ellas
 * no son métricas del proyecto.
 */

export type DiagramNode = {
  label: string;
  detail?: string;
  /** step = paso normal · ai = lo hace un agente o modelo · gate = aprobación humana */
  kind?: "step" | "ai" | "gate";
};

export type Decision = { title: string; body: string };

export type TradeOff = {
  constraint: string;
  options: string;
  choice: string;
  cost: string;
};

export type Screen = { src: string; alt: string; caption: string; width: number; height: number };

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  hook: string;
  summary: string;
  tags: readonly string[];
  metrics: readonly Metric[];
  band: { ambiguity: string; ownership: string; impact: string };
  context: string;
  role: string;
  problem: readonly string[];
  diagram: { title: string; caption: string; nodes: readonly DiagramNode[] };
  secondaryDiagram?: { title: string; caption: string; nodes: readonly DiagramNode[] };
  decisions: readonly Decision[];
  tradeOff?: TradeOff;
  screens: readonly [Screen, ...Screen[]];
  results: readonly string[];
  proof?: readonly { title: string; body: string }[];
  learned: string;
  footnote?: string;
};

export const cases: readonly CaseStudy[] = [
  {
    slug: "ai-agents-automation",
    index: "01",
    title: "AI agents and production automation",
    hook: "From about a month to about two days per episode.",
    summary:
      "Designing AI workflows with human checkpoints: a production system I built for my own animated series, and agent workflows I design for clients at my consultancy.",
    tags: ["Agentic AI", "Workflow design", "Human in the loop"],
    metrics: [
      {
        value: "~2 days",
        label:
          "per 3-minute animated episode, vs ~1 month with traditional animation (my estimate)",
      },
      {
        value: "~4 days",
        label: "Season 1: 6 episodes and 18 vertical reels, scripts to final mix",
      },
    ],
    band: {
      ambiguity:
        "Generative video is cheap to produce but unreliable: characters drift, facts drift, and the image runs ahead of the narration.",
      ownership:
        "I own the product end to end: strategy, the pipeline, the AI skills behind each step, QA and publishing.",
      impact:
        "A one- or two-person team ships an animated episode in about two days, with the same quality checks every time.",
    },
    context:
      "Two sources, kept separate. Tlacuilito is my personal project: a YouTube channel that tells Mexican history to 6–7-year-olds. At DN Advisory, my consultancy, I design agent workflows for clients, such as a voice agent that books appointments for a dental clinic.",
    role: "Personal project: product owner, designer and system builder. Consultancy: designer of the agent workflows and their human checkpoints.",
    problem: [
      "Animated educational content usually takes a studio and weeks per episode. Generative AI makes it cheap, but out of the box it breaks what matters for kids: characters change from shot to shot, facts drift, and some generations get blocked for resembling known characters.",
      "Client agent workflows have the same shape of problem: an agent that acts on its own needs clear points where a person decides.",
    ],
    diagram: {
      title: "The production pipeline",
      caption:
        "Each stage feeds the next. A person approves at every gate, so mistakes are caught on cheap stills, not mid-video.",
      nodes: [
        { label: "Script", detail: "Facts checked against sources" },
        { label: "Approve script", kind: "gate" },
        { label: "Voice", detail: "Cloned narrator voice", kind: "ai" },
        { label: "Storyboard", detail: "Black-and-white stills", kind: "ai" },
        { label: "Approve frames", kind: "gate" },
        { label: "Video clips", detail: "One prompt per shot", kind: "ai" },
        { label: "Edit, mix and QA", detail: "Sync, −14 LUFS, labels" },
        { label: "Publish", kind: "gate" },
      ],
    },
    secondaryDiagram: {
      title: "A client agent workflow (fictional data)",
      caption:
        "The same rule applied to client work: agents hand off to each other, and low confidence routes the case to a person.",
      nodes: [
        { label: "Coordinator", detail: "Receives the request", kind: "ai" },
        { label: "Intake", detail: "Structures the case", kind: "ai" },
        { label: "Eligibility", detail: "Checks coverage", kind: "ai" },
        { label: "Human checkpoint", detail: "Below the confidence threshold", kind: "gate" },
        { label: "Voice scheduler", detail: "Books the appointment", kind: "ai" },
        { label: "Calendar sync", detail: "Confirmation and reminder" },
      ],
    },
    decisions: [
      {
        title: "A pipeline with approval gates, not one big prompt.",
        body: "Script, voice, storyboard, video clips, edit and QA, publish. A person approves at each gate, so errors are caught where they are cheapest to fix.",
      },
      {
        title: "A character bible as the source of truth.",
        body: "Each character has fixed traits and the same outfit everywhere, stored as references in the generator, the brand folder and a small design system. That is what keeps a character consistent across 30 shots.",
      },
      {
        title: "QA built into the flow.",
        body: "Facts are checked against sources before generating. Every episode is checked for voice–image sync, text or logos in frame, loudness and the synthetic-content and made-for-kids labels.",
      },
      {
        title: "Skills, not memory.",
        body: "Each step is a reusable AI skill with its rules and lessons learned. The next episode starts better than the last.",
      },
    ],
    tradeOff: {
      constraint:
        "Unlimited generation windows are fast but temporary; paid credits are slow and expensive.",
      options: "Pay credits for every clip, or plan production around the unlimited windows.",
      choice:
        "A release calendar built around the windows, with a fallback that uses stills and 2.5D motion instead of AI video.",
      cost: "Some episodes carry less full motion when no window is open.",
    },
    screens: [
      {
        src: "/work/tlacuilito-episodes.jpg",
        alt: "Three published Tlacuilito episodes on YouTube, with illustrated thumbnails of an axolotl and a boy.",
        caption:
          "Published episodes. These images are AI-generated: in this project, the AI video is the product.",
        width: 873,
        height: 202,
      },
      {
        src: "/work/agents-console.jpg",
        alt: "Agent console for a fictional clinic: orchestration timeline, a human review panel and the guardrails of the run.",
        caption:
          "Client workflow, recreated with fictional data: an orchestration timeline with a human review step and guardrails.",
        width: 1440,
        height: 900,
      },
    ],
    results: [
      "A 3-minute animated episode in about two days, versus roughly a month with traditional animation (my estimate).",
      "Season 1 (6 episodes and 18 vertical reels) went from scripts to final mixes in about four days.",
    ],
    proof: [
      {
        title: "A science channel",
        body: "The same pipeline produced a 13-minute video from 26 thirty-second scenes, with voice synced sentence by sentence.",
      },
      {
        title: "History for all ages",
        body: "Same gates and skills, with its own visual base and public-domain archive sources.",
      },
      {
        title: "A short film",
        body: "Made with a partner for a generative-video contest, with the same storyboard-first process.",
      },
    ],
    learned:
      "With generative AI, the design work moves from making each frame to designing the system that keeps every frame consistent.",
    footnote:
      'The "about two days" average mixes production with unlimited generation (under a day per episode) and with paid credits only (several days).',
  },
  {
    slug: "clinical-study-platform",
    index: "02",
    title: "Clinical study setup platform and its design system",
    hook: "Faster studies, fewer errors, one shared system.",
    summary:
      "Redesigning how a global pharmaceutical company sets up clinical studies, and building the design system that carried the product from Angular to React.",
    tags: ["Enterprise SaaS", "Design systems", "Regulated workflows"],
    metrics: [
      { value: "20–30%", label: "less time creating designs and handing them off to development" },
      { value: "6–8", label: "designers working on one shared design system, co-led by me" },
    ],
    band: {
      ambiguity:
        "The brief asked for a data-capture interface. The real problem was latency: every week lost in setup is a week a patient waits.",
      ownership:
        "I co-led the design system with one other designer, built its components in code, and contributed to the study setup flow as part of the design and development team.",
      impact:
        "The platform grew into a commercial study design product and became a core product of a health-tech spin-off.",
    },
    context:
      "A first-of-its-kind internal platform for clinical study design at a global pharmaceutical company, 2020–2024. It later became a core product of a health-tech spin-off.",
    role: "Lead Product Designer and the team's first design technologist. I created that role, designed the components and built them in code, first in Angular and then in React.",
    problem: [
      "Study setup was manual and error-prone. In this industry a design error can become a data-integrity issue that delays a drug.",
      "Across the platform's applications, the same patterns were solved in different ways, and design and code drifted apart.",
    ],
    diagram: {
      title: "From token to product",
      caption:
        "One source for each component, from design to code, governed so teams could propose changes without forking the system.",
      nodes: [
        { label: "Tokens", detail: "Color, type, spacing" },
        { label: "Figma components", detail: "Same API as code" },
        { label: "Angular library", detail: "First version" },
        { label: "React library", detail: "Documented in Storybook" },
        { label: "Platform apps", detail: "Including study setup" },
        { label: "Governance", detail: "Propose, review, release", kind: "gate" },
      ],
    },
    decisions: [
      {
        title: "Treat setup as a production line, not a form.",
        body: "I mapped the configuration flow, its decision points and its validations as one system, so the rules lived in the flow and not in people's heads.",
      },
      {
        title: "Specialize components instead of forcing templates.",
        body: "Standard tables and selectors broke under thousands of variables per study. We iterated on data-dense tables and selectors until they held that density.",
      },
      {
        title: "Test competing solutions before building.",
        body: "I built semi-functional prototypes to A/B test approaches with researchers, so the team committed to code only after seeing which one worked.",
      },
      {
        title: "Same components in design and code.",
        body: "I built the library myself so the Figma component and the coded one were the same thing, not a handoff to translate.",
      },
      {
        title: "Migrate, don't restart.",
        body: "When the product moved toward the spin-off, we rebuilt the library in React instead of starting a new system, and documented it in Storybook.",
      },
    ],
    tradeOff: {
      constraint: "Product teams could not stop shipping during the framework migration.",
      options:
        "Freeze features and migrate at once, or run Angular and React versions side by side.",
      choice: "Run both versions during the migration.",
      cost: "Extra maintenance while two libraries were live.",
    },
    screens: [
      {
        src: "/work/clinical-setup.jpg",
        alt: "Study setup screen for a fictional study: a schedule of assessments with a visit conflict flagged, next to the design system components the screen uses.",
        caption:
          "Recreated with fictional data: the schedule of assessments flags a visit conflict, next to the components that build the screen.",
        width: 1440,
        height: 900,
      },
    ],
    results: [
      "20–30% less time creating designs and handing them off to development, measured by the team on this platform, 2020–2024.",
      "One shared system, co-led by another designer and me, used by 6–8 more designers and for handoff with the development teams.",
      "Company-reported results of the product today: eight-figure first-year savings for one large pharma customer and faster study start-up (company data, not my own measurement).",
    ],
    learned:
      "In regulated products, speed comes from removing ambiguity, not from removing steps. And a design system is judged by what teams ship with it, not by the library itself.",
  },
  {
    slug: "sample-request-portal",
    index: "03",
    title: "Biomedical sample request portal",
    hook: "From paper trail to audit trail.",
    summary:
      "Digitizing how a global pharmaceutical company stores, catalogs, requests and approves biomedical samples for medical research.",
    tags: ["Workflow digitization", "Permissions", "Audit trail"],
    metrics: [
      { value: "40%", label: "faster sample requests in early versions" },
      { value: "3 steps", label: "request, approval and release in one portal" },
    ],
    band: {
      ambiguity:
        "The process lived in spreadsheets, slide decks, printed forms and wet signatures, with no single owner of the whole flow.",
      ownership:
        "I owned the flows, UI, prototypes and a lightweight design system, and worked directly with developers to take the portal to production.",
      impact:
        "Early versions made sample requests 40% faster, with every step controlled and traceable.",
    },
    context:
      "Global pharmaceutical company, about two years, starting in R&D IT and continuing in its innovation group. Researchers, sample custodians and approvers all worked in the same request process.",
    role: "Design Technologist, bridging design and development: flows, UI, prototypes, a lightweight design system, handoff, and UI testing with the developers until the build matched the design.",
    problem: [
      "Requesting a sample meant a manual process across spreadsheets and slide decks, with printed forms, wet signatures, shipping and returns. Requests were slow and hard to track.",
      "The material is sensitive and linked to donor data, so every step needed control and traceability.",
    ],
    diagram: {
      title: "The request flow",
      caption:
        "Layered permission checks for using, handling, shipping and receiving samples. Every step writes to the audit trail.",
      nodes: [
        { label: "Discover", detail: "Catalog with consent scope" },
        { label: "Request", detail: "Purpose and protocol" },
        { label: "Approval", detail: "Governance review", kind: "gate" },
        { label: "Release", detail: "Chain of custody" },
        { label: "Receive", detail: "Confirmed at the lab" },
        { label: "Audit trail", detail: "Every step logged" },
      ],
    },
    decisions: [
      {
        title: "Prototype first, to win the budget.",
        body: "I built a quick prototype on a generic design system so the team could pitch the project and get it funded before investing in custom design.",
      },
      {
        title: "Ship an MVP, then improve in versions.",
        body: "One portal for storage, catalog, request and approval, launched as an MVP and improved incrementally, with security built into the flow rather than added after.",
      },
      {
        title: "A lightweight design system, built with the developers.",
        body: "A small set of components and rules the team implemented together, plus UI test rounds until the build matched the design.",
      },
    ],
    tradeOff: {
      constraint: "The budget and timeline could not cover a full design system.",
      options: "A complete library first, or a lightweight system that shipped with the MVP.",
      choice: "A lightweight design system.",
      cost: "Fewer documented components; an MVP that shipped mattered more than a library that didn't.",
    },
    screens: [
      {
        src: "/work/sample-portal.jpg",
        alt: "Sample discovery screen for a fictional biobank: filters, a collection table with consent scope, a three-step request panel and an audit trail.",
        caption:
          "Recreated with fictional data: discovery, a request in three steps and the audit trail.",
        width: 1440,
        height: 900,
      },
    ],
    results: [
      "40% faster sample requests in early versions. We compared a request made in the tool, with its databases live, against the old manual process of spreadsheets, slide decks, printed forms, wet signatures and physical shipping.",
    ],
    learned:
      "Design advocacy is part of the job. When stakeholders understand why design belongs at the start, designers shape the product instead of fighting fires after most of the budget is spent.",
  },
  {
    slug: "enterprise-ai-assistant",
    index: "04",
    title: "Enterprise AI assistant",
    hook: "A desktop tool turned into a daily, cross-device assistant.",
    summary:
      "Redesigning an internal generative-AI assistant used by employees of a large global organization, from a desktop-only interface to an accessible, responsive experience.",
    tags: ["Generative AI", "Accessibility", "Responsive"],
    metrics: [
      { value: "+20%", label: "usage" },
      { value: "40%", label: "adoption of voice dictation" },
    ],
    band: {
      ambiguity:
        "Employees used the assistant at their desks only; the interface was not built for daily use across devices or for long sessions.",
      ownership:
        "As Lead UX/UI Designer and design technologist, I helped evolve the desktop-only interface into an accessible, responsive experience.",
      impact: "Usage grew 20% and 40% of users adopted voice dictation.",
    },
    context: "An internal generative-AI assistant for employees of a large global organization.",
    role: "Lead UX/UI Designer and Design Technologist.",
    problem: [
      "The assistant was desktop-only. People could not continue a conversation on their phone, long sessions were tiring, and past conversations were hard to find.",
    ],
    diagram: {
      title: "How a conversation moves",
      caption: "Typed or spoken input, organized conversations, and the same thread on any device.",
      nodes: [
        { label: "Type or dictate", detail: "Voice input" },
        { label: "Assistant", detail: "Generative model", kind: "ai" },
        { label: "Organize", detail: "Projects and history" },
        { label: "Find again", detail: "Search past conversations" },
        { label: "Continue on mobile", detail: "Same thread" },
      ],
    },
    decisions: [
      {
        title: "Responsive and mobile-first.",
        body: "The same assistant on any screen, so a conversation started at a desk can continue on the phone.",
      },
      {
        title: "Voice input as a first-class way in.",
        body: "Dictation built into the input, with clear states for listening and editing.",
      },
      {
        title: "Dark mode for long sessions.",
        body: "Visual comfort for people who keep the assistant open all day.",
      },
      {
        title: "Organize and find past conversations.",
        body: "Conversations grouped by project and easy to search, so earlier work is not lost.",
      },
    ],
    screens: [
      {
        src: "/work/ai-assistant.jpg",
        alt: "Assistant screen with fictional data: conversations grouped by project, a survey summary, voice dictation in progress and the same thread on a phone.",
        caption:
          "Recreated with fictional data: organized conversations, dictation in progress and continuity on mobile.",
        width: 1440,
        height: 900,
      },
    ],
    results: ["+20% usage.", "40% adoption of voice dictation."],
    learned:
      "For an AI tool people use every day, the wins are often in the basics around the model: how you get input in, and how you find your work again.",
  },
];

export function getCase(slug: string) {
  return cases.find((item) => item.slug === slug);
}
