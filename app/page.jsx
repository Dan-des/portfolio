'use client';

import { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

export default function Page() {
  const [email, setEmail] = useState('owner@northstar-vendors.com');
  const [password, setPassword] = useState('Growth2026!');
  const [session, setSession] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState('');

  const metrics = useMemo(() => {
    if (!dashboard) return [];
    return [
      { label: 'Today Revenue', value: currency.format(dashboard.revenue.today) },
      { label: 'Monthly Revenue', value: currency.format(dashboard.revenue.month) },
      { label: 'Average CLV', value: currency.format(dashboard.customers.avgLtv) },
      { label: 'Churn Rate', value: percent.format(dashboard.customers.churnRate) }
    ];
  }, [dashboard]);

  async function loginAndLoad(e) {
    e.preventDefault();
    setError('');

    const login = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!login.ok) {
      setError('Login failed. Use demo credentials shown below.');
      return;
    }

    const auth = await login.json();
    setSession(auth);

    const headers = { authorization: `Bearer ${auth.token}` };
    const [dashboardResponse, campaignsResponse, subscriptionResponse] = await Promise.all([
      fetch('/api/dashboard', { headers }),
      fetch('/api/campaigns', { headers }),
      fetch('/api/subscription', { headers })
    ]);

    setDashboard(await dashboardResponse.json());
    setTemplates((await campaignsResponse.json()).templates);
    setSubscription(await subscriptionResponse.json());

    if (auth.user.role === 'platform_admin') {
      const adminResponse = await fetch('/api/admin/vendors', { headers });
      setAdmin(await adminResponse.json());
    }
  }

  return (
    <div className="space-y-8 pb-20">
      <section className="card">
        <p className="badge">AI Vendor Growth & Retention Platform</p>
        <h1 className="mt-4 text-4xl font-semibold">Recover lost customers and grow revenue predictably.</h1>
        <p className="mt-3 text-slate-300 max-w-3xl">
          Built for enterprise restaurants, retail chains, and service providers doing $100k+ monthly revenue. Detect churn,
          launch automated re-engagement campaigns, optimize pricing, and prove ROI from every action.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <ValueCard title="Free Trial" value="14 Days" sub="No credit card required" />
          <ValueCard title="Premium Tier" value="$5,000/mo" sub="Advanced AI growth automation" />
          <ValueCard title="Target Impact" value="8-25%" sub="Revenue lift from retention campaigns" />
        </div>
      </section>

      <section className="card">
        <h2 className="text-2xl font-semibold">Sign in to demo tenant</h2>
        <p className="text-sm text-slate-400 mt-1">Vendor: owner@northstar-vendors.com | Admin: admin@vendorgrowth.ai | Password: Growth2026!</p>
        <form onSubmit={loginAndLoad} className="grid md:grid-cols-3 gap-3 mt-5">
          <input className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="btn">Load Growth Workspace</button>
        </form>
        {error && <p className="text-red-300 mt-2 text-sm">{error}</p>}
      </section>

      {session && dashboard && (
        <>
          <section className="grid md:grid-cols-4 gap-4">
            {metrics.map((metric) => (
              <ValueCard key={metric.label} title={metric.label} value={metric.value} sub={dashboard.company} />
            ))}
          </section>

          <section className="grid lg:grid-cols-2 gap-5">
            <div className="card">
              <h3 className="text-xl font-semibold">Customer Intelligence</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>High-value customers: {dashboard.customers.highValue}</li>
                <li>At-risk customers: {dashboard.customers.atRisk}</li>
                <li>Inactive customers: {dashboard.customers.inactive}</li>
                <li>Revenue forecast next month: {currency.format(dashboard.revenue.forecastNextMonth)} ({percent.format(dashboard.revenue.forecastConfidence)} confidence)</li>
              </ul>
              <div className="mt-6 space-y-3">
                {dashboard.segments.map((segment) => (
                  <div key={segment.segment} className="panel">
                    <p className="font-medium">{segment.segment} ({segment.customers} customers)</p>
                    <p className="text-slate-400 text-sm">{segment.action}</p>
                    <p className="text-emerald-300 text-sm mt-1">Expected lift: {percent.format(segment.expectedLift)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold">Campaign ROI Tracking</h3>
              <div className="mt-4 space-y-3">
                {dashboard.campaigns.map((campaign) => (
                  <div key={campaign.id} className="panel">
                    <p className="font-medium">{campaign.name} · {campaign.channel}</p>
                    <p className="text-sm text-slate-400">Trigger: {campaign.trigger}</p>
                    <p className="text-sm mt-1">Revenue Generated: <span className="text-emerald-300">{currency.format(campaign.revenueGenerated)}</span></p>
                    <p className="text-sm">ROI Multiple: {campaign.roi}x</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="card">
            <h3 className="text-xl font-semibold">Automated Campaign Templates</h3>
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              {templates.map((template) => (
                <div key={template.name} className="panel">
                  <p className="font-medium">{template.name}</p>
                  <p className="text-sm text-slate-400 mt-2">{template.objective}</p>
                  <p className="text-sm mt-2">Channel: {template.channel}</p>
                  <p className="text-sm text-emerald-300">Expected Lift: {template.expectedLift}</p>
                </div>
              ))}
            </div>
          </section>

          {subscription && (
            <section className="card">
              <h3 className="text-xl font-semibold">Subscription & Billing</h3>
              <p className="text-sm text-slate-400 mt-1">Includes {subscription.trialDays}-day free trial. Stripe status: {subscription.stripeReady ? 'Configured' : 'Set STRIPE_SECRET_KEY to enable live billing'}.</p>
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                {subscription.tiers.map((tier) => (
                  <div key={tier.name} className="panel">
                    <p className="font-medium text-lg">{tier.name}</p>
                    <p className="text-2xl mt-1">{currency.format(tier.monthlyPrice)}<span className="text-sm text-slate-400">/month</span></p>
                    <ul className="mt-3 space-y-1 text-sm text-slate-300">
                      {tier.features.map((feature) => <li key={feature}>• {feature}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {admin && (
            <section className="card">
              <h3 className="text-xl font-semibold">Admin Panel · Multi-tenant MRR</h3>
              <p className="text-sm text-slate-400">Total MRR: {currency.format(admin.totalMRR)}</p>
              <div className="mt-3 space-y-2">
                {admin.tenants.map((tenant) => (
                  <div key={tenant.tenant} className="panel flex justify-between gap-4">
                    <p>{tenant.tenant}</p>
                    <p>{tenant.status} · {currency.format(tenant.mrr)} · renews {tenant.renewalDate}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function ValueCard({ title, value, sub }) {
  return (
    <article className="panel">
      <p className="text-xs uppercase tracking-wide text-slate-400">{title}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
      <p className="text-sm text-slate-400 mt-1">{sub}</p>
    </article>
  );
}
