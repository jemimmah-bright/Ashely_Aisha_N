// Centralized data & configuration for Ashley Aisha Nalukwago's Executive Portfolio.
// Update EMAIL_CONFIG if you wish to switch providers (default uses FormSubmit AJAX
// directly to ashleyaisha3@gmail.com with zero backend required).

export const EMAIL_CONFIG = {
  recipientEmail: 'ashleyaisha3@gmail.com',
  // FormSubmit AJAX endpoint (requires one-time activation email click on first live submission).
  // You can alternatively switch provider to 'web3forms' and supply a Web3Forms accessKey.
  provider: 'formsubmit',
  formsubmitEndpoint: 'https://formsubmit.co/ajax/ashleyaisha3@gmail.com',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  web3formsAccessKey: '',
  requestTimeoutMs: 12000,
};

export const PROFILE = {
  fullName: 'Ashley Aisha Nalukwago',
  firstName: 'Ashley',
  initials: 'AA',
  monogram: 'A · A',
  title: 'Business Operations Manager & Strategic Consultant',
  tagline: 'Elevating Enterprises Through Strategic Operations, Financial Rigor & High-Trust Leadership',
  heroEyebrow: 'Kampala, Uganda · Financial Services & Advisory',
  phoneDisplay: '+256 774 083 948',
  phoneRaw: '256774083948',
  email: 'ashleyaisha3@gmail.com',
  nationality: 'Ugandan',
  location: 'Kampala, Uganda',
  whatsappPrefill:
    'Hello Ashley, I visited your executive portfolio and would love to discuss a business consultancy or leadership opportunity.',
  heroImage: `${process.env.PUBLIC_URL}/profilepic.1.jpeg`,
  aboutImage: `${process.env.PUBLIC_URL}/profilepic.2.jpeg`,
  careerProfile:
    'I am a results-driven financial services professional with over ten years of progressive experience across banking, audit and taxation, project management, sales leadership, relationship management, and product development. With proven expertise in crafting and executing customer acquisition and retention strategies, managing high-value portfolios, and driving operational efficiency, I hold a Bachelor of Business Administration (Accounting Major) and excel in multicultural, fast-paced, and high-accountability environments.',
  consultancyManifesto:
    'I am deeply committed to driving business transformation through sustainable growth and expansion, addressing complex organizational challenges, and fostering impactful enterprises that deliver lasting value to the global economy and society.',
};

export const IMPACT_METRICS = [
  { value: '10+', label: 'Years Executive Experience', detail: 'Banking, Audit & Operations' },
  { value: '11B–15B', label: 'Affluent Portfolio Managed', detail: 'High-Net-Worth UGX Book' },
  { value: '560+', label: 'Private Banking Clients', detail: 'Bespoke Advisory Care' },
  { value: '22%', label: 'Annual Business Growth', detail: 'Black Opal Revival Initiatives' },
  { value: '50%+', label: 'Repeat Business Surge', detail: 'VIP Account Management' },
  { value: '38%+', label: 'Expense Waste Reduced', detail: 'Operational Cost Discipline' },
];

export const CORE_COMPETENCIES = [
  'Customer Service Excellence & Relationship Management',
  'Customer Acquisition & Retention Strategy',
  'Marketing & Communications Strategy',
  'Sales Strategy Development',
  'Credit Risk Management',
  'Project Management',
  'Business Development',
  'Financial Planning, Analysis & Reporting',
  'Executive Governance & Board Affairs',
  'Staff Leadership & Capacity Building',
];

export const SKILL_PILLARS = [
  {
    code: '01',
    icon: 'shield',
    title: 'Credit Risk & Financial Governance',
    summary:
      'Sourcing potential borrowers, appraising creditworthiness, authoring credit papers for high-value facilities, collections and recovery, plus CPA-compliant internal control frameworks.',
  },
  {
    code: '02',
    icon: 'chart',
    title: 'Financial Strategy, FP&A & Reporting',
    summary:
      'Executive financial summaries, monthly/quarterly/annual Board reporting, corporate budgeting, cost discipline, and analytical insight driving informed leadership decisions.',
  },
  {
    code: '03',
    icon: 'crown',
    title: 'Strategic Leadership & Talent Development',
    summary:
      'Cross-functional coordination, mentoring, performance management, end-to-end recruitment, and executive support built on discretion, ethics, and high accountability.',
  },
  {
    code: '04',
    icon: 'compass',
    title: 'Project Management & Restructuring',
    summary:
      'Writing proposals and business cases for new channels, orchestrating strategic revivals, optimizing timelines and resources, and managing risk end-to-end.',
  },
  {
    code: '05',
    icon: 'trending',
    title: 'Business Development & Wealth Sales',
    summary:
      'Designing sales strategies and products across Assets, Liabilities, Cards, and Ordinary Life insurance — driving NPS improvements, cross-sell growth, and client retention.',
  },
  {
    code: '06',
    icon: 'sparkles',
    title: 'Marketing, CX & Communications',
    summary:
      'Tailored marketing plans, brand visibility initiatives, customer journey personalization, conflict resolution, and lasting relationship stewardship.',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'black-opal',
    period: 'March 2025 – Present',
    role: 'Business Operations Manager',
    company: 'Black Opal Limited',
    reportsTo: 'Managing Director',
    location: 'Kampala, Uganda',
    highlightBadge: 'Current Executive Role',
    metrics: ['~22% Annual Growth', '50%+ Repeat Business', '38%+ Cost Reduction'],
    aboutCompany:
      'An autonomous firm delivering multidisciplinary professional services across design, architecture, planning, engineering, environmental studies, and technical expertise.',
    responsibilities: [
      'Directed operations for new and existing business clients, steering strategic project execution and business revival initiatives that contributed approximately 22% annual business growth.',
      'Owned high-value client relationships with dedicated account management, elevating repeat business by more than 50%.',
      'Introduced a customer relationship management (CRM) tool that significantly modernized client tracking, engagement, and involvement.',
      'Authored monthly, quarterly, annual, and Board of Directors reports, pairing financial summaries with project insights for Managing Director decision-making.',
      'Safeguarded confidential financial and executive business records with strict discretion, policy compliance, and governance integrity.',
      'Partnered with the Finance Director to optimize office sundry expenses, eliminating over 38% in operational waste.',
      'Supported executive meetings and accompanied the Managing Director on strategic business travel to guarantee seamless executive operations.',
    ],
  },
  {
    id: 'clayton-cpa',
    period: 'January 2024 – March 2025',
    role: 'Account Business Manager',
    company: 'Clayton & Company – Certified Public Accountants',
    reportsTo: 'Senior Managing Partner',
    location: 'Kampala, Uganda',
    highlightBadge: 'CPA Firm Leadership',
    metrics: ['20–25% Revenue Growth', '~30% Client Retention Lift', '~25% Delivery Efficiency'],
    aboutCompany:
      'A Ugandan Certified Public Accounting firm supporting organizations in financial excellence through financial management, internal & external audits, tax strategy, and corporate governance.',
    responsibilities: [
      'Led firm-wide operations spanning accounting, taxation, and audit functions to guarantee regulatory compliance and premier service standards.',
      'Served as primary liaison for high-value client accounts, expanding relationships and supporting partners in acquisition and retention (~20–25% revenue growth; ~30% retention improvement).',
      'Implemented robust CPA-compliant internal control and ethical governance frameworks, meaningfully lowering operational risk.',
      'Streamlined partner, accountant, and administrative workflows, boosting turnaround and delivery efficiency by roughly 25%.',
      'Supervised, mentored, reviewed, and recruited professional talent — lifting team productivity by ~20% while expanding firm capacity.',
      'Represented the firm at industry networking events and professional forums to elevate brand visibility and client pipeline growth.',
    ],
  },
  {
    id: 'prudential',
    period: 'October 2022 – March 2024',
    role: 'Sales Representative / Agent (Part-Time)',
    company: 'Prudential Assurance Uganda Limited',
    reportsTo: 'Agency Leadership',
    location: 'Kampala, Uganda',
    highlightBadge: 'Insurance & Wealth Protection',
    metrics: ['20–30% Life Revenue Growth', 'Consistent Target Over-Delivery'],
    aboutCompany:
      'Leading life insurance and financial protection provider serving individual and corporate clients across Uganda.',
    responsibilities: [
      'Built and sustained a pipeline of long-term clients via tailored Ordinary Life insurance proposals aligned with underwriting and regulatory standards.',
      'Delivered market intelligence to uncover high-potential product opportunities while maintaining precise documentation and proactive client follow-ups.',
      'Consistently exceeded weekly, monthly, quarterly, and annual premium budget targets — contributing 20–30% revenue growth in Ordinary Life products.',
      'Maximized sales profitability through strategic closing techniques and complementary cross-selling.',
    ],
  },
  {
    id: 'stanbic-affluent',
    period: 'March 2021 – December 2021',
    role: 'Manager – Affluent Banking',
    company: 'Stanbic Bank Uganda Limited',
    reportsTo: 'Head of Affluent Banking',
    location: 'Kampala, Uganda',
    highlightBadge: 'UGX 11B–15B Portfolio',
    metrics: ['11B–15B Portfolio', '20–30% YoY Growth', '30–40% Retention Lift'],
    aboutCompany:
      'Uganda’s premier commercial and private banking institution serving high-net-worth individuals, institutions, and growing enterprises.',
    responsibilities: [
      'Acquired, onboarded, and cultivated high-net-worth individuals aligned with the country segment strategy, growing an affluent portfolio of approximately UGX 11B–15B (20–30% YoY growth).',
      'Increased portfolio revenue by an estimated 18–25% through tailored wealth management, investment, and premium banking cross-sell solutions.',
      'Improved client retention by 30–40% through personalized advisory care, loyalty initiatives, and discreet resolution of complex escalations.',
      'Monitored client accounts continuously against risk and regulatory frameworks, reducing potential risk exposure by roughly 20% while advising senior management.',
    ],
  },
  {
    id: 'stanbic-acting-pb',
    period: 'February 2020 – March 2021',
    role: 'Acting Private Banker',
    company: 'Stanbic Bank Uganda Limited',
    reportsTo: 'Head of Private Banking',
    location: 'Kampala, Uganda',
    highlightBadge: 'Private Wealth Advisory',
    metrics: ['15–25% YoY Growth', '12–20% Revenue Lift', '25–35% Retention Lift'],
    aboutCompany:
      'Private Banking division delivering bespoke wealth, lending, and investment advisory to distinguished clients.',
    responsibilities: [
      'Managed a private banking portfolio on behalf of a Private Banker, offering comprehensive banking, investment, and wealth management solutions.',
      'Contributed 15–25% YoY portfolio growth and 12–20% revenue expansion through disciplined client acquisition and risk-aligned cross-selling.',
      'Elevated client retention and satisfaction by 25–35% by proactively closing service gaps and resolving escalated client concerns.',
      'Maintained rigorous regulatory compliance, internal controls, and executive performance reporting.',
    ],
  },
  {
    id: 'stanbic-transactional',
    period: 'March 2016 – March 2021',
    role: 'Transactional Banker – Private Banking',
    company: 'Stanbic Bank Uganda Limited',
    reportsTo: 'Private Banking Leadership',
    location: 'Kampala, Uganda',
    highlightBadge: '560+ Private Clients',
    metrics: ['560+ Client Portfolio', '10–18% Growth', '20–30% Retention Lift'],
    aboutCompany:
      'Dedicated high-touch transactional servicing supporting Private Bankers and elite clients.',
    responsibilities: [
      'Managed a diverse private banking portfolio exceeding 560 clients with high-touch, bespoke banking service aligned to segment excellence.',
      'Contributed an estimated 10–18% portfolio growth and 20–30% retention enhancement via prompt query resolution and ethical relationship care.',
      'Upheld strict confidentiality, data security, and regulatory standards to minimize operational and reputational risk.',
    ],
  },
  {
    id: 'stanbic-personal',
    period: 'March 2012 – March 2016',
    role: 'Personal Banker',
    company: 'Stanbic Bank Uganda Limited',
    reportsTo: 'Branch Manager',
    location: 'Kampala, Uganda',
    highlightBadge: 'Commercial Banking Foundation',
    metrics: ['15–25% Branch Revenue', '20–30% Repeat Business'],
    aboutCompany:
      'Frontline retail and corporate scheme banking driving balance sheet expansion and client loyalty.',
    responsibilities: [
      'Exceeded annual value and volume targets, contributing 15–25% branch revenue growth and balance sheet expansion through proactive cross-selling.',
      'Achieved a 20–30% uplift in repeat business via attentive relationship stewardship and tailored financial solutions.',
      'Managed branch-level compliance, risk controls, and administration of corporate company schemes.',
    ],
  },
  {
    id: 'movement-times',
    period: 'February 2008 – December 2010',
    role: 'Finance Administrator & Personal Assistant to the CEO',
    company: 'Movement Times Publication',
    reportsTo: 'Chief Executive Officer',
    location: 'Kampala, Uganda',
    highlightBadge: 'Early Career Leadership',
    metrics: ['Payroll & Financial Statements', 'C-Suite Support'],
    aboutCompany:
      'Media publication firm where Ashley built her foundational mastery of accounting administration and executive operations.',
    responsibilities: [
      'Managed financial transactions, payroll administration, stock records, petty cash, and preparation of financial statements with precision.',
      'Streamlined transaction and payroll workflows to reduce errors and accelerate financial reporting cycles.',
      'Provided executive support to the CEO — handling correspondence, international travel itineraries, stakeholder scheduling, meeting minutes, and cross-office coordination.',
    ],
  },
];

export const CONSULTANCY_SERVICES = [
  {
    code: 'CSE',
    number: '01',
    icon: 'heart',
    title: 'Customer Service Experience',
    shortTitle: 'Customer Service Experience (CSE)',
    tagline: 'Turning everyday interactions into unforgettable brand loyalty.',
    summary:
      'Tailored training and strategic frameworks equipping your team to deliver exceptional service, resolve complaints gracefully, and build enduring client relationships.',
    highlights: [
      'Personalization & Customer Engagement',
      'Handling Complaints & Feedback',
      'Product & Service Knowledge',
      'Problem-Solving & Conflict Resolution',
      'Executive Communication Skills',
      'Customer Service Fundamentals',
      'Time Management & Efficiency',
      'Professionalism & Attitude',
      'Structured Customer Onboarding',
      'Proactive Relationship Engagement',
    ],
    closingNote:
      'Every curriculum is customized to align tightly with your specific sector, brand promise, and service KPIs.',
  },
  {
    code: 'VES',
    number: '02',
    icon: 'gem',
    title: 'Value Enhancement Service',
    shortTitle: 'Value Enhancement Service (VES)',
    tagline: 'Unlocking measurable value for people, clients, and shareholders.',
    summary:
      'A multifaceted transformation approach empowering individuals, teams, and organizations to create meaningful, compounding value across every stakeholder dimension.',
    highlights: [
      'Enhancing Your Own Skills — Investing in personal & professional mastery to multiply individual impact.',
      'Enriching Customer Experiences — Solving problems effectively and building deep trust to craft lasting client value.',
      'Providing Benefits to Stakeholders — Cultivating strong, mutually rewarding partnerships across your ecosystem.',
      'Enhancing Shareholder Value — Advancing profitability, sustainability, and long-term enterprise growth.',
    ],
    closingNote:
      'Ideal for executive teams seeking holistic organizational alignment and sustainable margin expansion.',
  },
  {
    code: 'STT',
    number: '03',
    icon: 'trending',
    title: 'Sales Team Training',
    shortTitle: 'Sales Team Training (STT)',
    tagline: 'Equipping commercial teams to close with confidence and integrity.',
    summary:
      'Practical, hands-on sales acceleration programs centered on continuous improvement, consultative closing, and accountable pipeline execution.',
    highlights: [
      'Sales Techniques — Proven methods to close high-value deals and forge enduring relationships.',
      'Sales Process Optimization — Streamlining every stage of the cycle for maximum conversion.',
      'Customer Relationship Management — Nurturing long-term, repeatable client connections.',
      'Product Knowledge — Deep fluency to match solutions accurately to client needs.',
      'Effective Communication — Verbal and non-verbal mastery that conveys value and trust.',
      'Live Role-Playing — Practicing real-world objections to build poise and adaptability.',
      'Performance Management — Goal setting, KPI tracking, and clear team accountability.',
      'Time Management & Efficiency — Smart prioritization to maximize revenue-generating hours.',
    ],
    closingNote:
      'Built from over a decade of consistently outperforming banking and insurance sales budgets.',
  },
  {
    code: 'CMP',
    number: '04',
    icon: 'compass',
    title: 'Comprehensive Marketing Plan',
    shortTitle: 'Comprehensive Marketing Plan (CMP)',
    tagline: 'Strategic brand visibility engineered for tangible revenue impact.',
    summary:
      'Tailored end-to-end marketing blueprints that clearly define your target audience, elevate market positioning, and convert visibility into sustained sales.',
    highlights: [
      'Market Research & Competitive Intelligence',
      'Integrated Business Planning',
      'Target Market & Positioning Strategy',
      'Marketing Mix Tactics (Product, Price, Place, Promotion)',
      'Corporate Marketing Budgeting',
      'Performance Metrics & Attribution Frameworks',
    ],
    closingNote:
      'Customized add-on modules are crafted around your unique brand stage, channel mix, and growth targets.',
  },
  {
    code: 'CSP',
    number: '05',
    icon: 'target',
    title: 'Comprehensive Sales Plan',
    shortTitle: 'Comprehensive Sales Plan (CSP)',
    tagline: 'Actionable revenue roadmaps aligned to ambitious board targets.',
    summary:
      'Structured, disciplined sales blueprints designed to align teams around clear revenue objectives, streamline sales execution, and sustain peak productivity.',
    highlights: [
      'Market & Territory Analysis',
      'Setting Realistic & Stretch Sales Goals',
      'Developing Winning Sales Strategies',
      'Sales Process Optimization',
      'Ongoing Performance Monitoring & Governance',
    ],
    closingNote:
      'Translates executive ambition into repeatable weekly, monthly, quarterly, and annual wins.',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Governance & Manuals',
  'Strategy & Growth',
  'People & Executive',
];

export const PORTFOLIO_ITEMS = [
  {
    code: 'HRM',
    category: 'Governance & Manuals',
    icon: 'book',
    title: 'Human Resource Manuals',
    summary:
      'Comprehensive HR policy manuals drafted, reviewed, and updated for legal compliance while embodying your organization’s culture and values.',
    scope: [
      'Drafting bespoke employee handbooks and workplace policies',
      'Reviewing and updating legacy policies for Ugandan labor law compliance',
      'Embedding company culture, ethics, code of conduct, and performance standards',
      'Onboarding, leave, disciplinary, and grievance procedures',
    ],
  },
  {
    code: 'AFM',
    category: 'Governance & Manuals',
    icon: 'landmark',
    title: 'Accounting & Finance Manuals',
    summary:
      'Detailed financial operations manuals establishing transparency, internal controls, audit readiness, and alignment with industry best practices.',
    scope: [
      'Chart of accounts, procurement, and payment authorization workflows',
      'Internal control, petty cash, payroll, and reconciliation guidelines',
      'Audit readiness, compliance checkpoints, and risk mitigation protocols',
      'Financial reporting calendars and Board oversight standards',
    ],
  },
  {
    code: 'CBP',
    category: 'Strategy & Growth',
    icon: 'file',
    title: 'Comprehensive Business Plans',
    summary:
      'Investor- and bank-ready strategic business plans covering market research, SWOT analysis, financial projections, marketing, and operations.',
    scope: [
      'Executive summary, mission clarity, and strategic objectives',
      'Industry analysis, competitive landscape, and SWOT matrix',
      'Multi-year financial projections, cost templates, and break-even analysis',
      'Go-to-market strategy and operational execution roadmap',
    ],
  },
  {
    code: 'CP',
    category: 'Strategy & Growth',
    icon: 'sparkles',
    title: 'Campaign Proposals',
    summary:
      'High-impact campaign proposals communicating vision and objectives with creative concepts, audience profiling, budgets, and rollout plans.',
    scope: [
      'Strategic market research and target audience segmentation',
      'Creative concept and persuasive narrative development',
      'Campaign budgeting, partner mapping, and resource allocation',
      'Execution timeline and sustainability/impact KPIs',
    ],
  },
  {
    code: 'FCP',
    category: 'Strategy & Growth',
    icon: 'heart',
    title: 'Fundraising Campaign Proposals',
    summary:
      'Compelling donor-ready proposals engineered to secure grants, sponsorships, and institutional funding for impactful initiatives and NGOs.',
    scope: [
      'Donor targeting and stakeholder alignment strategy',
      'Persuasive impact storytelling and case-for-support framing',
      'Transparent funding tiers, budgets, and accountability plans',
      'End-to-end execution and donor stewardship roadmap',
    ],
  },
  {
    code: 'PMC',
    category: 'Strategy & Growth',
    icon: 'compass',
    title: 'Project Management & Coordination',
    summary:
      'End-to-end project leadership spanning planning, resource allocation, timeline governance, risk assessment, and on-budget delivery.',
    scope: [
      'Project charter, scope definition, and milestone scheduling',
      'Resource allocation, vendor coordination, and budget control',
      'Proactive risk identification, mitigation, and status reporting',
      'Cross-functional alignment ensuring timely, quality completion',
    ],
  },
  {
    code: 'BMA',
    category: 'Governance & Manuals',
    icon: 'crown',
    title: 'Board Documentation & Board Affairs',
    summary:
      'Discreet, executive-grade board administration — logistics, invitations, agenda packs, precise minutes, and stakeholder updates.',
    scope: [
      'Board meeting scheduling, invitations, and travel/accommodation logistics',
      'Preparation and circulation of confidential board packs and reports',
      'Attending sessions and drafting crisp, legally sound minutes',
      'Action-item tracking and post-meeting stakeholder follow-up',
    ],
  },
  {
    code: 'CRS',
    category: 'People & Executive',
    icon: 'users',
    title: 'Comprehensive Recruitment Service',
    summary:
      'End-to-end talent acquisition — sourcing, structured interviewing, and selecting top-tier professionals aligned with organizational goals.',
    scope: [
      'Role profiling, job specifications, and candidate sourcing',
      'Shortlisting, screening, and structured interview coordination',
      'Competency evaluation aligned with culture and strategic objectives',
      'Final selection advisory and smooth onboarding transition',
    ],
  },
  {
    code: 'ECD',
    category: 'Governance & Manuals',
    icon: 'shield',
    title: 'Business & Employee Contract Drafting',
    summary:
      'Clear, compliant, and enforceable commercial and employment agreements designed to protect organizational and stakeholder interests.',
    scope: [
      'Employment contracts, offer letters, and NDA agreements',
      'Service level agreements (SLAs) and commercial vendor contracts',
      'Clarity review minimizing ambiguity and compliance exposure',
      'Alignment with HR policies and corporate governance standards',
    ],
  },
  {
    code: 'PDP',
    category: 'People & Executive',
    icon: 'target',
    title: 'Personal Development Plans',
    summary:
      'Transformative individual and staff growth coaching focused on purpose, goal mastery, inner resilience, and disciplined value addition.',
    scope: [
      'Personal Growth & Self-Awareness',
      'Strategic Goal Setting & Action Planning',
      'Personal Value Addition in the Workplace',
      'Clarifying Purpose & Career Vision',
      'Overcoming Personal & Inner Fears',
      'Execution Monitoring & Accountability Coaching',
    ],
  },
];

export const KEY_ACHIEVEMENTS = [
  'Developed and implemented a comprehensive Sales Plan for a water quality testing and treatment equipment company.',
  'Authored a detailed, strategic Business Plan for an international early learners’ centre.',
  'Crafted and executed a comprehensive Marketing Plan for a water quality testing and treatment equipment company.',
  'Established a detailed Accounting & Finance Manual for a transport and logistics enterprise.',
  'Developed a comprehensive Human Resource Manual for a transport and logistics enterprise.',
  'Spearheaded the “Creative Healing” campaign supporting fistula patients and survivors in Uganda for an NGO.',
  'Coordinated and executed executive interview sessions across multiple companies, securing top-tier talent.',
  'Designed and delivered bespoke Sales Training programs for commercial teams across diverse sectors.',
  'Designed and facilitated Customer Service Excellence programs elevating client satisfaction and retention.',
  'Built and deployed a comprehensive cost template improving financial visibility for a transport and logistics firm.',
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Business Administration (Accounting Major)',
    institution: 'Makerere University Business School (MUBS), Kampala',
    period: 'Graduated 2008 / 2009',
    note: 'Core specialization in financial accounting, corporate governance, taxation, and business management.',
  },
  {
    degree: 'Uganda Advanced Certificate of Education (UACE)',
    institution: 'Uganda National Examinations Board',
    period: '2001 – 2006',
    note: 'Secondary & advanced academic foundation.',
  },
  {
    degree: 'Uganda Certificate of Education (UCE)',
    institution: 'Uganda National Examinations Board',
    period: 'Completed',
    note: 'Ordinary level academic certification.',
  },
];

export const PROFESSIONAL_DEVELOPMENT = [
  {
    title: 'Institute of Certified Public Accountants (ICPAU)',
    status: 'Enrolled',
    description: 'Advancing mastery in accounting principles, financial management, and auditing standards.',
  },
  {
    title: 'Chartered Institute of Marketing (CIM)',
    status: 'Course in Progress',
    description: 'Deepening expertise in strategic marketing, market research, and digital communications.',
  },
  {
    title: 'Certificate of Proficiency in Insurance (COP)',
    status: 'Completed',
    description: 'Comprehensive grounding in insurance risk management, underwriting, and claims processing.',
  },
  {
    title: 'Risk & Anti-Money Laundering (AML) Course',
    status: 'Completed',
    description: 'Identifying, assessing, and mitigating money laundering and financial crime risks.',
  },
  {
    title: 'Know Your Customer (KYC) Training',
    status: 'Completed',
    description: 'Regulatory customer due diligence, fraud prevention, and compliance integrity.',
  },
  {
    title: 'Customer Service Experience Training Course',
    status: 'Completed',
    description: 'Advanced communication, conflict resolution, and high-touch service excellence.',
  },
  {
    title: 'School of Ministry',
    status: 'Attended',
    description: 'Leadership, theology, pastoral care, and values-driven community service.',
  },
];

export const REFEREES = [
  {
    name: 'Ms. Phiona Musoke',
    role: 'Senior Principal Auditor',
    organization: 'Office of the Auditor General',
    address: 'P.O. Box 8147, Kampala, Uganda',
    phone: '+256 775 345 321',
    phoneRaw: '256775345321',
  },
  {
    name: 'Hon. Dr. Ham Mulira Mukasa',
    role: 'IT Consultant',
    organization: 'Private Advisory Practice',
    address: 'Kampala, Uganda',
    phone: '+256 772 325 737',
    phoneRaw: '256772325737',
  },
];

export const INQUIRY_OPTIONS = [
  'Customer Service Experience (CSE)',
  'Value Enhancement Service (VES)',
  'Sales Team Training (STT)',
  'Comprehensive Marketing Plan (CMP)',
  'Comprehensive Sales Plan (CSP)',
  'HR / Accounting & Finance Manuals',
  'Business / Campaign / Fundraising Proposals',
  'Board Affairs & Project Management',
  'Executive Recruitment & Contract Drafting',
  'Personal Development Coaching',
  'Executive Leadership / Full-Time Role',
  'General Advisory Inquiry',
];
