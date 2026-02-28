export const DEMO_USER = {
  id: 'usr_demo_owner',
  email: 'owner@northstar-vendors.com',
  name: 'Avery Chen',
  role: 'vendor_owner',
  tenantId: 'tenant_northstar'
};

export const ADMIN_USER = {
  id: 'usr_platform_admin',
  email: 'admin@vendorgrowth.ai',
  name: 'Jordan Blake',
  role: 'platform_admin',
  tenantId: 'platform'
};

export const DEMO_PASSWORD = 'Growth2026!';

export const DASHBOARD_DATA = {
  tenantId: 'tenant_northstar',
  company: 'Northstar Hospitality Group',
  revenue: {
    today: 18540,
    week: 121380,
    month: 506240,
    forecastNextMonth: 562000,
    forecastConfidence: 0.89
  },
  customers: {
    active: 1294,
    highValue: 286,
    atRisk: 174,
    inactive: 96,
    avgLtv: 1880,
    churnRate: 0.063
  },
  products: [
    { name: 'Weekend Tasting Menu', revenue: 92240, margin: 0.41 },
    { name: 'Corporate Catering', revenue: 80120, margin: 0.36 },
    { name: 'Chef\'s Table Experience', revenue: 73900, margin: 0.52 }
  ],
  segments: [
    { segment: 'VIP Repeat Guests', customers: 142, action: 'Offer exclusive preview events', expectedLift: 0.14 },
    { segment: 'At-Risk High Spenders', customers: 58, action: 'Send concierge call + premium credit', expectedLift: 0.23 },
    { segment: 'Dormant 30-60 Days', customers: 231, action: 'Trigger win-back bundle campaign', expectedLift: 0.17 }
  ],
  campaigns: [
    {
      id: 'cmp_001',
      name: '30-Day Winback Flow',
      channel: 'Email + SMS',
      trigger: 'Inactive for 30 days',
      revenueGenerated: 64200,
      roi: 11.6,
      status: 'Active'
    },
    {
      id: 'cmp_002',
      name: 'VIP Upsell Tasting Pairing',
      channel: 'Email',
      trigger: 'LTV > $1,500',
      revenueGenerated: 39100,
      roi: 8.3,
      status: 'Active'
    }
  ],
  integrations: ['Toast POS', 'Stripe', 'HubSpot CRM']
};

export const PRICING = {
  trialDays: 14,
  tiers: [
    {
      name: 'Premium Growth',
      monthlyPrice: 5000,
      features: ['AI churn prediction', 'Automated re-engagement', 'Smart discounting', 'Forecasting', 'Dedicated CSM']
    }
  ]
};

export const ADMIN_SUBSCRIPTIONS = [
  { tenant: 'Northstar Hospitality Group', status: 'Trial', mrr: 0, renewalDate: '2026-03-14' },
  { tenant: 'RetailOne Stores', status: 'Active', mrr: 5000, renewalDate: '2026-03-01' },
  { tenant: 'Spark Services', status: 'Active', mrr: 10000, renewalDate: '2026-03-07' }
];
