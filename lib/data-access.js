import { ADMIN_SUBSCRIPTIONS, DASHBOARD_DATA, PRICING } from './mock-data';

export async function getDashboardData(tenantId) {
  return {
    ...DASHBOARD_DATA,
    tenantId,
    postgresStatus: process.env.DATABASE_URL ? 'connected_via_env' : 'demo_mode'
  };
}

export async function listCampaignTemplates() {
  return [
    {
      name: '30-Day Churn Rescue',
      objective: 'Recover at-risk high spenders',
      channel: 'Email + SMS',
      expectedLift: '12-25%'
    },
    {
      name: 'Product Affinity Upsell',
      objective: 'Increase basket size for loyal buyers',
      channel: 'Email',
      expectedLift: '8-14%'
    },
    {
      name: 'Price Sensitivity Offer',
      objective: 'Target discount only to price-sensitive segment',
      channel: 'SMS',
      expectedLift: '6-10%'
    }
  ];
}

export async function getSubscriptionPlan() {
  return {
    ...PRICING,
    stripeReady: Boolean(process.env.STRIPE_SECRET_KEY)
  };
}

export async function getAdminSubscriptions() {
  return {
    tenants: ADMIN_SUBSCRIPTIONS,
    totalMRR: ADMIN_SUBSCRIPTIONS.reduce((sum, item) => sum + item.mrr, 0)
  };
}
