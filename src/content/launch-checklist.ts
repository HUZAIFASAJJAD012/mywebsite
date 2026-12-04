export type ChecklistItem = { id: string; text: string; why: string };
export type ChecklistGroup = { id: string; title: string; summary: string; items: ChecklistItem[] };

/** Targets come from Google's published Core Web Vitals thresholds (web.dev) and WCAG 2.2. */
export const launchChecklist: ChecklistGroup[] = [
  {
    id: "content-seo",
    title: "Content and search basics",
    summary: "What search engines and visitors see first.",
    items: [
      { id: "seo-title", text: "Every page has its own title that says what the page is about", why: "The title is the main link in search results. Keep it short enough to avoid being cut off, roughly 60 characters." },
      { id: "seo-description", text: "Every page has a unique meta description", why: "It does not change rankings directly, but a clear description can improve clicks from search." },
      { id: "seo-h1", text: "Each page has exactly one H1 that matches the page topic", why: "A single clear heading helps visitors and crawlers understand the page." },
      { id: "seo-canonical", text: "Canonical URLs are set, and www and non-www redirect to one version", why: "This prevents duplicate versions of the same page from competing with each other." },
      { id: "seo-sitemap", text: "sitemap.xml exists and is submitted in Google Search Console and Bing Webmaster Tools", why: "A sitemap helps search engines discover new pages faster." },
      { id: "seo-robots", text: "robots.txt does not block important pages, scripts or styles", why: "Blocking pages by mistake is a common cause of a site not appearing in search." },
      { id: "seo-alt", text: "Meaningful images have alt text, and decorative images have empty alt text", why: "Alt text helps screen-reader users and explains images to search engines." },
      { id: "seo-404", text: "A helpful 404 page exists, and old URLs redirect to their new pages", why: "Redirects keep visitors and existing search rankings when URLs change." },
    ],
  },
  {
    id: "performance",
    title: "Speed and performance",
    summary: "Measured with real-user data where possible, not only a one-off test.",
    items: [
      { id: "perf-lcp", text: "Largest Contentful Paint is 2.5 seconds or less on mobile", why: "This is Google's threshold for a good loading experience, measured at the 75th percentile of visits." },
      { id: "perf-inp", text: "Interaction to Next Paint is 200 milliseconds or less", why: "INP measures how quickly the page responds to taps, clicks and key presses throughout a visit." },
      { id: "perf-cls", text: "Cumulative Layout Shift is 0.1 or less", why: "Content that jumps while loading causes mis-taps. Reserve space for images, embeds and ads." },
      { id: "perf-images", text: "Images are compressed, correctly sized and use a modern format where possible", why: "Images are often the heaviest part of a page." },
      { id: "perf-scripts", text: "Third-party scripts (chat, ads, trackers, widgets) are reviewed and only the necessary ones load", why: "Every external script adds download and processing time and can hurt INP." },
      { id: "perf-fonts", text: "Fonts are limited to what you use and load without hiding text", why: "Too many font files slow the first view and can cause layout shifts." },
    ],
  },
  {
    id: "accessibility",
    title: "Accessibility",
    summary: "Targets WCAG 2.2 level AA, the current version of the guidelines.",
    items: [
      { id: "a11y-keyboard", text: "The whole site can be used with a keyboard only, including menus and forms", why: "Many people cannot use a mouse. Try it yourself with the Tab key." },
      { id: "a11y-focus", text: "The keyboard focus outline is always visible", why: "Without it, keyboard users cannot see where they are on the page." },
      { id: "a11y-contrast", text: "Text has enough contrast with its background (at least 4.5:1 for normal text)", why: "Low contrast text is hard to read for many people, especially on phones in sunlight." },
      { id: "a11y-labels", text: "Every form field has a visible label and clear error messages", why: "Placeholders alone disappear when typing and are not read reliably by assistive technology." },
      { id: "a11y-motion", text: "Animations are reduced or turned off when the visitor asks for reduced motion", why: "Large movement can cause discomfort or dizziness for some people." },
      { id: "a11y-zoom", text: "The page still works when zoomed to 200% and on a narrow phone screen", why: "Text should reflow without hiding content or forcing sideways scrolling." },
    ],
  },
  {
    id: "security-privacy",
    title: "Security and privacy",
    summary: "Basic protections every business site needs before launch.",
    items: [
      { id: "sec-https", text: "The whole site uses HTTPS and HTTP redirects to HTTPS", why: "Browsers warn visitors about insecure pages, and HTTPS is a basic trust signal." },
      { id: "sec-headers", text: "Security headers such as X-Content-Type-Options and Referrer-Policy are set", why: "They reduce the impact of common browser-based attacks at almost no cost." },
      { id: "sec-privacy", text: "A privacy policy explains what you collect, why, and how people can contact you", why: "It is often required by law and by advertising and analytics providers." },
      { id: "sec-consent", text: "Cookie consent is in place where the law requires it (for example the EU, UK and Switzerland)", why: "Check the rules for the countries your visitors come from." },
      { id: "sec-forms", text: "Contact forms have spam protection, and messages reach a monitored inbox", why: "A form that silently fails costs you real enquiries." },
      { id: "sec-backups", text: "Backups and a way to restore the site exist, and dependencies are kept updated", why: "Outdated software is a common way sites are compromised." },
    ],
  },
  {
    id: "tracking",
    title: "Measurement",
    summary: "So you can tell whether the site is working.",
    items: [
      { id: "track-analytics", text: "Analytics is installed and you have seen a test visit appear in real time", why: "Many sites are launched with tracking that never worked." },
      { id: "track-gsc", text: "The site is verified in Google Search Console", why: "It shows which searches bring visitors and reports indexing and page experience problems." },
      { id: "track-conversions", text: "Your main goals are tracked, such as contact clicks, calls or form submissions", why: "Traffic alone does not show whether the site brings business." },
      { id: "track-uptime", text: "Uptime monitoring alerts you if the site goes down", why: "You should hear about an outage before your customers do." },
    ],
  },
  {
    id: "launch-tests",
    title: "Final checks before launch",
    summary: "The last pass on a real device.",
    items: [
      { id: "test-phone", text: "You have tested the key pages on a real phone, not only a desktop browser", why: "Most visits are on mobile, and desktop tools miss real-world problems." },
      { id: "test-links", text: "All links, buttons, phone numbers, emails and WhatsApp links work", why: "Broken contact links are the most expensive mistake on a business site." },
      { id: "test-share", text: "The favicon and social sharing image appear when the link is shared", why: "This is how your site looks when someone shares it in a chat or on social media." },
      { id: "test-details", text: "Business name, address, prices and opening hours are correct everywhere", why: "Inconsistent details reduce trust and confuse search engines." },
      { id: "test-browsers", text: "The site works in the latest Chrome, Safari, Firefox and Edge", why: "Layout and form behaviour can differ between browsers." },
    ],
  },
];

export const launchChecklistItemCount = launchChecklist.reduce((total, group) => total + group.items.length, 0);
