export interface CaseStudySource {
  label: string;
  url: string;
}

export interface CaseStudy {
  id: string;
  short: string;
  category: string;
  headline: string;
  summaryTitle: string;
  painLabel?: string;
  pain: string;
  summary: string;
  takeaway: string;
  before?: string;
  after: string;
  unit: string;
  metricNote: string;
  workflow: string;
  reportedOutcome: string;
  firstTest: string;
  evidence: string;
  caveat: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  imageSource: string;
  pilotUseCase: string;
  sources: CaseStudySource[];
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'phone-leads', short: 'Phone leads', category: 'Fitness · incoming leads',
    headline: 'A missed call can still become a lead.', summaryTitle: 'More time on the floor.',
    pain: 'Calls go unanswered when staff are busy with members, and follow-up can stall.',
    summary: 'A 20-location fitness group wanted managers available to members, trainers, and front-desk staff instead of being pulled into missed-call follow-up.',
    takeaway: 'Answer faster and follow up consistently. Track tours and joins—not calls answered.',
    before: '150–200', after: '>1,000', unit: '/ month', metricNote: 'Reported phone-generated leads; the later vendor page describes the figures as monthly.',
    workflow: 'An AI phone agent answered inbound calls with location-specific information. Follow-up expanded across text, email, and outbound calls as the team refined messaging.',
    reportedOutcome: 'The operator interview reports phone leads rising from 150–200 to more than 1,000. The interview itself does not state the measurement period.',
    firstTest: 'Track answered calls, qualified leads, tours booked, joins, and staff time returned.',
    evidence: 'Operator interview + vendor case page · B',
    caveat: 'Reported figures; no independent audit. The interview and later case page differ in how clearly they define the period.',
    image: 'https://images.unsplash.com/photo-1716057394779-31f8589f0f7d?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative gym floor with rows of strength machines', imageCredit: 'Emin Mamedov / Unsplash',
    imageSource: 'https://unsplash.com/photos/a-gym-with-a-lot-of-machines-in-it-4uWjLPbz6Sw', pilotUseCase: 'Sales inquiry',
    sources: [
      { label: 'Operator interview', url: 'https://www.youtube.com/watch?v=sT8MgM2njVE' },
      { label: 'Case details', url: 'https://replify.ai/case-studies/golds-gym-idaho-ai-sales-case-study' },
    ],
  },
  {
    id: 'sales-time', short: 'Sales time', category: 'Solo sales · prospect-to-proposal',
    headline: 'A human kept the call. AI took the paperwork.', summaryTitle: 'Automate the prep. Keep the call human.',
    pain: 'Leads take too much time to research, personalize, and follow up.',
    summary: 'A solo sales operator described spending most of the lead cycle on research, outreach, notes, proposals, and follow-up while keeping discovery calls human.',
    takeaway: 'Cut prep time, but protect reply quality and deal outcomes.',
    before: '~10 h', after: '~5 min', unit: '/ lead', metricNote: 'Poster-reported sales preparation time.',
    workflow: 'AI researched and qualified prospects, personalized outreach, transcribed calls, drafted proposals from notes and templates, and scheduled follow-ups. The operator reviewed proposals and handled discovery calls.',
    reportedOutcome: 'The author reports moving from nearly 10 hours to about 5 minutes of work per lead, 250+ qualified leads per week, and a 20–40% response rate. The author also promotes software built from the workflow.',
    firstTest: 'Measure prep time, replies, booked calls, edits, and closes; review claims and pricing.',
    evidence: 'Sales author self-report · C',
    caveat: 'Promotional, unverified self-report. “Same number of closed deals” is asserted but no baseline, timeframe, or records are supplied.',
    image: 'https://images.unsplash.com/photo-1616587895732-f87efbef341a?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative salesperson working at a laptop', imageCredit: 'Unsplash contributor',
    imageSource: 'https://unsplash.com/photos/woman-in-white-long-sleeve-shirt-using-black-laptop-computer-2xIYrhMexG8', pilotUseCase: 'Sales inquiry',
    sources: [{ label: 'Original post', url: 'https://www.reddit.com/r/GrowthHacking/comments/1u9ypu9/my_sales_process_is_80_automated_by_ai_it_saves/' }],
  },
  {
    id: 'support', short: 'Support', category: 'Ecommerce · customer support',
    headline: 'Routine questions stopped waiting in the queue.', summaryTitle: 'Answer repeat questions; route exceptions.',
    pain: 'A lean support team is buried in repeat order, return, and sizing questions.',
    summary: 'A retailer was described as handling roughly 500 orders a day with a two-person support team receiving 200+ tickets daily. Many requests repeated: order status, returns, and sizing.',
    takeaway: 'Clear routine questions faster; route exceptions to people.',
    before: '6 h', after: '3 min', unit: 'response time', metricNote: 'Reported median or typical response time; the exact definition is not given.',
    workflow: 'An AI workflow classified incoming tickets, drafted personalized responses from approved information, and routed difficult cases to a person with context attached.',
    reportedOutcome: 'The poster reports 80% of tickets handled automatically, customer satisfaction up 18%, and one support employee moved to a growth role. They also report an $8,000 build and about $200/month hosting.',
    firstTest: 'Measure safe resolutions, response time, CSAT, escalation accuracy, and cost per ticket.',
    evidence: 'Service-provider self-report · C',
    caveat: 'A single client case posted by the builder; no client confirmation or underlying support dashboard is linked. “CSAT +18%” is not defined as percent or percentage points.',
    image: 'https://images.unsplash.com/vector-1785461493469-c5863818ae0a?fm=jpg&w=1800&q=85',
    imageAlt: 'Brand-neutral illustration of a customer-support agent with headset and laptop', imageCredit: 'Unsplash illustration',
    imageSource: 'https://unsplash.com/illustrations/customer-service-agent-with-headset-and-laptop-wRTv1ujglGU', pilotUseCase: 'Support request',
    sources: [{ label: 'Original post', url: 'https://www.reddit.com/r/smallbusiness/comments/1r8xzqu/we_automated_80_of_a_clients_support_tickets/' }],
  },
  {
    id: 'publishing', short: 'SEO content', category: 'Publishing · affiliate site',
    headline: 'More publishing was only part of the turnaround.', summaryTitle: 'Faster output still needs useful content.',
    pain: 'Publishing is slow, but more AI articles alone may not improve trust, traffic, or revenue.',
    summary: 'A publisher revived an older affiliate site that had been left unattended. The author reports publishing 490 AI-assisted articles in three months, but the site already had a substantial backlink history.',
    takeaway: 'Draft faster; preserve subject expertise, usefulness, and review.',
    before: '$217', after: '$2,836', unit: '/ month', metricNote: 'Reported site revenue across nine months.',
    workflow: 'The operator planned and published assisted articles, while also changing conversion optimization and author/expertise signals. The account does not isolate the effect of AI writing from those other workstreams.',
    reportedOutcome: 'The author reports monthly revenue rising from $217 to $2,836 over nine months and organic visits rising from 9,394 to 31,972. The source also says RPM rose during CRO work.',
    firstTest: 'Track indexed pages, qualified organic traffic, conversions, and revenue—not article count.',
    evidence: 'Publisher self-report · C',
    caveat: 'The site had 500+ referring domains; CRO and expertise changes were concurrent. Revenue growth cannot be attributed to AI publishing alone.',
    image: 'https://images.unsplash.com/photo-1644030691460-5b7f81f111c1?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative open notebook, pen, glasses, and coffee', imageCredit: 'Unsplash contributor',
    imageSource: 'https://unsplash.com/photos/a-notebook-with-a-pen-glasses-and-a-cup-of-coffee-M7DAgIEBQL8', pilotUseCase: 'Other workflow',
    sources: [{ label: 'Original post', url: 'https://www.reddit.com/r/DigitalMarketing/comments/16fwzya/case_study_ai_content_site_from_217m_to_2836m_in/' }],
  },
  {
    id: 'product-images', short: 'Product images', category: 'Fashion · product launch',
    headline: 'AI imagery lowered the reported launch bill.', summaryTitle: 'More product imagery at a lower reported cost.',
    pain: 'Professional product shoots can be costly and slow when you need images for a large launch.',
    summary: 'The founder used AI-generated product photos for a large catalog launch, with manual corrections and conventional photography for selected items.',
    takeaway: 'Generate more product imagery, then verify every detail and marketplace rule.',
    after: '$417', unit: 'reported AI-related image cost', metricNote: 'Traditional photo quotes were $27,500; a quote is not documented spend or savings.',
    workflow: 'The post describes testing multiple tools, then using image-control workflows to keep product images consistent. A photographer was still hired for some products, and outputs were manually adjusted.',
    reportedOutcome: 'The author reports $417 in AI-related image costs compared with $27,500 in traditional quotes. The post conflicts on whether the launch covered 100 or 150 SKUs and whether the traditional timeline was three or four months.',
    firstTest: 'Review image accuracy and policy fit; measure cost per approved listing and returns.',
    evidence: 'Founder post self-report · C',
    caveat: 'The post contains conflicting SKU and timeline figures; the $27,500 is a quote, not a documented payment. Validate before quoting publicly.',
    image: 'https://images.unsplash.com/photo-1779907391045-002a6cafefa2?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative hands adjusting a shirt on a mannequin', imageCredit: 'Md Ishak Rahman / Unsplash',
    imageSource: 'https://unsplash.com/photos/hands-adjusting-a-blue-plaid-shirt-on-a-mannequin-GYfKi-ismUc', pilotUseCase: 'Other workflow',
    sources: [{ label: 'Original post', url: 'https://www.reddit.com/r/Entrepreneur/comments/1q66fin/bootstrapped_a_fashion_brand_to_50kmonth_how_ai/' }],
  },
  {
    id: 'engineering', short: 'Engineering', category: 'Software · delivery workflow',
    headline: 'The team redesigned work around agent throughput.', summaryTitle: 'More delivery capacity—with quality guardrails.',
    pain: 'Specs, coding, review, QA, and releases can bottleneck even a capable engineering team.',
    summary: 'A small team redesigned specs, implementation, review, and QA around specialized agents and smaller accepted tickets.',
    takeaway: 'Ship more only if quality, rework, and customer outcomes hold.',
    after: '10×', unit: 'output by ticket complexity', metricNote: 'The CTO also reports 25× deployment frequency; two-person vs ten-person teams over three months.',
    workflow: 'Specs became lightweight design documents and tickets; agents handled implementation and style checks; engineers focused on system design; a QA agent checked acceptance criteria on staging after merges.',
    reportedOutcome: 'The CTO reports output at 10× by ticket complexity and deployment frequency at 25×. The talk says the two-engineer group shipped about five times a day while the ten-person group shipped once every five days.',
    firstTest: 'Track cycle time, escaped defects, rework, and customer impact—not output alone.',
    evidence: 'Named CTO conference talk · B',
    caveat: 'A reported three-month comparison, not an independently audited experiment. Team size and work mix differ; output is not revenue.',
    image: 'https://images.unsplash.com/photo-1778146476147-5f8d4bd03c79?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative laptop displaying source code on a desk', imageCredit: 'Unsplash contributor',
    imageSource: 'https://unsplash.com/photos/laptop-and-phone-on-a-desk-with-coding-software-open-oYzjGQ7LCVE', pilotUseCase: 'Other workflow',
    sources: [{ label: 'Conference talk', url: 'https://www.youtube.com/watch?v=VMemhtlsoNk' }],
  },
  {
    id: 'agency-operations', short: 'Agency operations', category: 'Agency · repeatable internal work',
    headline: 'Standard operating procedures became agent instructions.', summaryTitle: 'More capacity from repeatable workflows.',
    pain: 'Repeated admin, CRM updates, hiring support, and client checks consume senior staff time.',
    summary: 'A large agency documented repeatable processes, then used agents for support across CRM, hiring, sales, and client monitoring.',
    takeaway: 'Increase capacity only with review, privacy, and approval controls.',
    after: '6.5×', unit: 'founder-reported capacity', metricNote: 'About 90 staff · 200+ brands · founder also claims $45K/month lower costs.',
    workflow: 'Examples include pre-call preparation, CRM auditing, recruiter assistance, sales support, and client monitoring. Staff remained responsible for the work; agents were described as extra capacity for employees.',
    reportedOutcome: 'The founder reports 6.5× capacity, over 100 leadership hours saved, and $45,000/month in cost reductions. The video demonstrates some internal setup but does not independently substantiate the financial totals.',
    firstTest: 'Measure quality and hours saved; require sign-off for customer, hiring, or spending decisions.',
    evidence: 'Founder walkthrough with commercial links · B/C',
    caveat: 'Self-reported metrics; the video promotes AI tools and consulting. “Capacity” and the $45K cost figure need definitions and records.',
    image: 'https://images.unsplash.com/photo-1758691737124-05c5bffe46f0?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative diverse team reviewing work together around a laptop', imageCredit: 'Unsplash contributor',
    imageSource: 'https://unsplash.com/photos/diverse-team-collaborating-around-a-laptop-in-office-yd_RKGH_RH4', pilotUseCase: 'Operations reporting',
    sources: [{ label: 'Founder walkthrough', url: 'https://www.youtube.com/watch?v=-9XW_7byOCw' }],
  },
  {
    id: 'proposals', short: 'Proposals', category: 'Manufacturing · sales proposals',
    headline: 'Proposal drafting moved closer to the sales conversation.', summaryTitle: 'A first draft arrives while the conversation is fresh.',
    pain: 'Custom proposals take too long to assemble after a client meeting.',
    summary: 'A sales manager described a custom agent that uses estimates, opportunity details, and meeting notes to prepare a first proposal draft.',
    takeaway: 'Send a reviewed proposal sooner; keep price, scope, and terms human-approved.',
    before: 'Hours', after: 'Minutes', unit: 'to prepare a first draft', metricNote: 'Reported by a sales manager; no time-study figures published.',
    workflow: 'A custom agent reads the estimate, opportunity details, and meeting notes, then drafts a proposal with terms and timeline. People review it; human-approved pricing data is used to improve future estimates.',
    reportedOutcome: 'The sales manager says the agent drafts proposals in minutes instead of hours. A 5–10× production increase was described as a scale goal, not a measured result already achieved.',
    firstTest: 'Measure draft time, edits, pricing errors, turnaround, and wins; keep human sign-off.',
    evidence: 'Customer story published by a software vendor · B',
    caveat: 'Qualitative time claim; the video does not publish measured before/after averages. Planned production growth is not an agent outcome.',
    image: 'https://images.unsplash.com/photo-1759990251929-ebf42d0bb6a3?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative sculptor working stone by hand', imageCredit: 'Vikram Singh / Unsplash',
    imageSource: 'https://unsplash.com/photos/sculpture-of-a-man-carving-stone-with-hammer-and-chisel-F6e8X7HlylU', pilotUseCase: 'Sales inquiry',
    sources: [{ label: 'Customer story', url: 'https://www.youtube.com/watch?v=7cEiYzxLfP8' }],
  },
  {
    id: 'inventory', short: 'Inventory', category: 'Grocery · replenishment',
    headline: 'Forecasts replaced manual order adjustments.', summaryTitle: 'Fewer stock-outs; less excess inventory.',
    pain: 'Manual ordering makes it hard to balance stock-outs and overstock across stores.',
    summary: 'A grocery chain deployed demand forecasts to create replenishment orders across stores, with staff trained to review exceptions.',
    takeaway: 'Reduce stock-outs and excess while preserving buyer overrides.',
    after: '99.5%', unit: 'of orders generated automatically', metricNote: 'Vendor-reported across 227+ stores and 4,500+ SKUs; sales reportedly +23%.',
    workflow: 'The chain centralized replenishment and used AI demand forecasts to generate orders. The rollout moved through system integration, team training, and scaling across stores.',
    reportedOutcome: 'The vendor case reports sales up 23%, inventory turnover up 16%, overstock down 17%, and about 99.5% of orders generated automatically.',
    firstTest: 'Measure forecast error, availability, spoilage, excess stock, and overrides.',
    evidence: 'Vendor-produced customer case video · B/C',
    caveat: 'Metrics are presented by the solution vendor; no independent audit or comparison period is given in the video summary.',
    image: 'https://images.unsplash.com/photo-1775227612415-4569328d9631?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative fresh bell peppers and tomatoes at a market', imageCredit: 'Unsplash contributor',
    imageSource: 'https://unsplash.com/photos/fresh-produce-including-bell-peppers-and-tomatoes-at-market-sD6exbeLBb4', pilotUseCase: 'Operations reporting',
    sources: [{ label: 'Vendor case video', url: 'https://www.youtube.com/watch?v=IE2MLx5zdZQ' }],
  },
  {
    id: 'ai-ad-studio', short: 'AI ad studio', category: 'AI product · video ad creation',
    headline: 'AI avatars became the product—not just the tool.', summaryTitle: 'More creative versions to test.',
    painLabel: 'Target problem', pain: 'Producing enough ad variations can require repeated filming, editing, and coordination.',
    summary: 'An AI-native startup built software that uses generated avatars to produce short video ads. The founder first fulfilled demand manually, then productized the workflow after customers asked to use it themselves.',
    takeaway: 'Test more creative versions. Measure customer ad performance, not founder ARR.',
    after: '$10M ARR', unit: 'founder-reported over 20 months', metricNote: 'The interview starts at $5K revenue—not a like-for-like baseline.',
    workflow: 'The product generates avatar-led video creatives for advertisers. The founder described sales, paid ads, influencer marketing, viral growth, and a product rebuild to address retention as parts of the growth story.',
    reportedOutcome: 'An interview describes growth from roughly $5,000 in revenue to $10 million in ARR in 20 months. The baseline and endpoint are not like-for-like, so no growth multiple is calculated here.',
    firstTest: 'Measure activation, repeat use, retention, margin, and acquisition cost.',
    evidence: 'Founder interview · B/C',
    caveat: 'Founder-reported, not independently audited. This is a product-company growth story, not a customer-result case; the ad-production problem is the product’s target, not a measured customer outcome.',
    image: 'https://images.unsplash.com/photo-1781127445209-f02336fa36a0?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Illustrative video crew preparing a camera on a studio set', imageCredit: 'Unsplash contributor',
    imageSource: 'https://unsplash.com/photos/professional-video-cameras-and-crew-working-on-a-studio-set-w9cXyqluI8g', pilotUseCase: 'Other workflow',
    sources: [{ label: 'Founder interview', url: 'https://www.youtube.com/watch?v=fooB1mAsaxI' }],
  },
];
