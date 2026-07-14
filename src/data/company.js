export const companyProfile = {
  name: 'AEXOM Private Limited',
  tagline: 'Beyond Business Solutions',
  summary:
    'AEXOM is a diversified, multi-domain company delivering integrated business solutions across India for Government, Corporate, Industrial, and PSU clients.',
  vision:
    'To become India’s most trusted and leading integrated solutions provider through innovation, quality, and sustainability.',
  mission:
    'To deliver high-quality, reliable, and innovation-driven business solutions that create long-term value for clients, stakeholders, and communities.',
  stats: [
    { value: '4', label: 'core business divisions' },
    { value: 'Pan India', label: 'operations and mobilization' },
    { value: '48-72h', label: 'rapid site mobilization window' },
    { value: '2025-30', label: 'growth roadmap horizon' },
  ],
  strengths: [
    'Strong experience in Government and PSU project execution',
    'Dedicated workforce with domain expertise across divisions',
    'Transparent processes with quality assurance at every stage',
    'Agile operations enabling rapid deployment and scalability',
  ],
  audiences: ['Government', 'Corporate', 'Industrial', 'PSU'],
  services: [
    {
      slug: 'solar',
      title: 'Solar Solutions',
      shortDescription:
        'Turnkey renewable energy delivery from feasibility and engineering through installation, commissioning, and after-sales support.',
      icon: '☀️',
      overview:
        'AEXOM’s Solar Division delivers end-to-end renewable energy solutions across India, covering project design, procurement, installation, commissioning, and long-term maintenance.',
      capabilities: [
        'Land-based solar utility and industrial scale projects',
        'Floating solar installations for water bodies',
        'Rooftop solar for commercial and industrial clients',
        'Off-grid systems for remote area solutions',
      ],
      highlights: [
        'Turnkey delivery from survey to commissioning',
        'Experienced installation teams with a safety-first culture',
        'Vendor-neutral approach for best-value procurement',
        'AMC, remote monitoring, and performance optimization support',
      ],
      process: ['Survey & Planning', 'Piling & Foundation', 'Structure Installation', 'Distribution & Wiring'],
      sectors: ['PM-KUSUM', 'RDSS', 'Rooftop Phase II', 'Utility', 'Industrial'],
    },
    {
      slug: 'trading',
      title: 'Trading',
      shortDescription:
        'Reliable procurement and distribution of IT infrastructure, FMCG products, and agricultural inputs.',
      icon: '📦',
      overview:
        'The Trading Division bridges manufacturers and end-users through efficient supply chain management, strong vendor relationships, and dependable logistics support.',
      capabilities: [
        'IT products including hardware, networking, and infrastructure',
        'FMCG distribution with documentation support',
        'Agricultural inputs such as pesticides, seeds, and fertilizers',
        'Government and institutional supply with tender compliance',
      ],
      highlights: [
        'Pan-India distribution network with reliable logistics partners',
        'Competitive pricing through strong vendor relationships',
        'Quality-assured procurement with full documentation support',
        'Cold chain and specialized storage where required',
      ],
      process: ['Vendor Sourcing', 'Quality Checks', 'Dispatch & Logistics', 'Delivery & Support'],
      sectors: ['IT', 'FMCG', 'Agriculture', 'Institutional Supply', 'Tender Projects'],
    },
    {
      slug: 'construction',
      title: 'Construction',
      shortDescription:
        'Industrial, commercial, and infrastructure projects delivered with quality, safety, and on-time execution.',
      icon: '🏗️',
      overview:
        'AEXOM’s Construction Division manages complex projects from foundation to finishing, supporting industrial, commercial, and infrastructure development work.',
      capabilities: [
        'Industrial construction for factories, warehouses, and sheds',
        'Infrastructure works including roads, drainage, and fencing',
        'Commercial projects for offices, institutions, and facilities',
        'Civil works including RCC structures, PEB structures, and renovation',
      ],
      highlights: [
        'IS code compliant construction with quality material sourcing',
        'Dedicated site safety officers and PPE compliance',
        'EPC and subcontracting models to suit client requirements',
        'Timely delivery through milestone-driven execution',
      ],
      process: ['Design Review', 'Execution Planning', 'Site Delivery', 'Final Handover'],
      sectors: ['Industrial', 'Commercial', 'Infrastructure', 'Civil Works', 'EPC'],
    },
    {
      slug: 'management',
      title: 'Management Services',
      shortDescription:
        'Operational support services across HR, finance, transportation, logistics, and facility management.',
      icon: '🧭',
      overview:
        'The Management Services Division helps organizations focus on core business while AEXOM manages operational complexity through structured, dependable support functions.',
      capabilities: [
        'HR services covering staffing, payroll, and compliance',
        'Financial management including accounts, audit, and advisory',
        'Transportation, fleet management, and route planning',
        'Facility management, housekeeping, security, and maintenance',
      ],
      highlights: [
        'Contract staffing and permanent recruitment services',
        'PF, ESI, and labour law compliance support',
        'GPS-tracked vehicle and logistics coordination',
        'Training and development programs for workforce upskilling',
      ],
      process: ['Assess Needs', 'Build Workflow', 'Deploy Team', 'Maintain Support'],
      sectors: ['HR', 'Finance', 'Transport', 'Logistics', 'Facility Management'],
    },
  ],
  roadmap: [
    { year: '2025', detail: 'Expand solar division to 50 MW cumulative installation capacity.' },
    { year: '2026', detail: 'Launch EV charging infrastructure across key corridors.' },
    { year: '2027', detail: 'Establish a dedicated management services subsidiary.' },
    { year: '2028', detail: 'Build strategic tie-ups with international technology partners.' },
    { year: '2030', detail: 'Position AEXOM as a top-50 integrated solutions company in India.' },
  ],
  contact: {
    phone: '+91 7000663577',
    email: 'axionpvtltd@gmail.com',
    sectors: 'Government | Corporate | Industrial | PSU',
    operations: 'Pan India',
  },
}

export const serviceSlugs = companyProfile.services.map((service) => service.slug)