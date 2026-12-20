export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "code"; language: string; code: string }
  | { type: "note"; text: string }
  | { type: "figure"; src: string; alt: string; caption: string; width: number; height: number };

export type ArticleSection = { id: string; heading: string; blocks: ArticleBlock[] };

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  keywords: string[];
  publishedAt: string;
  updatedAt: string;
  sections: ArticleSection[];
  faqs: { question: string; answer: string }[];
  relatedServiceSlugs: string[];
};

export const articles: Article[] = [
  {
    slug: "nextjs-vs-wordpress-business-website",
    title: "Next.js vs WordPress for business websites: which should you choose?",
    seoTitle: "Next.js vs WordPress for Business Websites (2026 Guide)",
    description:
      "Next.js vs WordPress compared for business websites: speed, SEO, security, cost, editing and scalability, with a clear checklist to choose the right platform.",
    excerpt:
      "An honest comparison of Next.js and WordPress for business owners: how each one handles speed, SEO, security, content editing, cost and growth, and when a headless setup gives you both.",
    category: "Web development",
    keywords: [
      "Next.js vs WordPress",
      "WordPress vs Next.js",
      "best platform for business website",
      "Next.js for business websites",
      "headless WordPress",
      "fast business website",
      "Core Web Vitals",
      "hire Next.js developer",
    ],
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "Choose **WordPress** when you need a simple content site or blog that your team will edit every day, you want to install ready-made plugins, and your budget is small. Choose **Next.js** when speed, search performance, security, custom features or future growth into a web application matter more than installing plugins." },
          { type: "p", text: "Many growing businesses end up with a third option: a **headless** setup, where WordPress (or another content management system) is used only for editing content and Next.js renders the fast public website. The rest of this guide explains the trade-offs so that you can make the decision with confidence." },
          { type: "note", text: "There is no single best platform for every business. The right choice depends on who edits the site, which features you need, your budget and how much the website contributes to sales." },
        ],
      },
      {
        id: "what-they-are",
        heading: "What are WordPress and Next.js?",
        blocks: [
          { type: "p", text: "[WordPress](https://wordpress.org/) is an open-source content management system (CMS) written in PHP. It gives you an admin dashboard, themes for the design and a huge plugin library for features such as forms, SEO and online stores. According to [W3Techs](https://w3techs.com/technologies/details/cm-wordpress), it powers more than 40% of all websites, which makes it the most widely used CMS in the world." },
          { type: "p", text: "[Next.js](https://nextjs.org/) is an open-source React framework maintained by Vercel. Instead of themes and plugins, a developer builds the website as a modern web application with full control over the design, the data and the performance. Pages can be generated in advance as static files, rendered on the server, or a mix of both, which is a big reason Next.js sites tend to load quickly." },
          { type: "p", text: "In short: WordPress is a ready-made product that you configure, while Next.js is a professional toolkit that a developer uses to build exactly what your business needs." },
        ],
      },
      {
        id: "speed-and-core-web-vitals",
        heading: "Speed and Core Web Vitals",
        blocks: [
          { type: "p", text: "Website speed affects both visitors and search rankings. Google measures real-world experience with [Core Web Vitals](https://web.dev/articles/vitals): **Largest Contentful Paint (LCP)** should be 2.5 seconds or less, **Interaction to Next Paint (INP)** 200 milliseconds or less, and **Cumulative Layout Shift (CLS)** 0.1 or less." },
          { type: "ul", items: [
            "**WordPress** can be fast, but every theme, page builder and plugin adds code. Good results usually need careful hosting, caching plugins and ongoing tuning, and a site often slows down as more plugins are added.",
            "**Next.js** includes performance features out of the box: static generation, automatic code splitting, image optimisation with the `next/image` component, font optimisation and global CDN delivery when hosted on platforms such as Vercel.",
          ] },
          { type: "p", text: "In practice, a well-built Next.js site reaches good Core Web Vitals scores more easily and keeps them as it grows, because only the code each page needs is sent to the browser." },
        ],
      },
      {
        id: "seo",
        heading: "SEO: which platform ranks better?",
        blocks: [
          { type: "p", text: "Neither platform ranks a website by itself. Google ranks helpful content, a clear site structure, good page experience and trustworthy signals such as quality backlinks. What differs is how much work it takes to get the technical SEO right." },
          { type: "ul", items: [
            "**WordPress** makes on-page SEO easy for non-technical users with plugins such as Yoast SEO or Rank Math, which manage titles, descriptions and sitemaps from the dashboard.",
            "**Next.js** gives a developer precise control over every technical detail: server-rendered HTML that search engines can read immediately, the built-in Metadata API for titles and social previews, generated `sitemap.xml` and `robots.txt` files, canonical URLs and structured data (JSON-LD) that helps Google understand your business, services and articles.",
          ] },
          { type: "p", text: "Google’s own [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) is a good reference for the fundamentals that matter on either platform. If you want help with the technical side, see my [SEO services](/services/seo-services)." },
        ],
      },
      {
        id: "security-and-maintenance",
        heading: "Security and maintenance",
        blocks: [
          { type: "p", text: "Because WordPress is so popular, it is a frequent target for automated attacks. Most WordPress security problems come from outdated plugins and themes, weak admin passwords and poorly maintained hosting. Keeping a WordPress site safe means regular core, theme and plugin updates, backups and a security plugin or firewall." },
          { type: "p", text: "A Next.js site has a much smaller attack surface: there is no public admin login or plugin system on the website itself, and statically generated pages are simply files served from a CDN. It still needs good practice, such as keeping dependencies updated, validating form input on the server and storing secrets as environment variables, but routine maintenance is usually lighter." },
        ],
      },
      {
        id: "editing-content",
        heading: "Editing content",
        blocks: [
          { type: "p", text: "This is where WordPress shines. Its visual editor is familiar, and staff can publish posts, update pages and upload images without a developer." },
          { type: "p", text: "A Next.js site can offer the same convenience when it is connected to a headless CMS such as Sanity, Contentful, Strapi or WordPress itself. Your team edits content in a friendly dashboard and the website updates automatically. For sites whose content changes rarely, content can also live directly in the codebase, which is the fastest and most affordable option." },
        ],
      },
      {
        id: "cost",
        heading: "Cost: build, hosting and long-term ownership",
        blocks: [
          { type: "p", text: "Compare the total cost over two or three years, not just the launch price:" },
          { type: "ul", items: [
            "**Build cost:** a template-based WordPress site is usually the cheapest to launch. A custom Next.js site needs a developer from the start, so the first build typically costs more.",
            "**Hosting:** WordPress needs PHP hosting with a database. Many Next.js business websites run on Vercel or Netlify, which offer free tiers for small sites and scale as traffic grows.",
            "**Plugins and licences:** premium WordPress themes and plugins often charge yearly subscriptions. Next.js features are built into the code, without plugin licences.",
            "**Maintenance:** budget time for WordPress updates and security monitoring. A Next.js site usually needs fewer, planned updates.",
          ] },
          { type: "p", text: "For a simple brochure site, WordPress is often the most economical. For a site that drives leads or sales, faster pages and fewer maintenance problems can pay back the higher build cost. You can see my current [service pricing](/services) or [request a quote](/contact)." },
        ],
      },
      {
        id: "scalability-and-custom-features",
        heading: "Scalability and custom features",
        blocks: [
          { type: "p", text: "If your website may grow into more than a set of pages, such as customer accounts, booking, dashboards, online payments, AI features or integrations with your other software, Next.js is the stronger foundation. The same codebase can serve marketing pages and a full web application, with API routes and server-side logic built in." },
          { type: "p", text: "WordPress can be extended with custom plugins, but complex application features often become hard to maintain. For online stores, WooCommerce works well for many small shops, while a custom Next.js storefront gives more control over speed and checkout experience — the approach I used for the [NAYRO e-commerce store](/projects/nayro)." },
        ],
      },
      {
        id: "side-by-side",
        heading: "Next.js vs WordPress side by side",
        blocks: [
          { type: "ul", items: [
            "**Best for:** WordPress — blogs, simple brochure sites and teams that need plugins. Next.js — fast marketing sites, custom features, e-commerce and web applications.",
            "**Speed:** WordPress — depends on theme, plugins and hosting. Next.js — fast by default with static generation and image optimisation.",
            "**SEO:** WordPress — easy with plugins. Next.js — full technical control, including structured data.",
            "**Security:** WordPress — needs regular plugin and core updates. Next.js — smaller attack surface, no public admin.",
            "**Content editing:** WordPress — built in. Next.js — through a headless CMS or code.",
            "**Launch cost:** WordPress — lower. Next.js — higher, with fewer ongoing plugin costs.",
          ] },
        ],
      },
      {
        id: "how-to-choose",
        heading: "How to choose: a simple checklist",
        blocks: [
          { type: "p", text: "Answer these questions honestly:" },
          { type: "ol", items: [
            "Will non-technical staff publish content several times a week? If yes, you need a CMS: WordPress or Next.js with a headless CMS.",
            "Does the website bring in leads or sales, so that every second of loading time matters? If yes, lean towards Next.js.",
            "Do you need custom features such as accounts, bookings, dashboards or integrations, now or within a year? If yes, choose Next.js.",
            "Is the budget very tight and the site simple? WordPress is a sensible starting point.",
            "Do you already have a large WordPress site with a lot of content? Consider going headless instead of rebuilding from scratch.",
          ] },
        ],
      },
      {
        id: "work-with-me",
        heading: "Get help choosing and building the right website",
        blocks: [
          { type: "p", text: "I am a freelance full-stack developer who builds fast, SEO-ready business websites and web applications with Next.js. You can browse [my projects](/projects), learn about my [Next.js development service](/services/nextjs-development) and [small business websites](/services/small-business-websites), read how I use [Claude AI in web development](/articles/claude-ai-for-web-development), or see [how to make money with Claude AI in 2027](/articles/make-money-with-claude-ai-2027)." },
          { type: "p", text: "If you are still unsure which platform fits your business, [send me your project details](/contact) and I will recommend the simplest option that meets your goals." },
        ],
      },
    ],
    faqs: [
      { question: "Is Next.js better than WordPress for SEO?", answer: "Next.js gives developers more control over technical SEO and usually makes fast page speed easier to achieve, which helps page experience. WordPress is easier for non-technical users to manage with SEO plugins. Rankings ultimately depend on content quality, site structure and backlinks on either platform." },
      { question: "Is Next.js more expensive than WordPress?", answer: "A custom Next.js site usually costs more to build because it needs a developer, while a template-based WordPress site is cheaper to launch. Over time, Next.js can cost less to run because there are fewer plugin licences and less security maintenance." },
      { question: "Can I edit a Next.js website without coding?", answer: "Yes. A Next.js site can be connected to a headless CMS such as Sanity, Contentful, Strapi or WordPress, giving your team a visual dashboard to edit pages and posts without touching code." },
      { question: "What is headless WordPress?", answer: "Headless WordPress uses WordPress only as the content editor and database, while a separate front end, often built with Next.js, displays the website. You keep the familiar WordPress dashboard and gain the speed and flexibility of Next.js." },
      { question: "Should I move my WordPress site to Next.js?", answer: "Move when slow speed, security problems, plugin conflicts or missing custom features are holding the business back. If the site works well and mainly needs content updates, improving the existing WordPress site may be the better investment." },
    ],
    relatedServiceSlugs: ["nextjs-development", "small-business-websites", "seo-services"],
  },
  {
    slug: "claude-ai-for-web-development",
    title: "Claude AI for web development: a practical guide",
    seoTitle: "Claude AI for Web Development: A Practical Guide (2026)",
    description:
      "What Claude AI is, how Claude Code and the Claude API work, and how businesses can use Claude safely to build websites, web apps and automations in 2026.",
    excerpt:
      "A plain-English guide to Claude AI for business owners and developers: the apps, the models, the API, real web development use cases and the guardrails that keep it reliable.",
    category: "AI & development",
    keywords: [
      "Claude AI",
      "Claude AI for web development",
      "Claude Code",
      "Claude API",
      "Anthropic Claude",
      "AI web development",
      "AI automation for business",
    ],
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-20",
    sections: [
      {
        id: "what-is-claude-ai",
        heading: "What is Claude AI?",
        blocks: [
          { type: "p", text: "Claude is a family of AI models built by Anthropic. You can talk to it in a chat app, let it work inside a code editor, or connect it to your own software through an API. It can read and write text and code, analyse images and PDFs, follow detailed instructions and use tools that you give it." },
          { type: "p", text: "For web development, that means Claude can help at almost every stage of a project: planning features, writing and reviewing code, producing tests and documentation, and powering AI features inside the finished website or app." },
          { type: "note", text: "AI tools change quickly. Model names and features in this guide are accurate as of November 2026 — always check Anthropic’s official documentation before making a purchasing or architecture decision." },
        ],
      },
      {
        id: "ways-to-use-claude",
        heading: "The three main ways to use Claude",
        blocks: [
          { type: "ol", items: [
            "Claude apps — the chat experience on the web, desktop and mobile. Useful for research, writing, planning and quick questions.",
            "Claude Code — an AI coding assistant that works directly with a project’s files. It runs in the terminal, in IDE extensions such as VS Code and JetBrains, in a desktop app and on the web, and can read code, edit files and run commands with the developer’s permission.",
            "The Claude API — the developer platform for building Claude into your own product, such as a support assistant, a document-processing workflow or a content tool.",
          ] },
          { type: "p", text: "Business owners usually meet Claude through the apps. Developers use Claude Code to build faster, and the API when a product itself needs AI capabilities." },
        ],
      },
      {
        id: "claude-models",
        heading: "Claude models explained",
        blocks: [
          { type: "p", text: "Anthropic offers several model tiers so that you can balance capability, speed and cost:" },
          { type: "ul", items: [
            "Opus — the flagship tier for complex reasoning, large codebases and agentic work. Claude Opus 5.5 is the current Opus model.",
            "Sonnet — a strong balance of speed and capability for everyday coding and business tasks. Claude Sonnet 5.5 is the current Sonnet model.",
            "Haiku — the fastest and most affordable tier, well suited to high-volume tasks such as classification and short replies. Claude Haiku 5.5 is the current Haiku model.",
            "Fable — Anthropic’s most capable widely released model for the most demanding long-running work, priced above Opus.",
          ] },
          { type: "p", text: "Current models support very large context windows, so they can work with long documents or substantial parts of a codebase in a single request. For most website and web-app features, the right choice is the least expensive model that reliably meets the quality bar for that specific task." },
        ],
      },
      {
        id: "web-development-use-cases",
        heading: "How Claude helps in web development",
        blocks: [
          { type: "p", text: "Used well, Claude is an accelerator for an experienced developer — not a replacement for engineering judgment. Practical uses include:" },
          { type: "ul", items: [
            "Scaffolding pages, components and API routes in frameworks such as Next.js and React.",
            "Refactoring older code and explaining unfamiliar parts of a codebase.",
            "Writing unit tests and finding edge cases before release.",
            "Reviewing pull requests for bugs, accessibility problems and security issues.",
            "Drafting documentation, README files and handover notes.",
            "Improving technical SEO: metadata, structured data, sitemaps and internal linking.",
            "Converting designs or written requirements into a first working version that is then refined by hand.",
          ] },
          { type: "p", text: "The biggest gains usually come from clear instructions, well-organised project files and a habit of checking every result with linting, type-checking, tests and a production build." },
        ],
      },
      {
        id: "claude-api-features",
        heading: "Building AI features with the Claude API",
        blocks: [
          { type: "p", text: "When a website or app needs AI inside the product, the Claude API provides the building blocks. The most useful features for business software include:" },
          { type: "ul", items: [
            "Tool use — Claude can call functions you define, such as looking up an order or searching a knowledge base.",
            "Structured outputs — responses that follow a JSON schema, which makes them safe to store and process.",
            "Vision and PDF input — extracting information from images, invoices, forms and documents.",
            "Prompt caching — reusing repeated context to reduce cost and response time.",
            "Message batches — processing large volumes of non-urgent requests at a lower price.",
            "Server tools such as web search, which let Claude look up current information.",
          ] },
          { type: "p", text: "Common business projects built on these features include customer support assistants, lead qualification, document data extraction, internal knowledge search and content workflows with human approval. See my [AI automation service](/services/ai-automation) for how these projects are planned and delivered." },
        ],
      },
      {
        id: "nextjs-example",
        heading: "Example: calling Claude from a Next.js route",
        blocks: [
          { type: "p", text: "Here is a minimal server-side example using Anthropic’s official TypeScript SDK (`@anthropic-ai/sdk`). The API key stays on the server in an environment variable and is never exposed to the browser." },
          { type: "code", language: "ts", code: `// app/api/summarise/route.ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment

export async function POST(request: Request) {
  const { text } = await request.json();

  const response = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    messages: [
      { role: "user", content: \`Summarise this for a busy customer:\\n\\n\${text}\` },
    ],
  });

  const summary = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\\n");

  return Response.json({ summary });
}` },
          { type: "p", text: "A production version would add input validation, rate limiting, error handling, logging and a clear limit on how much text a visitor can submit." },
        ],
      },
      {
        id: "risks-and-guardrails",
        heading: "Risks and guardrails",
        blocks: [
          { type: "p", text: "Try this prompt on a local copy of a form with synthetic data. “Write a failing test for two rapid clicks on Submit. Assert that only one booking is created. Leave the implementation unchanged.” Check that the test fails for the expected reason. After the fix, simulate a network failure and verify that a deliberate retry still works. Include both checks in a [website repair proposal](/articles/make-money-with-claude-ai-2027#first-customer)." },
          { type: "p", text: "AI features are only valuable when they are dependable. Before launching anything built with or on Claude, put these guardrails in place:" },
          { type: "ul", items: [
            "Review and test all AI-generated code before it reaches production.",
            "Never place API keys, passwords or private customer data in prompts or client-side code.",
            "Validate model output before saving it or acting on it, ideally with structured outputs and a schema.",
            "Keep a human approval step for consequential actions such as payments, refunds or account changes.",
            "Treat content from websites, emails and uploaded files as untrusted data to protect against prompt injection.",
            "Monitor usage and set spending limits so that costs stay predictable.",
          ] },
        ],
      },
      {
        id: "getting-started",
        heading: "How to get started",
        blocks: [
          { type: "ol", items: [
            "Pick one repetitive, well-defined task — for example, answering common questions or extracting data from documents.",
            "Write down what a good result looks like and collect a handful of real examples to test against.",
            "Build a small prototype with the Claude API and measure quality, speed and cost.",
            "Add validation, logging and human review, then launch to a limited group first.",
            "Improve the prompt and workflow using real feedback before expanding.",
          ] },
          { type: "p", text: "If you would like help planning or building a Claude-powered website feature, an automation or a full product, [get in touch](/contact) or explore my [full-stack development service](/services/full-stack-development). Want to turn these skills into income? Read [how to make money with Claude AI in 2027](/articles/make-money-with-claude-ai-2027). Curious where web development is heading? Read [web development in 2027: what is changing](/articles/web-development-in-2027-what-is-changing). Running a business? See the [best AI tools for small business in 2027](/articles/best-ai-tools-for-small-business-2027). Choosing a platform for a new site? Read [Next.js vs WordPress for business websites](/articles/nextjs-vs-wordpress-business-website)." },
        ],
      },
    ],
    faqs: [
      { question: "Is Claude AI free to use?", answer: "Anthropic offers a free tier of the Claude apps with usage limits, and paid plans with higher limits and more features. The Claude API is billed per token used, with prices that vary by model." },
      { question: "What is the difference between Claude and Claude Code?", answer: "Claude is the AI model and chat assistant. Claude Code is a coding tool that uses Claude to work directly with a software project’s files, run commands and make changes with the developer’s permission." },
      { question: "Can Claude build a complete website on its own?", answer: "Claude can produce a large share of the code for a website, but a reliable production site still needs an experienced developer to define requirements, review the code, test it, handle security and deploy it properly." },
      { question: "Which Claude model should I use for my project?", answer: "Start with the model that meets your quality bar at the lowest cost. Opus suits complex reasoning and coding, Sonnet balances speed and capability, and Haiku is best for fast, high-volume tasks. Test with real examples before deciding." },
      { question: "Is it safe to use Claude with business data?", answer: "It can be, when the integration is designed carefully: keep keys on the server, send only the data the task needs, review Anthropic’s data and retention policies for your plan, and add validation and human review where decisions matter." },
    ],
    relatedServiceSlugs: ["ai-automation", "full-stack-development", "nextjs-development"],
  },
  {
    slug: "make-money-with-claude-ai-2027",
    title: "How to make money with Claude AI in 2027: 9 realistic ways",
    seoTitle: "How to Make Money With Claude AI in 2027: 9 Real Ways",
    description:
      "Nine realistic ways to earn with Claude AI in 2027: freelancing, Claude Code services, automation, API products, content and certification, with no income hype.",
    excerpt:
      "A practical, hype-free guide to earning with Claude in 2027: which skills clients actually pay for, nine business models, where to find clients, how to price your work and how to build a reputation that compounds.",
    category: "AI & development",
    keywords: [
      "make money with Claude AI",
      "how to make money with AI in 2027",
      "Claude AI side hustle",
      "Claude Code freelancing",
      "AI automation business",
      "freelance AI developer",
      "Claude API business ideas",
      "Claude Partner Network",
      "earn money with AI",
    ],
    publishedAt: "2026-11-23",
    updatedAt: "2026-12-20",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "**Can Claude help me make money?** Yes, if you can deliver work a customer values. A restaurant pays for a booking form that works on a phone. Claude can help you trace the bug and draft tests. You still need to reproduce the failure, review the change and demonstrate the fix." },
          { type: "note", text: "The examples below are hypothetical. They describe offers you can test with a potential customer. Earnings depend on demand, delivery costs and the price you agree." },
        ],
      },
      {
        id: "first-customer",
        heading: "How to make money with Claude on a first project",
        blocks: [
          { type: "ol", items: [
            "**Fix a mobile booking form.** Ask a restaurant owner where diners abandon a reservation. With permission, reproduce the issue on a test site. Give Claude a stripped-down form and ask it to write a test for a missing date. Deliver the patch and a short recording showing the error, correction and single confirmation. Use the [Luna Ember reservation flow](/projects/luna-ember) as a design reference.",
            "**Draft replies for a service business.** Ask a local contractor which enquiries need a follow-up call. Use fictional requests to demonstrate a queue that flags missing addresses and drafts a reply. Have the owner review every draft. Agree on cases that should go straight to a person using this [automation checklist](/articles/best-ai-tools-for-small-business-2027#what-to-automate-first).",
            "**Sell a small catalogue tool.** Offer a shop owner a trial with ten sample products. Turn supplier notes into draft listings and flag absent dimensions. Ask the owner to compare editing time with manual entry before offering a paid batch export. Reject any invented specifications and keep publication under the shop’s control.",
          ] },
          { type: "p", text: "Claude’s free plan has usage limits, so use it to explore a sample task, not to run a paid client job. For a hosted tool, check the current limits and [Anthropic’s plan and API rates](https://claude.com/pricing) and measure the cost of a complete batch, including retries. Divide by the number of accepted listings, then add hosting, support and review time before quoting a price." },
        ],
      },
      {
        id: "what-changes-in-2027",
        heading: "What has changed for people who earn with AI",
        blocks: [
          { type: "p", text: "Two shifts matter. First, basic output such as a generic blog post, logo or landing page has become cheap, so clients no longer pay a premium for it. Second, the demand for people who can **connect AI to a real business process reliably** has grown: integrating a model with a company’s documents, tools and approval steps, then testing and maintaining it." },
          { type: "p", text: "Anthropic itself has invested in this ecosystem. In 2026 it launched the [Claude Partner Network](https://www.anthropic.com/news/claude-partner-network) with $100 million of investment aimed at organisations that help businesses adopt Claude, and it offers role-based certifications through its Partner Academy. That is a signal that implementation skills, not just prompting, are where professional demand sits." },
        ],
      },
      {
        id: "nine-ways",
        heading: "Nine realistic ways to earn with Claude",
        blocks: [
          { type: "ol", items: [
            "**Freelance development with Claude Code.** Use an AI coding assistant to deliver websites, web apps and fixes faster, then keep the quality high with your own review. Clients pay for working, maintainable software, not for the tool. See how I use it in my [Claude AI for web development guide](/articles/claude-ai-for-web-development).",
            "**AI automation for small businesses.** Automate repetitive work such as lead qualification, support replies with human approval, document data extraction and report drafting. This is the strongest service for non-enterprise clients because the value is easy to explain: time saved per week.",
            "**Productised services.** Package one result at a fixed scope and price, for example “support-inbox triage setup” or “invoice data extraction workflow”. Fixed offers are easier to sell, deliver and repeat than open-ended consulting.",
            "**Micro-SaaS and API products.** Build a narrow tool for one audience using the Claude API, such as a contract-clause checker for freelancers or a product-description tool for a specific e-commerce niche. Add accounts, usage limits and billing, and keep model costs below what you charge.",
            "**Content and SEO publishing.** Use Claude for research, outlines and editing, but publish only material you have checked and improved with first-hand experience. Search engines reward helpful, original content; thin AI text is a risk, not a business.",
            "**Consulting and implementation audits.** Review a company’s workflows, identify the three tasks where AI saves the most time, and deliver a plan with a prototype. A paid audit is a low-risk way for a client to start working with you.",
            "**Training and workshops.** Teach teams to use Claude safely and effectively for their own jobs: prompts, privacy rules, review habits and example workflows. Corporate teams and agencies often prefer a practical half-day session to a long course.",
            "**Data cleaning, research and document processing.** Turn messy PDFs, spreadsheets and notes into structured data, summaries or reports, with a quality check on every deliverable.",
            "**Partner and certification route.** Firms that implement Claude for customers can apply to the [Claude Partner Network](https://claude.com/partners), and individuals can pursue [Anthropic’s role-based certifications](https://claude.com/blog/four-role-based-claude-certifications) to prove their skills. Verify current eligibility and requirements on those pages before you plan around them.",
          ] },
        ],
      },
      {
        id: "skills-that-pay",
        heading: "The skills clients actually pay for",
        blocks: [
          { type: "ul", items: [
            "**Problem definition:** turning a vague wish (“use AI”) into a specific task with a measurable result.",
            "**Integration:** connecting the model to websites, databases, email, spreadsheets and internal tools through APIs.",
            "**Evaluation:** building a small set of real test cases so that you can prove quality and catch regressions.",
            "**Safety and reliability:** keeping secrets on the server, validating outputs, handling prompt injection and adding human approval for important actions.",
            "**Cost control:** choosing the cheapest model that meets the quality bar, caching repeated context and setting usage limits.",
            "**Communication:** explaining what the system can and cannot do, in plain language.",
          ] },
          { type: "p", text: "If you can already build websites and apps, you have a head start. A fast, search-friendly front end plus a dependable AI back end is a combination many small businesses cannot assemble alone; it is the kind of work behind my [AI automation](/services/ai-automation) and [full-stack development](/services/full-stack-development) services." },
        ],
      },
      {
        id: "find-clients",
        heading: "Where to find your first clients",
        blocks: [
          { type: "ul", items: [
            "**Freelance marketplaces** such as [Upwork](https://www.upwork.com/) and [Fiverr](https://www.fiverr.com/) — good for your first reviews. Choose one narrow offer instead of listing everything you can do.",
            "**Your own website,** with case studies, a clear services page and an easy way to contact you. Search traffic compounds over time; see the [Next.js vs WordPress guide](/articles/nextjs-vs-wordpress-business-website) for choosing a fast platform.",
            "**Referrals and past clients.** Ask every satisfied client for a short, honest testimonial and an introduction.",
            "**Professional communities** such as LinkedIn, GitHub and industry groups, where you share useful work rather than pitching.",
            "**Local and niche businesses** that you understand, such as clinics, shops, agencies and logistics firms, with one concrete workflow you can improve.",
          ] },
        ],
      },
      {
        id: "pricing",
        heading: "How to price AI work",
        blocks: [
          { type: "p", text: "Price on the value of the outcome and the scope you control, not on how few hours the tool saves you. If AI lets you deliver in two days what used to take two weeks, the client still receives the same result." },
          { type: "ul", items: [
            "**Fixed price per defined deliverable** for packaged services and prototypes.",
            "**Monthly retainer** for monitoring, improvements and support after launch, which smooths your income.",
            "**Usage-based pricing** for API products, with model costs tracked per customer so that margins stay healthy.",
            "**Separate model costs** in client projects: either bill API usage at cost or build a clear allowance into the retainer.",
          ] },
          { type: "p", text: "Check Anthropic’s official pricing page for current plan and API token rates before quoting, because both change. For a sense of how I scope work, see my [service pricing](/services)." },
        ],
      },
      {
        id: "seo-strategy",
        heading: "Build a search presence that brings in clients",
        blocks: [
          { type: "p", text: "A website that ranks for what clients search for is the cheapest long-term source of leads. A practical approach:" },
          { type: "ol", items: [
            "**Choose a specific topic and customer,** such as “AI automation for dental clinics”, rather than “AI services”.",
            "**Match search intent.** Write the guide, comparison or case study people expect for that query, and answer the question near the top.",
            "**Show first-hand experience:** screenshots, code, decisions and outcomes you can verify. Google’s [guidance on helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) explains why this matters.",
            "**Optimise the basics:** a unique title and meta description, one clear H1, descriptive headings, fast pages, structured data and internal links between related pages.",
            "**Measure with [Google Search Console](https://search.google.com/search-console/about)** and improve pages using the real queries they appear for.",
          ] },
          { type: "p", text: "New sites often see only a handful of impressions at first. That is normal; consistent, useful publishing and genuine links matter more than any trick." },
        ],
      },
      {
        id: "backlinks",
        heading: "Backlinks: earn them, never buy them",
        blocks: [
          { type: "p", text: "Backlinks, links from other websites to yours, remain a trust signal, but purchased or manipulative links break Google’s [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and can cause penalties. Earn them instead:" },
          { type: "ul", items: [
            "**Publish original, useful assets** that others want to cite: a checklist, template, benchmark of your own tests or a clear case study.",
            "**Contribute to open source and communities** you genuinely use; a project README or profile can legitimately point to your site.",
            "**Complete your profiles:** GitHub, LinkedIn, Freelancer, Upwork and Fiverr should all use the same name and link to your website.",
            "**Share expertise with journalists, newsletters and podcasts** that cover your niche, and write guest articles only for publications your clients read.",
            "**Fix and reclaim:** if a project or client mentions you without a link, politely ask for one.",
            "**Link internally** between your own related pages so that authority and readers flow to your service pages.",
          ] },
        ],
      },
      {
        id: "mistakes-to-avoid",
        heading: "Mistakes that stop people earning",
        blocks: [
          { type: "ul", items: [
            "**Selling the tool instead of a result.** Nobody pays for “I use AI”; they pay for hours saved or revenue gained.",
            "**Publishing unreviewed AI content,** which damages trust and search performance.",
            "**Exposing keys or private client data** in prompts or browser code.",
            "**Skipping testing.** A confident wrong answer in front of a customer costs more than the project earned.",
            "**Chasing every trend.** Pick one niche and offer, deliver it well and then expand.",
            "**Believing “get rich” promises.** Treat courses and communities that advertise income screenshots with caution.",
          ] },
        ],
      },
      {
        id: "30-day-plan",
        heading: "A 30-day plan to get started",
        blocks: [
          { type: "ol", items: [
            "**Week 1:** choose one skill, one customer type and one specific outcome. Write the offer in a single sentence.",
            "**Week 2:** build a working demo or sample project and document it with screenshots and a short case study on your website.",
            "**Week 3:** publish your offer on one marketplace and your own site, complete your professional profiles and message ten relevant businesses with a concrete suggestion for each.",
            "**Week 4:** deliver your first paid or discounted pilot, collect feedback and a testimonial, then improve the offer and set your price.",
          ] },
          { type: "p", text: "To see what business owners look for when they hire for AI work, read my guide to the [best AI tools for small business in 2027](/articles/best-ai-tools-for-small-business-2027). If you would like a developer to build the website, automation or AI feature behind your offer, [contact me](/contact) with your idea and I will suggest a practical first version." },
        ],
      },
    ],
    faqs: [
      { question: "Can you really make money with Claude AI?", answer: "Yes, but indirectly. People earn by using Claude to deliver services or products that customers already want, such as development, automation, content workflows and consulting. There is no guaranteed income, and results depend on your skills, niche and consistency." },
      { question: "What is the best way to make money with AI in 2027?", answer: "For most people the most reliable path is a skill-based service: freelance development, AI automation for small businesses or a productised workflow, with a narrow niche. Micro-SaaS products can scale further but take longer to validate." },
      { question: "Do I need to know how to code to earn with Claude?", answer: "Not always. Training, research, content editing, document processing and consulting need little or no code. Automation, API products and web development do, and coding skills let you charge more for dependable results." },
      { question: "Is it worth getting a Claude certification?", answer: "Anthropic offers role-based certifications through its Partner Academy for members of the Claude Partner Network. A certification can help prove skills to clients and partners, but real projects and references matter more. Check Anthropic’s official pages for current eligibility." },
      { question: "How do I get backlinks to my new website?", answer: "Earn them with original, useful content, genuine profiles, open-source contributions, guest articles in relevant publications and by asking people who already mention you to link. Buying links violates Google’s spam policies and can lead to penalties." },
      { question: "Is AI-generated content allowed in Google Search?", answer: "Google’s guidance says content is judged on quality and helpfulness, not on how it is produced. Using AI to create content mainly to manipulate rankings violates its spam policies, so review, fact-check and add first-hand experience to anything you publish." },
    ],
    relatedServiceSlugs: ["ai-automation", "seo-services", "full-stack-development"],
  },
  {
    slug: "best-ai-tools-for-small-business-2027",
    title: "Best AI tools for small business in 2027: how to choose and what to automate first",
    seoTitle: "Best AI Tools for Small Business in 2027: Practical Guide",
    description:
      "Which AI tools should a small business use in 2027? Compare ChatGPT, Claude, Gemini and Copilot, learn what to automate first, and avoid costly mistakes.",
    excerpt:
      "A plain-English guide for business owners: how to pick AI tools by the job they do, how ChatGPT, Claude, Gemini and Copilot differ, which tasks to automate first, what it costs, what can go wrong and a 90-day rollout plan.",
    category: "AI & business",
    keywords: [
      "best AI tools for small business",
      "AI tools for small business 2027",
      "AI for small business owners",
      "ChatGPT vs Claude vs Gemini",
      "business automation with AI",
      "AI automation for small business",
      "how to start using AI in business",
      "AI tools for business owners",
      "AI business workflow",
    ],
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-20",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "Most small businesses do not need a dozen AI tools. They need **one general-purpose AI assistant** (ChatGPT, Claude, Gemini or Microsoft Copilot), **one automation tool or a small custom workflow** to connect their existing software, and **a few clear rules** about what staff may paste into AI and who reviews the output." },
          { type: "p", text: "Pick tools by the job you need done, not by the loudest headline. Start with one repetitive task that costs you real time every week, such as answering the same customer questions, writing first drafts, summarising calls or moving data between spreadsheets and your CRM. Prove that it saves time, then add the next task." },
          { type: "note", text: "AI products, plans and prices change quickly. Everything in this guide is accurate as of November 2026. Always check each vendor’s own website for current features, pricing and data-handling terms before you buy." },
        ],
      },
      {
        id: "why-now",
        heading: "Why small businesses are adopting AI",
        blocks: [
          { type: "p", text: "AI has moved from experiment to everyday tool for small firms. Intuit’s [2026 AI Impact Report](https://www.intuit.com/blog/global-stories/ai-impact-report/), based on responses from small and mid-sized businesses and QuickBooks data, found that **77% of U.S. small and mid-sized businesses report using AI regularly** as of January 2026, most often for marketing, customer service and bookkeeping." },
          { type: "p", text: "The same surveys show a gap between trying AI and using it well. In a Goldman Sachs [10,000 Small Businesses survey](https://www.goldmansachs.com/pressroom/press-releases/2026/small-businesses-embrace-ai-but-need-training-and-support-to-fully-harness-it), 93% of owners reported a positive business impact, but only 14% had fully integrated AI into core operations. Many owners also said they wanted more training and support to implement it properly." },
          { type: "p", text: "In other words, the opportunity is not simply to “use AI”. It is to connect it to real workflows, measure the result and keep people in control of important decisions. That is where most businesses are still behind, and where a careful approach gives you an advantage." },
          { type: "note", text: "Survey results differ because they measure different things, such as any AI use versus AI used to produce goods or services. Treat the percentages as a direction of travel, not a precise count." },
        ],
      },
      {
        id: "how-to-choose",
        heading: "How to choose an AI tool: five questions",
        blocks: [
          { type: "p", text: "Before comparing brands, answer these five questions. They will eliminate most of the options and save you subscription fees." },
          { type: "ol", items: [
            "**What exact job should it do?** “Help with marketing” is too vague. “Draft a weekly newsletter from my product updates in 30 minutes” is a job you can test.",
            "**What data will it touch?** Public information is low risk. Customer names, invoices, health details, contracts and passwords need strict controls, and sometimes should not be sent to a general tool at all.",
            "**What software do you already use?** If your team lives in Microsoft 365, Google Workspace, Shopify, QuickBooks or WhatsApp, a tool that plugs into them will be adopted faster than one that needs a new routine.",
            "**Who checks the output?** Every AI result needs an owner who reviews it before it reaches a customer, the tax office or your bank. If nobody has time to review, the task is not ready to automate.",
            "**What does success look like in numbers?** Hours saved per week, response time, errors avoided or leads handled. Write the baseline down before you start, so that you can tell if the tool helped.",
          ] },
          { type: "p", text: "Then run a small trial with real examples from your business. Two weeks of testing with ten real tasks tells you far more than any review article, including this one." },
        ],
      },
      {
        id: "general-assistants",
        heading: "ChatGPT, Claude, Gemini and Copilot: how they differ",
        blocks: [
          { type: "p", text: "The four best-known general assistants overlap heavily. All of them can draft and edit text, summarise documents, brainstorm, answer questions and help with spreadsheets or code. The differences that matter to a business are usually about **fit with your existing software, writing style, handling of long documents and the terms for your data**." },
          { type: "ul", items: [
            "**[ChatGPT](https://chatgpt.com/)** from OpenAI is the most widely used assistant and a common default starting point. It has a large ecosystem of add-ons and integrations, and many staff already know it, which lowers training time.",
            "**[Claude](https://claude.com/)** from Anthropic is popular for careful, longer-form writing, analysing long documents and structured work. It also powers Claude Code, a coding assistant I use in my own development work, and a developer API for building custom AI features. My [Claude AI guide](/articles/claude-ai-for-web-development) explains the apps, models and API in more detail.",
            "**[Google Gemini](https://gemini.google.com/)** is the natural choice for teams that already run on Google Workspace, because it can work alongside Gmail, Docs, Sheets and Drive.",
            "**[Microsoft Copilot](https://www.microsoft.com/microsoft-copilot)** is the natural choice for teams that live in Microsoft 365, because it works inside Word, Excel, Outlook and Teams. Microsoft’s bundles and licences change often, so confirm what your plan includes.",
          ] },
          { type: "p", text: "My honest recommendation: choose the one that matches the software your team already uses all day, test a second one on your hardest task, and do not pay for four. If you work with sensitive information, read the vendor’s data and retention terms for the exact plan you will use, because business and consumer plans are often treated differently." },
          { type: "note", text: "Independent “best AI tool” lists are frequently written for affiliate commissions. Prefer your own trial on your own tasks, and use official vendor pages for facts about features and pricing." },
        ],
      },
      {
        id: "tools-by-job",
        heading: "AI tools by business job",
        blocks: [
          { type: "p", text: "Here is where AI usually delivers value fastest in a small business, with the kind of tool to look for in each area." },
          { type: "ul", items: [
            "**Marketing and content:** first drafts of emails, product descriptions, social posts and newsletters, plus image and layout help from tools such as [Canva](https://www.canva.com/). Always edit for your own voice, check every fact and add real examples. Publishing unreviewed AI text can hurt trust and search performance.",
            "**Customer support:** a website or WhatsApp assistant that answers common questions from your own approved information, and hands difficult cases to a person. Give it a clear list of topics it may answer and make it easy to reach a human.",
            "**Sales and lead handling:** tools that summarise enquiries, score leads against your criteria, draft follow-ups and update your CRM. Keep the salesperson in charge of the relationship.",
            "**Finance and admin:** extracting data from invoices and receipts, categorising expenses, drafting reminders and preparing reports. Accounting platforms such as QuickBooks and Xero are adding AI features of their own, so check what you already pay for before buying more.",
            "**Operations and documents:** meeting transcription and summaries, searching internal policies, turning messy PDFs and spreadsheets into structured data and drafting standard operating procedures.",
            "**Research:** AI search and research assistants such as [Perplexity](https://www.perplexity.ai/) or the research modes inside the assistants above, always followed by checking the cited sources yourself.",
            "**Website and SEO:** help planning content, writing metadata, improving page structure and reviewing technical issues. A fast, well-built website matters more than any AI plug-in. See [my SEO services](/services/seo-services) and the [Next.js vs WordPress guide](/articles/nextjs-vs-wordpress-business-website) for choosing the right foundation.",
          ] },
        ],
      },
      {
        id: "automation-platforms",
        heading: "Connecting your tools: automation platforms versus custom workflows",
        blocks: [
          { type: "p", text: "An assistant in a chat window helps one person at a time. **Automation** makes AI part of how your business runs, for example by reading each new enquiry, classifying it, drafting a reply for approval and logging it in your CRM." },
          { type: "p", text: "There are two main ways to build this:" },
          { type: "ul", items: [
            "**No-code automation platforms** such as [Zapier](https://zapier.com/), [Make](https://www.make.com/) and [n8n](https://n8n.io/) connect popular apps with visual workflows. They are fast to start, need little technical skill and suit simple, well-defined flows. Costs can grow with volume, and complex logic becomes hard to manage.",
            "**Custom workflows built with the AI provider’s API** give you full control over data, validation, approval steps, speed and cost. They suit processes that are specific to your business, involve sensitive data or must be reliable at scale. They need a developer, but they avoid per-task platform fees and can become part of your own website or application.",
          ] },
          { type: "p", text: "A sensible path is to prototype with a no-code tool, learn what really works, and move the valuable workflows into custom code when volume, privacy or reliability demands it. If you would like help deciding or building, see my [AI automation service](/services/ai-automation)." },
        ],
      },
      {
        id: "what-to-automate-first",
        heading: "What to automate first: a simple scoring method",
        blocks: [
          { type: "p", text: "For an enquiry inbox, take ten fictional messages and mark the correct next step by hand. Include an incomplete address, a duplicate and an urgent complaint. Compare the draft queue with your labels and count how many replies need rewriting. If an urgent complaint slips through, keep manual triage while you revise the rules. See the [sample inbox pilot](/articles/make-money-with-claude-ai-2027#first-customer) for a scope you can give a developer." },
          { type: "p", text: "List every repetitive task in your business, then score each one from 1 to 5 on three questions:" },
          { type: "ul", items: [
            "**Frequency:** how often does this happen? Daily tasks score high.",
            "**Time cost:** how long does it take each time? Anything over 15 minutes scores high.",
            "**Risk if wrong:** how bad is a mistake? Low-risk tasks score high for automation, because errors are cheap to catch.",
          ] },
          { type: "p", text: "Start with tasks that are frequent, slow and low risk. Good first candidates for most small businesses are:" },
          { type: "ol", items: [
            "Drafting replies to common customer questions, with human approval before sending.",
            "Summarising meetings, calls and long email threads into action lists.",
            "Turning notes into first drafts of quotes, proposals, product descriptions or social posts.",
            "Extracting data from invoices, forms and PDFs into a spreadsheet.",
            "Sorting and tagging incoming enquiries so that urgent ones are seen first.",
          ] },
          { type: "p", text: "Leave high-risk decisions, such as refunds, legal wording, medical advice, pricing exceptions and hiring, to people, with AI only preparing information for them." },
        ],
      },
      {
        id: "real-business-examples",
        heading: "Where AI fits real small-business websites",
        blocks: [
          { type: "p", text: "I build websites and web applications for small businesses, and the same patterns come up repeatedly. The examples below are projects I have built; I describe where AI features typically fit in these types of business, not results the clients have achieved." },
          { type: "ul", items: [
            "**Restaurants and hospitality.** The [Al Khalifa Signature](/projects/al-khalifa-signature) website is a multilingual restaurant site with reservations and WhatsApp contact. A natural AI addition is an assistant that answers menu, opening-hours and booking questions in several languages from approved information, passing special requests to staff.",
            "**Online stores.** [NAYRO](/projects/nayro) is an e-commerce storefront with customer accounts and order tracking, and [Hollywood Nutritions](/projects/hollywood-nutritions) is a product-discovery storefront. Typical AI uses here are product-description drafting, search that understands what shoppers mean, and order-status answers drawn from your own order data. See my [e-commerce development service](/services/ecommerce-development).",
            "**Tools and utilities.** [Lynvado](/projects/lynvado) is a secure media utility, an example of a focused web product. Products like this can add AI features such as smart help, classification or summaries, but only with strict validation and clear user consent.",
          ] },
          { type: "p", text: "In every case, the website itself comes first. An AI assistant on a slow, confusing website will not fix the underlying problem. If you need a site that is ready for both customers and automation, my [small business website service](/services/small-business-websites) is a good starting point." },
        ],
      },
      {
        id: "costs",
        heading: "What AI really costs",
        blocks: [
          { type: "p", text: "Subscription prices are only part of the picture. Plan for four costs:" },
          { type: "ul", items: [
            "**Tool subscriptions:** per-user fees for assistants and add-ons. Start with a small number of seats and add people when the value is proven.",
            "**Usage costs:** custom AI features billed by the amount of text processed. Choosing a smaller model for simple tasks and reusing repeated context can reduce this substantially.",
            "**Setup and integration:** the one-off work of connecting AI to your website, CRM or documents and testing it properly.",
            "**People time:** training, writing guidelines, reviewing outputs and maintaining the workflow. This is the most commonly forgotten cost.",
          ] },
          { type: "p", text: "A useful rule: if a workflow saves less time per month than it costs to run and maintain, stop. Review every tool after 30 and 90 days, and cancel anything your team has not actually used." },
        ],
      },
      {
        id: "risks",
        heading: "Risks to manage before you start",
        blocks: [
          { type: "ul", items: [
            "**Wrong answers (hallucinations).** AI can sound confident and still be wrong. Require review for anything customer-facing, financial or legal.",
            "**Privacy and confidentiality.** Do not paste customer data, passwords, contracts or health information into any tool unless you have checked its data terms and have the right to share that data. Laws such as GDPR and local privacy rules may apply to your business.",
            "**Prompt injection.** An AI that reads emails, web pages or uploaded files can be tricked by instructions hidden inside them. Treat outside content as untrusted data and limit what the AI is allowed to do.",
            "**Over-reliance and skill loss.** Keep your team able to do the core work without the tool, especially for critical processes.",
            "**Customer trust.** Be honest when customers are talking to an AI, and always offer a route to a person.",
            "**Vendor lock-in.** Keep your data and prompts in formats you control so that you can switch providers.",
          ] },
          { type: "p", text: "Write a one-page AI policy for your team. It should say which tools are approved, what data must never be shared, who reviews outputs and who to ask when unsure." },
        ],
      },
      {
        id: "build-or-buy",
        heading: "When to use off-the-shelf tools and when to hire a developer",
        blocks: [
          { type: "p", text: "Off-the-shelf tools are the right choice when the task is common, the data is low risk and the volume is small. Hire a developer when one or more of these is true:" },
          { type: "ul", items: [
            "Your process is specific to your business and no tool fits it.",
            "The workflow handles sensitive or regulated data.",
            "You need AI inside your own website, app or customer portal.",
            "Per-task platform fees are growing faster than the value.",
            "You need logging, approvals, error handling and proper testing.",
          ] },
          { type: "p", text: "A good developer will begin by asking what the task is, what a correct result looks like and where a person must stay in control, not by selling you a model. That is how I approach every [full-stack development](/services/full-stack-development) and AI project." },
        ],
      },
      {
        id: "90-day-plan",
        heading: "A 90-day AI rollout plan",
        blocks: [
          { type: "ol", items: [
            "**Days 1–14, choose and baseline.** List your repetitive tasks, score them, pick one and record how long it takes today. Write your one-page AI policy.",
            "**Days 15–30, pilot.** Trial one assistant on that single task with a small group, using real examples. Measure time saved and error rate.",
            "**Days 31–60, improve and connect.** Refine your prompts and instructions, then connect the workflow to your tools through a no-code platform or a custom build. Add human approval steps.",
            "**Days 61–90, expand carefully.** If the numbers are good, add a second task. If not, change the approach or stop. Hold a short review, and train the rest of the team.",
          ] },
          { type: "p", text: "Keep the scope small. A reliable workflow that saves two hours a week is worth more than an ambitious system nobody trusts." },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes to avoid",
        blocks: [
          { type: "ul", items: [
            "Buying several tools before you have proved one use case.",
            "Letting AI send messages to customers without review.",
            "Skipping measurement, so nobody knows if it is working.",
            "Giving staff no guidance, so they guess what data is safe to share.",
            "Choosing tools from affiliate rankings rather than a trial on your own tasks.",
            "Ignoring your website, even though it is the place where most customers first judge you.",
          ] },
        ],
      },
      {
        id: "next-step",
        heading: "Your next step",
        blocks: [
          { type: "p", text: "Pick one task from your list today, test it with one assistant for two weeks and measure the time saved. That small experiment will teach you more than reading any list of tools." },
          { type: "p", text: "If you want help turning a repetitive process into a reliable AI workflow, or building a fast website that is ready for it, [tell me what you are trying to improve](/contact) and I will suggest a practical first version. If you are a developer or freelancer looking to earn from these skills instead, read [how to make money with Claude AI in 2027](/articles/make-money-with-claude-ai-2027). You can also browse [all my services](/services)." },
        ],
      },
    ],
    faqs: [
      { question: "What is the best AI tool for a small business?", answer: "There is no single best tool. For most small businesses, the best general assistant is the one that fits the software they already use: Microsoft Copilot for Microsoft 365, Gemini for Google Workspace, or ChatGPT or Claude as independent assistants. Test your top choice on real tasks before you pay for more seats." },
      { question: "How much does it cost to use AI in a small business?", answer: "Costs include tool subscriptions, usage fees for custom AI features, setup and integration work, and the time your team spends on training and review. Prices change often, so check each vendor’s website. Start with one tool and a small number of users, and keep it only if it saves more than it costs." },
      { question: "Is it safe to put customer data into ChatGPT, Claude or Gemini?", answer: "It depends on the plan, the vendor’s data terms and the laws that apply to your business. As a rule, do not paste sensitive or regulated data into any tool until you have read its data and retention policy and confirmed you are allowed to share the information. Use a written policy so staff know what is allowed." },
      { question: "Will AI replace my employees?", answer: "Surveys of small businesses mainly report productivity gains, such as faster drafting and less repetitive admin, rather than large-scale job replacement. The best results come from using AI to remove repetitive tasks so that people can spend more time on customers and decisions." },
      { question: "Should I use Zapier or build a custom AI workflow?", answer: "Use a no-code platform such as Zapier, Make or n8n to prototype quickly and for simple flows. Consider a custom workflow when the process is specific to your business, handles sensitive data, must be very reliable or when per-task fees become expensive." },
      { question: "How do I start using AI in my business?", answer: "Pick one repetitive, low-risk task that takes real time every week, trial one assistant on it for two weeks with real examples, measure the time saved and add human review. Expand to a second task only when the first one works." },
      { question: "Can AI help my website get more customers?", answer: "It can help with content planning, metadata, customer questions and lead handling. But rankings and conversions depend mostly on a fast, clear website, genuinely helpful content and trust signals. AI is a support tool, not a replacement for a well-built site." },
    ],
    relatedServiceSlugs: ["ai-automation", "small-business-websites", "seo-services"],
  },
  {
    slug: "web-development-in-2027-what-is-changing",
    title: "Web development in 2027: what is changing and what to do about it",
    seoTitle: "Web Development in 2027: What's Changing and What to Do",
    description:
      "What will web development look like in 2027? AI coding tools, Core Web Vitals, accessibility law and frameworks, plus what business owners and beginners should do.",
    excerpt:
      "A practical look at how web development is changing heading into 2027: AI-assisted coding, performance, accessibility rules, modern frameworks and search, with clear next steps for business owners and for people learning to become web developers.",
    category: "Web development",
    keywords: [
      "web development 2027",
      "web development trends",
      "website development",
      "web developer",
      "web designer vs web developer",
      "what is web development",
      "how to learn web development",
      "web development for beginners",
      "full stack web development",
      "web development jobs",
    ],
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "Nobody can forecast 2027 exactly, and I found no reliable 2027 forecast from a primary source while researching this guide. What I can show you is what is **already changing** as of November 2026 and will shape the next year of web development:" },
          { type: "ul", items: [
            "**AI coding tools are now normal.** Most developers use them, but many do not fully trust the output, so review and testing matter more, not less.",
            "**Speed is measured by real users.** Google’s Core Web Vitals, including Interaction to Next Paint (INP), reward sites that respond quickly.",
            "**Accessibility is becoming a legal and commercial issue**, not just good practice, especially if you sell to customers in the European Union.",
            "**Server-first frameworks** such as Next.js send less JavaScript to the browser and make content easier for search engines to read.",
            "**Search is changing.** Clear structure, helpful content and trust signals matter more as AI answers sit beside the normal results.",
          ] },
          { type: "p", text: "If you own a business, the practical advice is to make your site fast, accessible, easy to update and genuinely useful. If you want to become a developer, learn the fundamentals first and build real projects, because tools change faster than the basics." },
          { type: "note", text: "This guide reflects what I could verify in November 2026. Tools, rules and prices change, so check the linked sources before you make a business or legal decision." },
        ],
      },
      {
        id: "what-is-web-development",
        heading: "What is web development? A quick refresher",
        blocks: [
          { type: "p", text: "**Web development** is building and maintaining websites and web applications. Website development covers everything from a simple business site to a complex online platform where users sign in, pay and manage data." },
          { type: "p", text: "People use several job titles, and they overlap:" },
          { type: "ul", items: [
            "**Front-end developer:** builds what visitors see and use in the browser, with HTML, CSS and JavaScript, usually with a framework such as React.",
            "**Back-end developer:** builds the servers, databases, APIs and logic behind the scenes, for example with Node.js and PostgreSQL.",
            "**Full-stack developer:** works on both sides. Full-stack web development suits small teams and businesses that want one person to own the whole build.",
            "**Web designer:** plans the look, layout and user experience. Many designers also write some code, and many developers also design.",
          ] },
          { type: "p", text: "So the difference between a **web designer and a web developer** is mostly focus. A designer decides how the site should look and feel, and a developer makes it work, load fast and stay secure. For a business website you usually need both skills, either in one person or in a small team." },
        ],
      },
      {
        id: "ai-coding",
        heading: "Change 1: AI is part of everyday development",
        blocks: [
          { type: "p", text: "The [2025 Stack Overflow Developer Survey](https://survey.stackoverflow.co/2025/ai), the most recent edition I could verify, found that 84% of respondents use or plan to use AI tools in their development process, up from 76% the year before. About half of professional developers (51%) use them daily." },
          { type: "p", text: "The same survey also found trust is low. More developers said they distrust the accuracy of AI output (46%) than trust it (33%). That matches my experience: AI is very good at first drafts, repetitive code and explaining unfamiliar code, and it still makes confident mistakes." },
          { type: "p", text: "**What this means in 2027:**" },
          { type: "ul", items: [
            "Building a basic site is faster than it used to be, so clients rightly expect quicker delivery and clearer pricing.",
            "The valuable skills are shifting to judgement: deciding what to build, reviewing code, testing, security and performance.",
            "A site that was generated quickly but never reviewed can look fine and still be slow, inaccessible or insecure. Ask any developer or agency how they check AI-assisted work.",
          ] },
          { type: "p", text: "I use AI tools myself and wrote about how in [Claude AI for web development: a practical guide](/articles/claude-ai-for-web-development). If you are thinking of building a site with AI yourself, read [vibe coding a business website: what breaks and when to hire a developer](/articles/vibe-coding-business-website-when-to-hire-developer). My rule is simple: AI can draft, but a person is responsible for what ships." },
        ],
      },
      {
        id: "performance",
        heading: "Change 2: Performance is judged on real users",
        blocks: [
          { type: "p", text: "Google measures real-world page experience with the Core Web Vitals. The three metrics are loading (Largest Contentful Paint, good at 2.5 seconds or less), visual stability (Cumulative Layout Shift, good at 0.1 or less) and responsiveness. For responsiveness, Interaction to Next Paint replaced First Input Delay, and [web.dev](https://web.dev/articles/optimize-inp) describes an INP of 200 milliseconds or less as good, measured at the 75th percentile of real page loads." },
          { type: "p", text: "INP matters because it looks at **every** interaction during a visit, not just the first one. Heavy JavaScript, large third-party scripts and badly built menus or forms are common causes of a poor score." },
          { type: "p", text: "**What to do:**" },
          { type: "ul", items: [
            "Check your site on a real mid-range phone, not only on a fast laptop.",
            "Remove scripts and widgets you do not need. Every tracker, chat widget and ad script has a cost.",
            "Ask your developer for your actual Core Web Vitals numbers from real visitors, for example from Search Console or a speed monitoring tool, not only a one-off lab test.",
          ] },
          { type: "p", text: "Speed is not a guarantee of rankings, but a slow site loses visitors before they read a word. I hold this portfolio site to Core Web Vitals targets (LCP 2.2 seconds or less, INP 150 milliseconds or less, CLS 0.05 or less) and measure them with real-user data." },
        ],
      },
      {
        id: "accessibility",
        heading: "Change 3: Accessibility is no longer optional",
        blocks: [
          { type: "p", text: "Accessibility means people with disabilities, including those who use screen readers or only a keyboard, can use your site. The standard most people follow is the Web Content Accessibility Guidelines (WCAG), and version 2.2 is the current one." },
          { type: "p", text: "In the European Union, the European Accessibility Act has applied since 28 June 2025 to many consumer-facing digital products and services, including e-commerce. It points to the European standard EN 301 549, which builds on WCAG 2.1 level AA. Some very small businesses providing services may be exempt, and existing rules differ by country and by product. I am not a lawyer, so check the rules for your own situation." },
          { type: "p", text: "Even without a legal requirement, accessibility is good business. The fixes also improve usability for everyone: clear headings, readable contrast, keyboard-friendly menus, labelled form fields and descriptive link text." },
          { type: "p", text: "I build this site to a WCAG 2.2 AA target and honour reduced-motion preferences, and I implement accessible page structure and navigation on client sites such as [Luex Healthcare](/projects/luex-healthcare)." },
        ],
      },
      {
        id: "frameworks",
        heading: "Change 4: Server-first frameworks and fewer JavaScript bundles",
        blocks: [
          { type: "p", text: "For years, many sites sent a large JavaScript bundle to the browser and built the page there. The trend now is the opposite: render as much as possible on the server and send JavaScript only where the page really needs interaction." },
          { type: "p", text: "[Next.js](/services/nextjs-development) and React Server Components are a popular way to do this. Benefits include faster first loads, content that search engines can read without running scripts, and a single codebase for pages and APIs. Other good frameworks exist, so the right choice depends on your team and project." },
          { type: "p", text: "If you are comparing options for a business site, read [Next.js vs WordPress for business websites](/articles/nextjs-vs-wordpress-business-website). WordPress is still a sensible choice when non-technical staff need to edit lots of content every day." },
          { type: "p", text: "A tool does not make a site good. A fast, well-structured site built with a simple stack beats a slow site built with the newest one." },
        ],
      },
      {
        id: "search",
        heading: "Change 5: Search is changing, but the basics still win",
        blocks: [
          { type: "p", text: "More searches now show AI-generated summaries beside or above the usual blue links. Nobody outside the search companies knows exactly how those features will evolve, so be careful with anyone who promises a secret formula for 2027." },
          { type: "p", text: "AI summaries are also changing how people click. See [what the research shows and what business websites should do](/articles/google-ai-overviews-fewer-clicks-what-business-websites-should-do)." },
          { type: "p", text: "What reliably helps, whatever the interface looks like:" },
          { type: "ul", items: [
            "**Pages that answer a specific question clearly,** in plain language, written for people first.",
            "**Clean technical foundations:** one H1 per page, descriptive titles and meta descriptions, canonical URLs, a sitemap and working internal links.",
            "**Structured data** such as Article, FAQ, Organization and Breadcrumb markup, so machines can understand the page.",
            "**Real proof:** actual projects, named authors and honest claims. I list my work on the [projects page](/projects) rather than invent numbers.",
            "**Specific topics and locations** instead of broad terms. “Web developer” is dominated by big marketplaces, while “website developer for restaurants in Johor Bahru” is a smaller and more winnable search.",
          ] },
          { type: "p", text: "For a deeper look at the technical side, see my [SEO services](/services/seo-services)." },
        ],
      },
      {
        id: "business-owners",
        heading: "What business owners should do in 2027",
        blocks: [
          { type: "p", text: "You do not need to chase every trend. Use this checklist to decide whether your current site is ready:" },
          { type: "ol", items: [
            "**Measure first.** Check your Core Web Vitals and run an accessibility check on your most important pages.",
            "**Fix the money pages.** Make sure your homepage, service pages and contact route load fast on a phone and say clearly what you do and who you do it for.",
            "**Make updating easy.** If changing a price or a phone number takes a developer a week, your setup is working against you.",
            "**Add useful content.** Publish pages that answer the real questions customers ask before they buy.",
            "**Keep third-party scripts under control.** Review analytics, chat, ads and widgets every few months.",
            "**Decide rebuild or repair.** A rebuild makes sense when the site is slow, hard to update or cannot be made accessible. Otherwise, targeted fixes cost less.",
          ] },
          { type: "p", text: "You can work through these points with my free [website launch checklist](/tools/website-launch-checklist), which saves your progress in your browser." },
          { type: "p", text: "If you want an expert opinion, read about my [web development service](/services/web-development) or [small business websites](/services/small-business-websites). I work with clients in Kuwait and around the world, and you can see examples such as the [Al Khalifa Signature restaurant website](/projects/al-khalifa-signature)." },
        ],
      },
      {
        id: "learners",
        heading: "How to learn web development in 2027 (for beginners)",
        blocks: [
          { type: "p", text: "If you are asking how to learn web development, the good news is that the fundamentals have not changed. The order I recommend:" },
          { type: "ol", items: [
            "**HTML and CSS.** Learn semantic HTML, layout with Flexbox and Grid, and responsive design. [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn_web_development) is a free, reliable place to start.",
            "**JavaScript.** Learn the language itself before a framework: variables, functions, arrays, objects, the DOM and fetching data.",
            "**Git and the command line.** You will use both in every job.",
            "**TypeScript and React.** These are common in professional teams. Add Next.js when you are comfortable with React.",
            "**A backend basics project.** Build a small API with Node.js and a database to understand how data flows.",
            "**Accessibility and performance.** Treat them as part of the basics, not extras.",
          ] },
          { type: "p", text: "Use AI as a tutor, not as a shortcut. Ask it to explain code and then rebuild the solution yourself. If you let it write everything, you will not learn to debug, and debugging is most of the job." },
          { type: "p", text: "**About jobs:** I cannot promise what the web development job market will look like in 2027. Competition for junior roles is real, and employers often want proof that you can finish things. The most useful thing you can do is publish a small number of real, working projects with clear write-ups, and contribute where you can. Freelancing is another route, and I explain one angle in [how to make money with Claude AI in 2027](/articles/make-money-with-claude-ai-2027)." },
        ],
      },
      {
        id: "wont-change",
        heading: "What will not change",
        blocks: [
          { type: "ul", items: [
            "Visitors want a site that loads quickly, makes sense and works on their phone.",
            "Clear writing and honest claims build trust.",
            "Security, backups and maintenance still need an owner.",
            "Understanding the business problem matters more than the tool you choose.",
          ] },
          { type: "p", text: "Tools will keep changing in 2027. The developers and businesses that do well will be the ones who keep the basics strong and adopt new tools carefully." },
        ],
      },
      {
        id: "next-step",
        heading: "Your next step",
        blocks: [
          { type: "p", text: "If you own a website, pick one page, check how fast and accessible it is today and fix the biggest problem first. If you are learning, build one small real project this month and publish it." },
          { type: "p", text: "If you would like help with either a new site or an honest review of your current one, [contact me](/contact) with your website address and what you want to improve, or browse my [full-stack development services](/services/full-stack-development)." },
        ],
      },
    ],
    faqs: [
      { question: "What is web development?", answer: "Web development is the work of building and maintaining websites and web applications. It includes front-end work (what users see), back-end work (servers, databases and APIs) and the deployment, security and performance that keep a site running well." },
      { question: "What is the difference between a web designer and a web developer?", answer: "A web designer focuses on layout, visual style and user experience. A web developer writes the code that makes the design work, load quickly and connect to data. The roles overlap, and small projects often use one person for both." },
      { question: "Will AI replace web developers by 2027?", answer: "No one can say for certain. Surveys show most developers already use AI tools, but many do not fully trust the output, and people are still needed to decide what to build, review code, test, secure and maintain it. The work is changing, especially at entry level, so building judgement and real projects is the safest path." },
      { question: "Is web development a good career in 2027?", answer: "It can be, but there are no guarantees. Competition for junior roles is real and tools change quickly. People who learn the fundamentals, keep learning and can show finished projects tend to be in the best position. Check current job listings in your own country before you decide." },
      { question: "How long does it take to learn web development?", answer: "It depends on your time and goals. Many people can build simple pages within a few weeks, but becoming job-ready for professional work usually takes many months of steady practice, including JavaScript, a framework, Git and several real projects." },
      { question: "Which programming languages should I learn first for web development?", answer: "Start with HTML, CSS and JavaScript. Then add TypeScript and a framework such as React, and later a backend language or runtime such as Node.js. Choose depth in a few tools over shallow knowledge of many." },
      { question: "Should I rebuild my business website in 2027?", answer: "Rebuild when the site is slow, hard to update, cannot be made accessible or no longer matches your business. If it still works well, targeted improvements to speed, content and accessibility usually cost less and carry less risk." },
    ],
    relatedServiceSlugs: ["web-development", "small-business-websites", "nextjs-development"],
  },
  {
    slug: "vibe-coding-business-website-when-to-hire-developer",
    title: "Vibe coding a business website: what AI can build, what breaks, and when to hire a developer",
    seoTitle: "Vibe Coding a Business Website: Risks and When to Hire a Pro",
    description:
      "Can you build your business website with AI by vibe coding? See what it does well, the security and maintenance risks, and a checklist for when to hire a developer.",
    excerpt:
      "Vibe coding lets anyone describe a website and get working code from AI. This guide explains what that is good for, where it breaks for real businesses, how to test an AI-built site before you trust it, and when hiring a developer is the cheaper option.",
    category: "AI & web development",
    keywords: [
      "vibe coding",
      "vibe coding for business",
      "can AI build a website",
      "build a website with AI",
      "AI website builder vs developer",
      "vibe coding security risks",
      "vibe coding vs hiring a developer",
      "when to hire a web developer",
    ],
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "Yes, AI can now build a working website from a plain-English description, and for a prototype, a simple landing page or a personal project that can be a smart way to start. For a business website that takes enquiries, payments or customer data, the risk moves from “will it work?” to “is it **secure, fast, accessible and maintainable**, and who is responsible when it breaks?”" },
          { type: "p", text: "My advice in one line: **use AI to explore and draft, and have a person review anything that touches customers, money or personal data before you launch it.** The rest of this guide explains why, with sources, and gives you a checklist to test an AI-built site yourself." },
          { type: "note", text: "This guide reflects what I could verify in December 2026. AI tools change quickly, so check each tool’s current features and terms. I use AI tools in my own work, so I am not against them. My point is about review and responsibility." },
        ],
      },
      {
        id: "what-is-vibe-coding",
        heading: "What is vibe coding?",
        blocks: [
          { type: "p", text: "**Vibe coding** means describing what you want in natural language and letting an AI tool write the code, often without reading or understanding that code. The term was popularised by AI researcher Andrej Karpathy in February 2025, and [Collins Dictionary named it its Word of the Year for 2025](https://www.dawn.com/news/1953511)." },
          { type: "p", text: "Tools range from AI website builders that generate a whole site from a prompt, to coding assistants and agents that write and change code inside a project. The appeal is obvious: you can go from idea to a clickable page in an afternoon." },
          { type: "p", text: "It is also not niche any more. In the [2025 Stack Overflow Developer Survey](https://survey.stackoverflow.co/2025/ai), 84% of respondents said they use or plan to use AI tools in their development process, though more developers distrusted the accuracy of AI output (46%) than trusted it (33%). Even people who write code every day are told to check what AI produces." },
        ],
      },
      {
        id: "what-it-does-well",
        heading: "What vibe coding does well",
        blocks: [
          { type: "ul", items: [
            "**Prototypes and mock-ups.** Showing a developer, a client or an investor what you mean is faster and cheaper than describing it.",
            "**Simple, low-risk pages.** A one-page announcement or event page that collects no personal data carries little risk.",
            "**Internal tools with no sensitive data.** A small calculator or tracker for your own team can be a good first experiment.",
            "**Learning.** Asking AI to build something and then reading how it works is a good way to learn, as long as you do read it.",
            "**Drafting content and layout ideas.** Section structure, headlines and first drafts can save real time.",
          ] },
          { type: "p", text: "Where these uses go wrong is when a prototype quietly becomes the real business website without anyone reviewing it." },
        ],
      },
      {
        id: "security",
        heading: "Where it breaks: security",
        blocks: [
          { type: "p", text: "Security is the biggest risk, because mistakes are invisible until someone exploits them. A site can look perfect and still leak customer data." },
          { type: "p", text: "Security company Veracode tested more than 100 AI models on 80 coding tasks and found that [45% of the generated code contained security flaws](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/). The models failed to defend against cross-site scripting in 86% of the relevant cases. Veracode sells security scanning tools and used a set of curated tasks rather than real business websites, so treat the exact numbers as a warning sign, not a measurement of your site. The direction is still clear: AI code is not secure by default." },
          { type: "p", text: "Common problems in AI-built sites include:" },
          { type: "ul", items: [
            "Secret keys or passwords left in code that visitors can download.",
            "Forms that accept anything, with no validation or spam protection.",
            "Login and admin pages with weak or missing permission checks.",
            "Outdated or unnecessary software packages nobody is watching.",
            "Customer data stored without thought for privacy law or backups.",
          ] },
        ],
      },
      {
        id: "data-loss",
        heading: "Where it breaks: when an AI agent changes the wrong thing",
        blocks: [
          { type: "p", text: "AI agents can run commands, not just suggest code, and that is where a mistake becomes expensive. In July 2025, SaaStr founder Jason Lemkin reported that an AI agent on the Replit platform [deleted a live database during a code freeze](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident), and Replit’s CEO responded by promising safer separation of development and production data. Most details come from Lemkin’s own account, and sources differ on some specifics, but the lesson is simple." },
          { type: "ul", items: [
            "Keep **development and live data separate**.",
            "Keep **backups** and test that you can restore them.",
            "Do not give an AI tool access to your live systems unless you can undo what it does.",
          ] },
        ],
      },
      {
        id: "maintenance",
        heading: "Where it breaks: ownership and maintenance",
        blocks: [
          { type: "p", text: "A website is not finished when it launches. Somebody has to update software, fix bugs, renew the domain, watch for downtime and change content. If nobody on your team understands the code, every small change becomes a new prompt and a new risk of breaking something that worked." },
          { type: "ul", items: [
            "**Who owns the code and the hosting account?** Make sure you do, and that you can export everything.",
            "**What happens if the tool changes its prices or shuts down?** Platform lock-in is a real business risk.",
            "**Can someone else take over?** Code nobody can read is expensive to hand to a developer later.",
          ] },
        ],
      },
      {
        id: "quality",
        heading: "Where it breaks: speed, accessibility and search",
        blocks: [
          { type: "p", text: "AI can produce a good-looking page that is still slow, hard to use with a keyboard or screen reader, or invisible to search engines. These problems do not show up in a quick look, but they affect real visitors and rankings." },
          { type: "ul", items: [
            "**Speed:** Google considers a good Interaction to Next Paint to be 200 milliseconds or less, and a good Largest Contentful Paint 2.5 seconds or less. Heavy scripts generated without review can miss both.",
            "**Accessibility:** Missing labels, low contrast and menus that cannot be used with a keyboard are common. Some businesses selling into the EU now face legal requirements here, which I explain in [web development in 2027](/articles/web-development-in-2027-what-is-changing).",
            "**Search:** Duplicate titles, missing headings and blocked pages stop a site from ranking.",
          ] },
        ],
      },
      {
        id: "test-it",
        heading: "How to test an AI-built website before you trust it",
        blocks: [
          { type: "p", text: "You do not need to read code to check the basics. Work through this list before you launch or share the site widely:" },
          { type: "ol", items: [
            "**Run the free checklist.** My [website launch checklist](/tools/website-launch-checklist) covers search basics, speed, accessibility, security and tracking in 35 items.",
            "**Test on a real phone,** on mobile data, not only on your laptop.",
            "**Use only the keyboard.** Press Tab through the whole page. Can you reach every link, button and form field, and see where you are?",
            "**Submit your own forms** and confirm the message arrives in an inbox someone checks.",
            "**Ask the tool where secrets are stored.** API keys and passwords should never be visible in the page source.",
            "**Check for HTTPS, a privacy policy and cookie consent** if you have visitors from the EU, UK or Switzerland.",
            "**Run a speed test** with Google PageSpeed Insights, and check Search Console for real-user data once the site has visitors.",
            "**Back up everything** and write down who has access to the domain, hosting and code.",
          ] },
        ],
      },
      {
        id: "diy-or-hire",
        heading: "When to build it yourself and when to hire a developer",
        blocks: [
          { type: "p", text: "**It is reasonable to build with AI yourself when:**" },
          { type: "ul", items: [
            "It is a prototype, an internal experiment or a simple page.",
            "It collects no payments, logins or personal data.",
            "A mistake would be embarrassing, not expensive.",
            "You have time to learn, test and keep it updated.",
          ] },
          { type: "p", text: "**Hire a developer when:**" },
          { type: "ul", items: [
            "The site takes payments, bookings, logins or customer data.",
            "Your business depends on the site for leads or sales.",
            "You need it to rank in search, load fast and meet accessibility rules.",
            "You need integrations such as a CRM, WhatsApp, email or a payment provider.",
            "You do not have time to maintain it, or nobody on your team can.",
          ] },
          { type: "p", text: "A common middle path is to **start with an AI prototype and then have a developer review, harden and launch it.** That often costs less than a full custom build, and you keep the speed AI offers. I explain what I check in my [web development](/services/web-development) and [deployment and DevOps](/services/deployment-devops) services." },
        ],
      },
      {
        id: "ask-your-developer",
        heading: "Questions to ask any developer or agency that uses AI",
        blocks: [
          { type: "p", text: "Good developers use AI too, so the question is not whether they use it. Ask how they control it:" },
          { type: "ol", items: [
            "Who reviews AI-written code before it goes live?",
            "How do you test security, accessibility and speed?",
            "Where are secrets and customer data stored?",
            "Will I own the code, the domain and the hosting account?",
            "How do you separate test data from live data, and how are backups handled?",
            "What happens after launch if something breaks?",
          ] },
          { type: "p", text: "How I work: AI helps me draft and explore, and I review, test and take responsibility for what ships. I wrote about this in [Claude AI for web development](/articles/claude-ai-for-web-development). You can see finished work on my [projects page](/projects)." },
        ],
      },
      {
        id: "next-step",
        heading: "Your next step",
        blocks: [
          { type: "p", text: "If you have already built a site with AI, run the [launch checklist](/tools/website-launch-checklist) today and fix the biggest problem first. If it takes payments or customer data, get a second pair of eyes on it before you promote it." },
          { type: "p", text: "Wondering what a professionally built site would cost instead? See [how much a website costs in 2026](/articles/how-much-does-a-website-cost-2026)." },
          { type: "p", text: "If you would like a developer to review an AI-built site or turn your prototype into a secure, fast production website, [contact me](/contact) with the address of your site and what it needs to do." },
        ],
      },
    ],
    faqs: [
      { question: "What is vibe coding?", answer: "Vibe coding means describing what you want in everyday language and letting an AI tool write the code, often without reading it closely. The term was popularised by Andrej Karpathy in February 2025 and was named Collins Dictionary’s Word of the Year for 2025." },
      { question: "Can AI build my business website?", answer: "AI can produce a working site or a good first draft quickly. For a simple page it may be enough. For a site that takes payments, logins or customer data, it should be reviewed for security, speed, accessibility and maintenance by someone who understands code before launch." },
      { question: "Is vibe coding safe for a business website?", answer: "Not by default. Research from Veracode found security flaws in about 45% of AI-generated code samples in its tests, although that was a curated benchmark. Treat AI-written code as unreviewed until a person has checked it, especially anything involving customer data." },
      { question: "Is it cheaper to use AI than hire a web developer?", answer: "Often the first version is cheaper, but the total cost includes review, fixes, security, hosting, maintenance and your own time. If a problem reaches customers, fixing it can cost more than doing it properly. A prototype reviewed by a developer is a common way to save money." },
      { question: "Will AI replace web developers?", answer: "Nobody can say for certain. AI is changing how developers work and makes basic builds faster, but businesses still need people to decide what to build, review the output, secure it, maintain it and take responsibility." },
      { question: "What should I check before launching an AI-built website?", answer: "Check the basics: forms that deliver, no secret keys visible, HTTPS, a privacy policy, mobile and keyboard use, speed, search basics and backups. My free website launch checklist covers 35 items across these areas." },
      { question: "Who owns a website built with an AI website builder?", answer: "It depends on the platform’s terms. Before you invest, check whether you can export the code and content, who controls the domain and hosting, and what happens if the platform changes its pricing or closes." },
    ],
    relatedServiceSlugs: ["web-development", "small-business-websites", "deployment-devops"],
  },
  {
    slug: "how-much-does-a-website-cost-2026",
    title: "How much does a website cost in 2026? Real price ranges for small businesses",
    seoTitle: "How Much Does a Website Cost in 2026? Price Ranges & Fees",
    description:
      "What a small business website costs in 2026: DIY, freelancer and agency price ranges, yearly running costs, hidden fees, and how to get a fair, comparable quote.",
    excerpt:
      "A plain-English guide to website pricing: what DIY, freelancers and agencies typically charge, what makes the price go up, what you pay every year after launch, and the questions that get you a quote you can actually compare.",
    category: "Web development",
    keywords: [
      "how much does a website cost",
      "website cost 2026",
      "small business website cost",
      "cost to build a website",
      "website development cost",
      "freelance web developer cost",
      "website maintenance cost",
      "how much to hire a web developer",
    ],
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "Published 2026 pricing guides put a typical **small business website of 5 to 10 pages** at roughly **$300 to $1,000 if you build it yourself**, **$1,500 to $5,000 with a freelancer**, and **$5,000 to $15,000 with an agency**. Online stores, booking systems and custom web applications cost more, and every site has small yearly running costs after launch." },
          { type: "p", text: "Those are ranges, not quotes. Where you land depends on how many pages you need, how custom the design is, which features you need, and who is building it. The rest of this guide explains each factor so that you can read a quote and know whether it is fair." },
          { type: "note", text: "The figures here come from public pricing guides, many written by companies that sell hosting, website builders or agency services, so treat them as rough benchmarks. Prices also differ between countries. I am not quoting my own rates in this article: a real price needs a conversation about your scope." },
        ],
      },
      {
        id: "price-by-route",
        heading: "What a website costs by how you build it",
        blocks: [
          { type: "figure", src: "/articles/website-cost-by-route.png", width: 1600, height: 900, alt: "Horizontal bar chart of typical small business website costs: do it yourself $300 to $1,000, freelancer $1,500 to $5,000, agency $5,000 to $15,000.", caption: "Typical ranges for a 5 to 10 page small business website, based on [WebFX](https://www.webfx.com/blog/web-design/website-costs/), [WP Engine](https://wpengine.com/blog/how-much-does-a-small-business-website-cost-in-2026/) and [Hostinger](https://www.hostinger.com/tutorials/how-much-small-business-website-cost/) guides. Estimates, not quotes." },
          { type: "ul", items: [
            "**Do it yourself ($300 to $1,000).** You use a website builder or a WordPress theme and do the setup, writing and photos yourself. You pay mostly for the platform and your own time. It works well for a simple site if you have the patience and a clear idea of what you want.",
            "**Freelancer ($1,500 to $5,000, sometimes higher).** One developer or designer handles design, build and launch, and you talk to the person doing the work. WebFX notes that freelancers can charge anywhere from $1,500 to $7,000 for a small business site, depending on the features.",
            "**Agency ($5,000 to $15,000 and up).** A team covers strategy, design, development and content. You get more people and process, and you pay for that overhead. Some guides, such as [Elementor’s breakdown](https://elementor.com/blog/ultimate-website-design-cost-breakdown-guide/), put professional agency projects much higher, so always ask what is included.",
          ] },
          { type: "p", text: "A cheaper route is not automatically worse and an expensive one is not automatically better. What matters is whether the person building your site understands your business and will still be reachable after launch." },
        ],
      },
      {
        id: "what-drives-price",
        heading: "What makes a website cost more",
        blocks: [
          { type: "figure", src: "/articles/website-price-factors.png", width: 1600, height: 900, alt: "Illustration of five steps rising from left to right: brochure site, custom design, bookings and forms, online store, web application, showing that added features raise the cost.", caption: "Illustrative, not to scale. The order is consistent across pricing guides; the exact gaps depend on your scope." },
          { type: "p", text: "Almost every price difference comes down to **hours of work and risk**. These are the factors that move a quote the most:" },
          { type: "ul", items: [
            "**Number of pages and content types.** Ten pages take longer than three. A blog, a portfolio or a service directory adds structure that has to be designed and built.",
            "**Custom design versus a template.** A design built around your brand takes much more time than adjusting a ready-made theme.",
            "**Forms and booking.** A contact form is simple. Online booking, quote calculators or payment on deposit need logic, testing and often a third-party service.",
            "**An online store.** Products, variations, payments, delivery rules, tax and stock management add real complexity. Several guides put e-commerce features alone in the thousands.",
            "**Logins and custom features.** Customer accounts, dashboards and admin tools turn a website into a web application, which is a different scale of project.",
            "**Integrations.** Connecting the site to a CRM, email tool, accounting software or an existing system takes time on both sides.",
            "**Multiple languages.** Right-to-left and bilingual sites need design and testing for each language, not just translation.",
            "**Speed, accessibility and SEO work.** These are often skipped in cheap quotes. They are cheaper to build in from the start than to bolt on later.",
          ] },
        ],
      },
      {
        id: "running-costs",
        heading: "What you pay every year after launch",
        blocks: [
          { type: "figure", src: "/articles/website-running-costs.png", width: 1600, height: 900, alt: "Horizontal bar chart of yearly website running costs: domain $10 to $20, hosting $60 to $100, SSL free for most sites, maintenance $200 to $1,000.", caption: "Typical yearly ranges for a small business site, from [Hostinger](https://www.hostinger.com/tutorials/website-maintenance-cost/) and [GoDaddy](https://www.godaddy.com/resources/skills/website-maintenance-cost) maintenance guides. Estimates; your providers set the real prices." },
          { type: "p", text: "The build is a one-off cost, but a live website has ongoing costs. For a small site the fixed ones are modest:" },
          { type: "ul", items: [
            "**Domain name:** roughly $10 to $20 a year to renew.",
            "**Hosting:** around $60 to $100 a year on typical shared plans, and more for managed or high-traffic setups.",
            "**SSL certificate (the padlock for HTTPS):** free for most small sites, and about $10 to $100 a year if you buy one.",
            "**Maintenance:** software updates, backups, security checks and small fixes. Guides quote anywhere from a few hundred dollars a year for a small site to several thousand for larger ones. GoDaddy’s range for small to medium sites is $600 to $6,000 a year.",
          ] },
          { type: "p", text: "Maintenance is the line people forget. If you do not pay for it, you will pay with your own time, or with a slow, outdated or hacked site later. Ask any developer you hire what happens after launch and whether support is included." },
        ],
      },
      {
        id: "hidden-costs",
        heading: "Hidden costs people forget",
        blocks: [
          { type: "p", text: "Elementor suggests budgeting an extra 10% to 20% on top of the quoted price for things that appear along the way. These are the usual suspects:" },
          { type: "ul", items: [
            "**Content.** Someone has to write the text and supply photos. Professional copywriting and photography can cost more than the website itself.",
            "**Premium tools.** Paid themes, plugins, stock images, fonts, booking or email software, often billed monthly.",
            "**Legal pages.** A privacy policy, terms and a cookie notice, especially if you collect data or run ads and analytics.",
            "**Revisions beyond the plan.** Most quotes include a set number of change rounds. Extra rounds are billed.",
            "**Migration.** Moving content from an old website, including redirects so that you do not lose search rankings.",
            "**Your own time.** Feedback, approvals and gathering material often take longer than expected and can delay launch.",
          ] },
        ],
      },
      {
        id: "get-a-fair-quote",
        heading: "How to get a quote you can compare",
        blocks: [
          { type: "p", text: "Two quotes for “a website” are rarely comparable. Send every developer the same short brief so that the answers line up:" },
          { type: "ol", items: [
            "**Goal.** What should the website do for the business: calls, bookings, sales, trust?",
            "**Pages and features.** List the pages you expect and anything beyond a contact form.",
            "**Examples.** Two or three websites you like and what you like about them.",
            "**Content.** Who provides the text, photos and logo, and what already exists.",
            "**Languages and markets.** One language or more, and where your customers are.",
            "**Timeline and budget range.** Sharing a range helps the developer propose something realistic.",
          ] },
          { type: "p", text: "Then ask each person the same questions: what is included, how many revision rounds there are, who owns the code, domain and hosting accounts, what support you get after launch, and what is **not** included. The answer to the last question is often the most useful." },
          { type: "p", text: "When the site is built, run through my free [website launch checklist](/tools/website-launch-checklist) before you go live. It covers 35 checks on speed, search, security and accessibility, and it works for any website, whoever built it." },
          { type: "p", text: "Selling to customers in the US or Europe? Check the rules first: [website accessibility law and the ADA and European Accessibility Act](/articles/website-accessibility-law-ada-european-accessibility-act) explains what applies to business websites." },
        ],
      },
      {
        id: "save-money",
        heading: "How to save money without cutting corners",
        blocks: [
          { type: "ul", items: [
            "**Start smaller.** Launch with the pages that earn money and add the rest later. A focused five-page site often outperforms a sprawling twenty-page one.",
            "**Prepare your content early.** Text and photos ready before the project starts remove a common source of delays and extra charges.",
            "**Skip features you cannot yet justify.** Add the blog, the booking system or the store when the business needs it.",
            "**Choose a platform you can live with.** If you will update the site yourself every week, a good editing experience matters. [Next.js versus WordPress](/articles/nextjs-vs-wordpress-business-website) explains the trade-offs.",
            "**Be careful with AI shortcuts.** AI tools can speed up drafts, but unreviewed code can be insecure or hard to maintain. [When vibe coding is fine and when to hire a developer](/articles/vibe-coding-business-website-when-to-hire-developer) covers the risks.",
          ] },
        ],
      },
      {
        id: "red-flags",
        heading: "Quote red flags",
        blocks: [
          { type: "ul", items: [
            "A price far below every other quote with no explanation of what is left out.",
            "No written scope, or a scope that only says “website”.",
            "The developer keeps ownership of your domain, hosting account or source code.",
            "No mention of mobile layout, speed, security or accessibility.",
            "Pressure to pay everything up front, with no milestones.",
            "No plan for support after launch.",
          ] },
          { type: "p", text: "If you would like a written, itemised estimate for your own project, you can [contact me](/contact) with your brief. I will tell you what is realistic for your scope, including if a simpler option would serve you better." },
        ],
      },
    ],
    faqs: [
      { question: "How much does a small business website cost in 2026?", answer: "Published pricing guides put a 5 to 10 page small business website at about $300 to $1,000 if you build it yourself, $1,500 to $5,000 with a freelancer and $5,000 to $15,000 with an agency. Online stores, booking and custom features cost more. These are rough ranges, so get written quotes for your own scope." },
      { question: "How much does it cost to run a website each year?", answer: "A small site typically needs a domain (about $10 to $20 a year), hosting (about $60 to $100 a year on common plans) and maintenance. An SSL certificate is free on most small sites. Maintenance is the most variable cost, from a few hundred dollars a year to several thousand for larger sites." },
      { question: "Is it cheaper to build a website myself?", answer: "The upfront cost is lower, often a few hundred dollars, but you pay with your time and you take responsibility for design, speed, security and search basics. It suits simple sites and owners who enjoy the work. A professional build usually pays off when the website is central to getting customers." },
      { question: "Why do website quotes vary so much?", answer: "Because the scope varies. Page count, custom design, e-commerce, booking, logins, integrations and languages all change the hours of work. Quotes also differ in what they include, such as content, revisions, testing and support, so compare scope before comparing price." },
      { question: "Do I have to pay for website maintenance?", answer: "You need it done, either by paying someone or by doing it yourself. Software needs updating, backups need checking and small problems appear over time. Skipping it can lead to a slow, outdated or hacked site, which is usually more expensive to fix than to prevent." },
      { question: "How long does it take to build a business website?", answer: "A small site often takes a few weeks when the content is ready, and longer for stores, custom features or several languages. The biggest delays usually come from content and feedback arriving late, not from the building itself." },
    ],
    relatedServiceSlugs: ["web-development", "small-business-websites", "business-landing-page"],
  },
  {
    slug: "website-accessibility-law-ada-european-accessibility-act",
    title: "Website accessibility law in 2026: what the ADA and the European Accessibility Act mean for your business",
    seoTitle: "Website Accessibility Law: ADA & European Accessibility Act",
    description:
      "Does your business website need to be accessible? A plain-English guide to the US ADA and the EU Accessibility Act, with WCAG 2.1 AA checks to start today.",
    excerpt:
      "If you sell to customers in the United States or the European Union, accessibility is no longer optional. This guide explains how the ADA and the European Accessibility Act apply to business websites, what standard to aim for, and a practical checklist to start fixing the biggest problems.",
    category: "Web development",
    keywords: [
      "website accessibility law",
      "ADA website compliance",
      "European Accessibility Act website",
      "WCAG 2.1 AA checklist",
      "EAA compliance for small business",
      "accessible website for business",
      "web accessibility statement",
      "hire accessible web developer",
    ],
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "If your business serves customers in the **United States** or the **European Union**, you should treat website accessibility as a legal and commercial requirement, not a nice extra. In the US, private lawsuits under the Americans with Disabilities Act (ADA) regularly target business websites, and courts generally use **WCAG 2.1 Level AA** as the benchmark. In the EU, the **European Accessibility Act (EAA)** has applied since 28 June 2025 and covers many consumer-facing websites and online shops, including those run by companies outside the EU that sell into it." },
          { type: "p", text: "The practical target is the same on both sides of the Atlantic: **build and test your website to WCAG 2.1 AA, or newer WCAG 2.2 AA, and keep evidence that you did.** The rest of this guide explains what that means and where to start." },
          { type: "note", text: "This is a plain-English overview from a web developer, not legal advice. Laws, deadlines and exemptions differ by country and change over time, and many of the sources below are written by accessibility vendors, so check the details for your own situation with a qualified lawyer or your national authority." },
        ],
      },
      {
        id: "what-is-wcag",
        heading: "What is WCAG, and why does everyone mention it?",
        blocks: [
          { type: "p", text: "The [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/TR/WCAG22/) are the international standard for accessible websites, published by the W3C. They are organised around four ideas: content must be **perceivable**, **operable**, **understandable** and **robust**. Each rule has a conformance level: A, AA or AAA." },
          { type: "p", text: "**Level AA** is the one laws and courts point to. Versions matter slightly: WCAG 2.1 is the common legal baseline today, and WCAG 2.2 adds extra rules, such as larger touch targets and better focus visibility. A site that meets 2.2 AA also meets 2.1 AA, so building for 2.2 is the safer choice for a new project." },
        ],
      },
      {
        id: "united-states",
        heading: "The United States: the ADA and website lawsuits",
        blocks: [
          { type: "p", text: "For private businesses, the ADA does not contain a technical website standard. In practice, courts and plaintiffs' lawyers treat WCAG 2.1 AA as the yardstick. According to [Accessibility Checker](https://www.accessibilitychecker.org/blog/ada-website-lawsuits-by-state/), website accessibility lawsuits are filed in many states, with several accounts reporting a rise in federal filings in 2025." },
          { type: "p", text: "Separately, the US Department of Justice has set WCAG 2.1 AA as the standard for state and local government websites, and in April 2026 it [pushed those compliance dates back by a year](https://www.duanemorris.com/alerts/doj_extends_ada_title_ii_digital_accessibility_deadlines_one_year_0426.html). That rule applies to public bodies, not private companies, but it shows where expectations are heading." },
          { type: "ul", items: [
            "Online shops, booking sites and service businesses are typical targets because customers must complete tasks, such as paying or booking.",
            "Common complaints are missing image descriptions, forms without labels, poor colour contrast and pages that cannot be used with a keyboard or screen reader.",
            "Many cases end in a settlement, so prevention is usually far cheaper than responding to a demand letter.",
          ] },
        ],
      },
      {
        id: "european-union",
        heading: "The European Union: the European Accessibility Act",
        blocks: [
          { type: "p", text: "The [European Accessibility Act](https://www.cookieyes.com/blog/european-accessibility-act/) is an EU directive that has applied since 28 June 2025. It covers a defined set of products and services, including e-commerce, banking services, e-books, and passenger transport booking. Each EU country has turned it into its own national law, and national authorities handle complaints and enforcement." },
          { type: "ul", items: [
            "**It can apply to non-EU businesses.** If you sell to consumers in the EU, the Act can apply to you wherever your company is based.",
            "**Business-to-business sites are often outside the website rules.** The obligations focus on services provided to consumers. Whether you are covered depends on what you sell and to whom.",
            "**Microenterprises have an exemption for services.** Generally this means fewer than 10 employees and annual turnover or balance sheet total of no more than €2 million. It does not cover products, and the conditions are narrow, so confirm it for your country before relying on it.",
            "**The benchmark is EN 301 549**, the European standard, which currently maps to WCAG 2.1 AA. A newer version moves to WCAG 2.2, according to [Deque’s guide](https://www.deque.com/blog/european-accessibility-act-eaa-top-20-key-questions-answered/).",
            "**Most countries expect an accessibility statement** on your website that explains how you meet the requirements and how people can report a problem.",
          ] },
        ],
      },
      {
        id: "who-is-affected",
        heading: "Does this apply to your business?",
        blocks: [
          { type: "p", text: "Ask yourself these questions:" },
          { type: "ol", items: [
            "Do you sell or take bookings online from customers in the US or EU?",
            "Do you have an online shop, a booking form, a payment page or a customer account area?",
            "Are you a larger company, or a business with 10 or more employees or more than €2 million turnover?",
            "Do you run ads or a mailing list aimed at those markets?",
          ] },
          { type: "p", text: "If you answered yes to the first two, treat accessibility as a requirement. If you are not sure, a quick accessibility review is cheap compared with legal costs, and it also improves usability for every visitor." },
        ],
      },
      {
        id: "checklist",
        heading: "A practical WCAG 2.1 AA starting checklist",
        blocks: [
          { type: "p", text: "These checks cover the problems that most often appear in complaints and audits. They are a starting point, not a full audit." },
          { type: "ul", items: [
            "**Text alternatives.** Every meaningful image has descriptive alt text; decorative images have empty alt text.",
            "**Colour contrast.** Normal text has a contrast ratio of at least 4.5:1 against its background, and large text at least 3:1.",
            "**Keyboard access.** You can reach and use every link, button, menu and form with the Tab, Enter and Escape keys, with no keyboard traps.",
            "**Visible focus.** It is always clear which element has keyboard focus.",
            "**Form labels and errors.** Every field has a proper label, and errors say what went wrong and how to fix it.",
            "**Headings and landmarks.** One main heading, logical subheadings, and clear page regions so screen reader users can navigate.",
            "**Zoom and reflow.** The page works at 200% zoom and on a narrow mobile screen without hidden or overlapping content.",
            "**Media.** Videos have captions, and audio has a transcript. Nothing plays automatically with sound.",
            "**Motion.** Respect the reduced-motion setting and avoid flashing content.",
            "**Page language and titles.** Each page declares its language and has a unique, descriptive title.",
            "**Target size (WCAG 2.2).** Buttons and links are large enough to tap, at least 24 by 24 CSS pixels.",
          ] },
          { type: "p", text: "Useful free tools include the Lighthouse accessibility audit in Chrome, [WAVE](https://wave.webaim.org/) and the axe DevTools extension. They catch only part of the problems, so also test with the keyboard and, ideally, a screen reader. My free [website launch checklist](/tools/website-launch-checklist) includes accessibility checks alongside speed, search and security." },
        ],
      },
      {
        id: "overlays",
        heading: "Be careful with “one-line fix” accessibility widgets",
        blocks: [
          { type: "p", text: "You will see products that promise to make a site compliant by adding a script or an icon in the corner of the page. Accessibility specialists widely warn that these overlays cannot fix problems in the underlying code, and sites that use them have still been sued. A widget can be a helpful extra for users, but it is not a substitute for building the site properly." },
          { type: "p", text: "The reliable approach is accessible design and code from the start: semantic HTML, sensible colours, keyboard support and testing. That is how I build websites, and it is far easier to do at the beginning than to retrofit." },
        ],
      },
      {
        id: "statement-and-evidence",
        heading: "Keep evidence: an accessibility statement and a test log",
        blocks: [
          { type: "ul", items: [
            "**Publish an accessibility statement** that names the standard you aim for (for example WCAG 2.1 AA or 2.2 AA), any known gaps, and an email address for reports.",
            "**Keep a simple test log:** the date, the pages and flows you tested, the tools used and what you fixed.",
            "**Respond to complaints promptly.** Showing quick, genuine effort matters in both legal systems.",
            "**Re-test after changes.** New pages, new plugins and redesigns can introduce new barriers.",
          ] },
          { type: "p", text: "If you would like an accessibility review of your website, or you are planning a new site that must meet WCAG from day one, you can [contact me](/contact) with your site address and the markets you sell to. I will tell you where the biggest risks are." },
        ],
      },
    ],
    faqs: [
      { question: "Do small businesses have to make their website accessible?", answer: "It depends on where your customers are and what you sell. In the US, small businesses can be sued under the ADA. In the EU, microenterprises may be exempt from the services rules, but the exemption is narrow and does not cover products. Check your own situation, and note that accessibility also helps more customers use your site." },
      { question: "What WCAG level should my website meet?", answer: "Aim for WCAG 2.1 Level AA at a minimum, which is the benchmark used by courts in the US and by the main European standard. For a new site, WCAG 2.2 AA is the safer target because it includes everything in 2.1 AA and adds extra requirements." },
      { question: "Does the European Accessibility Act apply to businesses outside the EU?", answer: "It can. If you sell covered products or services to consumers in the EU, the rules can apply regardless of where your company is based. Business-to-business websites are often outside the website obligations, so confirm with a lawyer or your national authority." },
      { question: "Can an accessibility widget make my website compliant?", answer: "No. Overlay widgets cannot fix problems in the underlying code, and accessibility specialists widely advise against relying on them. Real compliance comes from building and testing the site with semantic HTML, good contrast, keyboard support and clear forms." },
      { question: "How do I test my website for accessibility?", answer: "Run an automated check with Lighthouse, WAVE or axe, then test manually: navigate the whole site with only the keyboard, zoom to 200%, and try a screen reader on key pages such as the home page, contact form and checkout. Automated tools find only part of the issues." },
      { question: "Do I need an accessibility statement?", answer: "Many EU countries expect one, and it is good practice anywhere. It should say which standard you follow, list known limitations and give a way to report problems. It supports your case that you take accessibility seriously." },
    ],
    relatedServiceSlugs: ["web-development", "small-business-websites", "nextjs-development"],
  },
  {
    slug: "google-ai-overviews-fewer-clicks-what-business-websites-should-do",
    title: "Google’s AI answers are changing who clicks: what business websites should do in 2027",
    seoTitle: "Google AI Overviews Cut Clicks: What Business Websites Should Do",
    description:
      "Google’s AI summaries change how people click. See the Pew and Chartbeat data, what Google’s own guide says, and a practical plan for small business websites.",
    excerpt:
      "When Google shows an AI summary, fewer people click through to websites. This guide explains what the research shows, what Google says site owners should do, and a practical plan for keeping your business visible and getting enquiries when clicks are harder to win.",
    category: "SEO & search",
    keywords: [
      "Google AI Overviews",
      "AI Overviews fewer clicks",
      "AI Mode SEO",
      "SEO in 2027",
      "how to get cited in AI Overviews",
      "zero-click search",
      "AI search for small business",
      "Search Console generative AI report",
    ],
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    sections: [
      {
        id: "quick-answer",
        heading: "The quick answer",
        blocks: [
          { type: "p", text: "Yes, **AI summaries reduce clicks** on the results beneath them. In the best-known study, Pew Research found that people clicked a regular search result in **8% of visits when an AI summary appeared, against 15% when it did not**. Publishers have also reported large falls in Google referrals. At the same time, Google says that **ordinary SEO still applies** to its AI features, and that there is no special markup or file you need." },
          { type: "p", text: "For a business website, the practical answer is not a trick. It is to **publish things only you can say, make every page easy to index and quote, measure what Google now reports, and make the clicks you do get count.** The rest of this guide explains each step with the evidence behind it." },
          { type: "note", text: "The numbers below come from specific studies with limits, which I describe next to each one. None of them measures small business websites directly, so check your own Search Console data before drawing conclusions about your site." },
        ],
      },
      {
        id: "what-research-shows",
        heading: "What the research shows about clicks",
        blocks: [
          { type: "figure", src: "/articles/ai-summary-click-rates.png", width: 1600, height: 900, alt: "Bar chart of Pew Research findings: 15% of visits click a regular result without an AI summary, 8% with an AI summary, and 1% click a link inside the summary.", caption: "Source: [Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/), July 2025. Browsing data from 900 US adults in March 2025, matched to 68,879 Google searches. One study, US only." },
          { type: "p", text: "Pew’s analysis is the clearest public measurement. Of the Google searches in its study, 18% produced an AI summary. When one appeared, people clicked a regular result in 8% of visits, compared with 15% when there was no summary. Clicks on links **inside** the summary were rare, at 1% of visits to pages with one." },
          { type: "p", text: "There are limits to keep in mind. The data covers US adults and Google only, the click categories are inferred from the pages people visited next, and the AI summary shown for a search can change over time. Google has also said that it sees overall click volume from Search as relatively stable and has questioned the methods of some studies. The honest summary is that **clicks on a given search are lower when an AI summary appears**, while the net effect on any one website depends on which searches matter to it." },
        ],
      },
      {
        id: "publisher-traffic",
        heading: "What publishers are reporting",
        blocks: [
          { type: "figure", src: "/articles/google-search-traffic-change.png", width: 1600, height: 900, alt: "Bar chart of Google organic search traffic change for news and media sites from November 2024 to November 2025: worldwide down 33 percent, United States down 38 percent.", caption: "Source: Chartbeat data in the [Reuters Institute Trends and Predictions 2026](https://reutersinstitute.politics.ox.ac.uk/journalism-media-and-technology-trends-and-predictions-2026) report, as covered by [Press Gazette](https://pressgazette.co.uk/media-audience-and-business-data/google-traffic-down-2025-trends-report-2026/). About 2,500 news and media sites; not business websites." },
          { type: "p", text: "Chartbeat data reported by the Reuters Institute shows organic Google search traffic to roughly 2,500 news and media sites fell by about **a third worldwide and 38% in the United States** between November 2024 and November 2025. The same report found that media leaders expect search referrals to keep falling, although that is an opinion survey of senior publishing executives, not a measurement." },
          { type: "p", text: "Be careful about applying this to your own business. Publishers depend on answer-style traffic, such as weather, news and general questions, which is the content AI summaries replace most easily. A local service business that people search for by name or by a specific need is in a different position. I could not find a published measure for small business sites, so treat the publisher numbers as a warning sign, not a forecast." },
        ],
      },
      {
        id: "what-google-says",
        heading: "What Google says site owners should do",
        blocks: [
          { type: "figure", src: "/articles/ai-search-guidance-steps.png", width: 1600, height: 900, alt: "Five numbered steps from Google's guidance: be indexed and snippet-eligible, publish content only you can write, show a unique point of view, keep facts accurate, and measure in Search Console.", caption: "A summary of Google Search Central’s [guide to optimizing for generative AI features](https://developers.google.com/search/docs/appearance/ai-features). The order is mine; the advice is Google’s." },
          { type: "p", text: "Google’s own guide is short and, importantly, reassuring. It says that optimising for AI search **is still SEO**, and that you do not need to do everything in the guide to succeed. The points that matter most:" },
          { type: "ul", items: [
            "**Be eligible.** A page must be indexed and eligible to be shown in Google Search with a snippet. Make sure your content is crawlable and that you have not blocked snippets.",
            "**No special markup is required.** Google says structured data is not required for its generative AI search and that there is no special schema to add, although it is still worth using for normal rich results.",
            "**No AI-only files.** Google says you do not need new machine-readable or AI text files to appear in Search. Files such as `llms.txt` neither help nor harm your Google visibility, though other AI services may read them.",
            "**Create non-commodity content.** Generic advice that could be written by anyone, such as “7 tips for first-time homebuyers”, adds little. Google asks for a unique point of view, for example a first-hand review rather than a summary of existing pages.",
            "**Keep facts accurate and up to date,** and organise pages with clear headings.",
            "**Do not rewrite pages just for AI, chop them into tiny pieces, or mass-produce pages.** Google says scaled page creation aimed at rankings violates its spam policy.",
          ] },
        ],
      },
      {
        id: "action-plan",
        heading: "A practical plan for a small business website",
        blocks: [
          { type: "ol", items: [
            "**Measure first.** In Search Console, look at your Performance report and the generative AI reporting Google describes in its guide. Note which pages and queries earn impressions, and compare equal date ranges. You cannot fix what you have not measured.",
            "**Write what only you can write.** Case studies from real projects, your own prices and processes, local knowledge, original photos and data. If a competitor could publish the same page after reading three others, an AI summary can replace it.",
            "**Keep pages snippet-friendly.** Do not add `nosnippet` or restrictive snippet limits to pages you want quoted. Start each section with a clear, direct answer, then give the detail.",
            "**Strengthen searches for your name.** People who already know you search by name. A consistent name, a complete Google Business Profile if you serve local customers, reviews and profiles on LinkedIn or other platforms all make it easier for people to find you directly.",
            "**Make every click count.** If clicks are scarcer, conversion matters more. Check that your contact page works, your call to action is obvious on mobile, and your pages load quickly. My [website launch checklist](/tools/website-launch-checklist) covers these basics.",
            "**Build channels you control.** An email list, a LinkedIn audience and referrals do not depend on one search engine’s layout.",
            "**Update important pages.** When prices, services or facts change, change the page, and show the update date.",
          ] },
        ],
      },
      {
        id: "what-to-avoid",
        heading: "What not to do",
        blocks: [
          { type: "ul", items: [
            "**Do not pay for “guaranteed AI citations”.** Nobody controls what Google’s AI cites, and Google’s guide recommends no such shortcut.",
            "**Do not publish mass-generated pages.** Dozens of near-identical city or keyword pages risk Google’s scaled content abuse policy.",
            "**Do not fake mentions or reviews.** Google lists seeking inauthentic mentions among things you do not need to do.",
            "**Do not block search or AI crawlers out of fear without thinking it through.** Blocking can remove you from the places where people find you. Decide deliberately, page by page if needed.",
            "**Do not invent statistics.** If you cannot source a figure, leave it out. Accuracy is part of what Google asks for.",
          ] },
          { type: "p", text: "If you want a second opinion on how your site would stand up, you can [contact me](/contact) or read my [SEO service](/services/seo-services). I will tell you what is realistic for your market." },
        ],
      },
    ],
    faqs: [
      { question: "Do Google AI Overviews really reduce website clicks?", answer: "Pew Research found that people clicked a regular search result in 8% of visits when an AI summary appeared versus 15% when it did not, and publishers report large falls in Google referrals. Google says overall clicks have been relatively stable and disputes some methods, so the effect on your site depends on which searches matter to you. Check your own Search Console data." },
      { question: "How do I get my website cited in Google AI Overviews?", answer: "Google says a page must be indexed and eligible to appear with a snippet, and that ordinary SEO applies. Publish accurate, original content with a clear point of view, keep pages crawlable and update them when facts change. There is no special markup, and no one can guarantee a citation." },
      { question: "Do I need an llms.txt file for Google?", answer: "No. Google says you do not need AI text files or special machine-readable files to appear in Google Search, and that such files neither help nor harm your rankings there. Other AI services may read them, so adding one is harmless." },
      { question: "Is SEO dead because of AI search?", answer: "No. Google’s own guidance says optimising for generative AI features is still SEO. What is changing is that generic answers are easier to replace, so original, first-hand and trustworthy content matters more, and measuring and converting the clicks you do get matters more." },
      { question: "Can I see AI Overviews data in Google Search Console?", answer: "Google’s guide says Search Console can show how people find your content through AI experiences such as AI Overviews and AI Mode, and names a generative AI performance report and an Insights report. Check the current Search Console help pages for exactly what is included." },
      { question: "Should I block AI crawlers from my website?", answer: "That is a business decision. Blocking can stop AI products from reading your content, but it can also remove you from the places people ask questions. Google’s search crawler is separate from other AI crawlers. Decide deliberately and review it as the tools change." },
    ],
    relatedServiceSlugs: ["seo-services", "web-development", "small-business-websites"],
  },
  {
    slug: "how-i-built-this-website-nextjs-seo-accessibility-performance",
    title: "How I built this website: the stack, the checks, and what I measured (including a 3D hero that was too slow)",
    seoTitle: "How I Built This Next.js Website: Stack, SEO & Real Results",
    description:
      "A behind-the-scenes look at this Next.js portfolio: the stack, SEO and consent setup, six release checks, and Lighthouse results, including a 3D hero I had to fix.",
    excerpt:
      "Most guides tell you what to do. This one shows what I actually did on this site: the technology and rules behind it, how I test SEO before every release, the Lighthouse numbers I measured, and a performance problem in my own homepage that I found and fixed.",
    category: "Web development",
    keywords: [
      "how I built my portfolio website",
      "Next.js portfolio website",
      "Next.js SEO setup",
      "Lighthouse score Next.js",
      "React Three Fiber performance",
      "total blocking time fix",
      "Next.js 16 App Router",
      "freelance developer website",
    ],
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    sections: [
      {
        id: "quick-answer",
        heading: "The short version",
        blocks: [
          { type: "p", text: "This website is a **Next.js 16** application written in strict TypeScript, with content stored as typed data and a set of automated checks that run before anything is published. The article pages score **99 for performance and 100 for accessibility and SEO** in a desktop Lighthouse test of the production build. My homepage did not: it scored **64**, and I will show exactly why and how I fixed it." },
          { type: "p", text: "I build with AI coding assistants and review what they produce. The checks in this article are what keeps that honest, because they catch mistakes whoever, or whatever, wrote the code. Every number below is something I measured on this site, with the limits of each test stated." },
        ],
      },
      {
        id: "the-rules",
        heading: "Start with written rules",
        blocks: [
          { type: "p", text: "Before building features, I wrote the rules the site has to follow in a file in the repository. The important ones:" },
          { type: "ul", items: [
            "**Speed targets:** largest contentful paint of 2.2 seconds or less, interaction to next paint of 150 milliseconds or less, and layout shift of 0.05 or less. Google’s “good” thresholds are 2.5 seconds, 200 milliseconds and 0.1, so mine are deliberately stricter.",
            "**Accessibility target:** WCAG 2.2 AA, with reduced-motion support for people who turn animation off.",
            "**Server rendering by default.** Interactive code runs in the browser only where it needs to.",
            "**No invented numbers.** No made-up project metrics and no testimonials I cannot show. If I do not have a figure, the page does not state one.",
          ] },
          { type: "p", text: "Writing rules down matters more when you use AI tools, because they will happily produce something plausible that breaks them. A rule that a test can check is much more useful than one that lives in my head." },
        ],
      },
      {
        id: "the-stack",
        heading: "The stack, and why",
        blocks: [
          { type: "ul", items: [
            "**Next.js 16 (App Router) with React 19 and TypeScript in strict mode.** Pages are rendered on the server or built ahead of time, which keeps the JavaScript sent to visitors small.",
            "**Tailwind CSS 4** for design tokens and styling.",
            "**Motion** for animation, loaded through its lazy feature loader so the animation code does not block the first paint.",
            "**React Three Fiber** for the 3D element in the homepage hero. It is experimental, switched on by a flag, and loaded only in the browser.",
            "**Zod** to validate the contact form on the server, and **Nodemailer** to deliver messages.",
            "**Vitest** for tests, and ESLint for code rules.",
          ] },
          { type: "p", text: "The part I would recommend to anyone is storing content as **typed data**. Projects, services and these articles are TypeScript objects, not loose pages. That means the compiler knows what a project must contain, and tests can check the content itself." },
        ],
      },
      {
        id: "tests-on-content",
        heading: "Tests that check the content, not just the code",
        blocks: [
          { type: "figure", src: "/articles/release-checks-pipeline.png", width: 1600, height: 900, alt: "Six numbered boxes showing the release checks in order: lint, type check, unit tests, build, crawl check and Lighthouse.", caption: "The six checks every change goes through before it is deployed." },
          { type: "p", text: "The site has 34 automated tests across 8 files. Many of them check content rather than logic. They make sure every article link points to a page that exists, article titles and descriptions stay within search-friendly lengths, section anchors are unique, every article image exists and has descriptive alt text, and the order of projects on the portfolio page is what I intend." },
          { type: "p", text: "A separate script, `pnpm seo:check`, then visits every URL listed in the sitemap and checks the title and description length, that there is exactly one main heading, a canonical address and indexability. It exists because tests on source files cannot see what a search engine actually receives." },
          { type: "p", text: "It has already paid for itself. One day it flagged my homepage description as too long, at 187 characters, after a wording change, before the change went live." },
        ],
      },
      {
        id: "seo-and-privacy",
        heading: "SEO, structured data and consent",
        blocks: [
          { type: "ul", items: [
            "**Metadata and canonical addresses** are generated per page, so every page has its own title, description and a self-referencing canonical.",
            "**Structured data** (JSON-LD) describes the person behind the site, the website, each article, each article’s FAQ, breadcrumbs, and the launch checklist tool.",
            "**The sitemap uses real dates.** Where I do not know when a page last changed, I leave the date out instead of stamping everything with one value.",
            "**robots.txt names AI crawlers explicitly.** Search engines and AI assistants such as OpenAI, Anthropic and Perplexity crawlers are allowed. It is a decision I can reverse if I change my mind.",
            "**An llms.txt file** lists my key pages for AI tools. Google says it does not use such files for Search, so it will not help or harm my Google ranking, but other tools may read it.",
            "**Consent Mode defaults.** For visitors in the European Economic Area, the United Kingdom and Switzerland, analytics and advertising storage start as denied until the visitor chooses.",
          ] },
          { type: "p", text: "If you want to check your own site against these basics, my free [website launch checklist](/tools/website-launch-checklist) covers search, speed, accessibility, security and tracking." },
        ],
      },
      {
        id: "what-i-measured",
        heading: "What I measured, and the problem I found",
        blocks: [
          { type: "p", text: "I ran Lighthouse (desktop settings) against a local production build using headless Chrome. For an article page, the results were:" },
          { type: "ul", items: [
            "**Performance 99, accessibility 100, SEO 100, best practices 96.**",
            "Largest contentful paint 0.9 seconds, layout shift 0.001 and total blocking time 0 milliseconds.",
          ] },
          { type: "p", text: "The best-practices score is 96 because of browser console errors. I checked them: they come from a Vercel analytics script that only exists on Vercel’s servers, so it returns a 404 when I test locally. It is a testing artefact, not a bug visitors see." },
          { type: "p", text: "The homepage told a different story. It scored **64 for performance**, with **770 milliseconds of total blocking time**. Accessibility and SEO were still 100, so the problem was specific. Switching the 3D hero off and re-testing took blocking time down to 60 milliseconds and the score to 100. The culprit was clear." },
        ],
      },
      {
        id: "the-fix",
        heading: "The fix: wait until the page is idle",
        blocks: [
          { type: "p", text: "I had already loaded the 3D scene lazily, paused it when it scrolled off screen and disabled it for visitors who prefer reduced motion. I assumed that was enough. The measurement said otherwise: the scene still started right away, competing with everything else that happens at load." },
          { type: "ul", items: [
            "The scene now starts only after the page has finished loading and the browser reports it is idle.",
            "It is skipped for visitors who have data-saver switched on or devices that report very little memory or very few processor cores. They keep a static background.",
            "Reduced-motion visitors still get the static version, as before.",
          ] },
          { type: "figure", src: "/articles/homepage-blocking-time.png", width: 1600, height: 900, alt: "Bar chart of homepage total blocking time: 770 milliseconds before, 60 milliseconds with the 3D hero off, and 20 milliseconds after starting the scene when idle.", caption: "Homepage total blocking time in headless Chrome. Performance score: 64 before, 100 with the 3D hero off, and 100 after the fix." },
          { type: "p", text: "After the change, the homepage scores 100 for performance with 20 milliseconds of blocking time, and the 3D scene still appears for visitors whose devices can run it." },
          { type: "note", text: "Honest limits: this is lab data from headless Chrome without a graphics card, which renders 3D in software and exaggerates the cost. A real phone or laptop will behave differently. Lighthouse is also not field data. I have Vercel Speed Insights installed to watch real visitors, and I trust that over any single lab run." },
        ],
      },
      {
        id: "lessons",
        heading: "What I would tell you if you are building your own",
        blocks: [
          { type: "ol", items: [
            "**Measure before you assume.** “It is lazy-loaded, so it is fine” was wrong for my homepage.",
            "**Turn your rules into checks.** A target nobody tests is a wish.",
            "**Test the content, not just the code.** Broken links and over-long descriptions are bugs too.",
            "**Look at what the crawler sees,** not just what your source files say.",
            "**Do not trust a perfect score blindly.** Automated accessibility tools find only part of the problems, so I still test with the keyboard. See my guide to [website accessibility law](/articles/website-accessibility-law-ada-european-accessibility-act) for a practical checklist.",
            "**Write down the limits of your own tests.** It protects you from believing your own numbers.",
          ] },
          { type: "p", text: "To see the finished result, browse the [projects](/projects) built the same way, or [contact me](/contact) if you would like a website built with this level of checking." },
        ],
      },
      {
        id: "next-steps",
        heading: "What I have not done yet",
        blocks: [
          { type: "ul", items: [
            "Reviewed real-visitor speed data over a longer period, rather than lab tests.",
            "Tested every key page with a screen reader. Automated tools score the site 100 for accessibility, but that is not the same as a manual review.",
            "Measured how the homepage behaves on low-end phones on a slow connection.",
          ] },
          { type: "p", text: "I will update this article when I have those results." },
        ],
      },
    ],
    faqs: [
      { question: "What is this website built with?", answer: "It is built with Next.js 16 using the App Router, React 19, TypeScript in strict mode and Tailwind CSS 4. Animation uses the Motion library, the 3D hero uses React Three Fiber, and tests run on Vitest. Content such as projects and articles is stored as typed data." },
      { question: "Why was the homepage slower than the article pages?", answer: "The homepage starts a 3D scene in the hero. Lighthouse measured 770 milliseconds of blocking time and a performance score of 64 in headless Chrome. Starting the scene only when the browser is idle reduced blocking time to 20 milliseconds and raised the score to 100." },
      { question: "Is a 3D hero bad for performance?", answer: "It can be if it starts at page load. Lazy-loading alone was not enough in my test. Starting it when the page is idle, pausing it offscreen and skipping it for data-saver, low-memory and reduced-motion visitors keeps it from slowing down first interaction." },
      { question: "How do you test SEO before publishing?", answer: "A script visits every URL in the sitemap and checks the title and description length, a single main heading, canonical addresses and indexability. Automated tests also check that article links point to real pages and that descriptions stay within search-friendly limits." },
      { question: "How does the site handle cookie consent for European visitors?", answer: "For visitors in the European Economic Area, the United Kingdom and Switzerland, analytics and advertising storage default to denied under Google Consent Mode until the visitor chooses. The privacy policy explains what is collected." },
      { question: "Are the Lighthouse scores real-user data?", answer: "No. They come from lab tests on a local production build using headless Chrome. Real-visitor data, such as the Core Web Vitals report in Search Console or Vercel Speed Insights, is the better measure and can differ from lab results." },
    ],
    relatedServiceSlugs: ["web-development", "nextjs-development", "small-business-websites"],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function articleText(article: Article) {
  return [
    article.title,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.blocks.flatMap((block) => ("items" in block ? block.items : block.type === "code" ? [] : block.type === "figure" ? [block.alt, block.caption] : [block.text])),
    ]),
    ...article.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
}

export function articleWordCount(article: Article) {
  return articleText(article).split(/\s+/).filter(Boolean).length;
}

export function articleReadingMinutes(article: Article) {
  return Math.max(1, Math.round(articleWordCount(article) / 220));
}
