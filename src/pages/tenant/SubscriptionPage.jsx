import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Crown, ArrowRight, CreditCard, Building, Users, Database, Brain, FileText, Globe } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { toast } from 'sonner';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: { monthly: 0, yearly: 0 },
    description: 'Perfect for getting started',
    icon: Zap,
    color: '#64748b',
    features: [
      { label: '5 Users', included: true },
      { label: '3 Projects', included: true },
      { label: '1GB Storage', included: true },
      { label: 'Basic Analytics', included: true },
      { label: 'Limited AI Queries (10/month)', included: true },
      { label: 'NTD Surveillance', included: true },
      { label: 'Advanced Analytics', included: false },
      { label: 'AI Research Assistant', included: false },
      { label: 'Report Generator', included: false },
      { label: 'Priority Support', included: false },
      { label: 'Custom Branding', included: false },
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: { monthly: 299, yearly: 239 },
    description: 'For research institutions & NGOs',
    icon: Shield,
    color: '#0ea5e9',
    highlighted: true,
    features: [
      { label: '50 Users', included: true },
      { label: 'Unlimited Projects', included: true },
      { label: '20GB Storage', included: true },
      { label: 'Advanced Analytics', included: true },
      { label: 'AI Queries (500/month)', included: true },
      { label: 'NTD Surveillance', included: true },
      { label: 'Advanced Analytics', included: true },
      { label: 'AI Research Assistant', included: true },
      { label: 'Report Generator', included: true },
      { label: 'Priority Support', included: true },
      { label: 'Custom Branding', included: false },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: { monthly: null, yearly: null },
    description: 'For WHO, Ministries & large orgs',
    icon: Crown,
    color: '#8b5cf6',
    features: [
      { label: 'Unlimited Users', included: true },
      { label: 'Unlimited Projects', included: true },
      { label: 'Unlimited Storage', included: true },
      { label: 'Advanced AI', included: true },
      { label: 'Unlimited AI Queries', included: true },
      { label: 'NTD Surveillance', included: true },
      { label: 'Advanced Analytics', included: true },
      { label: 'AI Research Assistant', included: true },
      { label: 'Report Generator', included: true },
      { label: 'Dedicated Support & SLA', included: true },
      { label: 'Custom Branding', included: true },
    ],
  },
];

const featureTable = [
  { feature: 'Users', free: '5', pro: '50', enterprise: 'Unlimited' },
  { feature: 'Projects', free: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Storage', free: '1GB', pro: '20GB', enterprise: 'Unlimited' },
  { feature: 'AI Queries/Month', free: '10', pro: '500', enterprise: 'Unlimited' },
  { feature: 'NTD Surveillance', free: true, pro: true, enterprise: true },
  { feature: 'Basic Analytics', free: true, pro: true, enterprise: true },
  { feature: 'Advanced Analytics', free: false, pro: true, enterprise: true },
  { feature: 'AI Research Assistant', free: false, pro: true, enterprise: true },
  { feature: 'Custom Report Generator', free: false, pro: true, enterprise: true },
  { feature: 'Custom Branding', free: false, pro: false, enterprise: true },
  { feature: 'Multi-team Collaboration', free: false, pro: true, enterprise: true },
  { feature: 'API Access', free: false, pro: true, enterprise: true },
  { feature: 'Dedicated Support', free: false, pro: false, enterprise: true },
  { feature: 'SLA Guarantee', free: false, pro: false, enterprise: true },
];

export default function SubscriptionPage() {
  const { tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [billing, setBilling] = useState('monthly');
  const [upgrading, setUpgrading] = useState(null);
  const currentPlan = tenant?.plan || 'free';
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  const handleUpgrade = async (planId) => {
    if (planId === 'enterprise') {
      toast.info('Contact our sales team at sales@epilytics.com');
      return;
    }
    setUpgrading(planId);
    await new Promise((r) => setTimeout(r, 1500));
    setUpgrading(null);
    toast.success(`Upgraded to ${planId.charAt(0).toUpperCase() + planId.slice(1)} plan!`);
  };

  const currentPlanInfo = plans.find((p) => p.id === currentPlan);

  return (
    <div className={`p-6 space-y-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>Subscription Management</h1>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Manage your plan, billing, and feature access</p>
      </div>

      {/* Current Plan Card */}
      <div className={`p-6 rounded-2xl border-2 ${darkMode ? 'bg-slate-800 border-slate-600' : 'bg-gradient-to-r from-sky-50 to-blue-50 border-sky-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${currentPlanInfo?.color}20` }}>
              {currentPlanInfo && <currentPlanInfo.icon className="w-7 h-7" style={{ color: currentPlanInfo.color }} />}
            </div>
            <div>
              <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Current Plan</p>
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)}</h2>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Active</span>
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Renews on Jan 1, 2025</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {currentPlan === 'free' ? '$0' : currentPlan === 'professional' ? '$299' : 'Custom'}
            </div>
            {currentPlan !== 'enterprise' && <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>/month</p>}
          </div>
        </div>

        <div className={`grid grid-cols-3 gap-4 mt-5 pt-5 border-t ${darkMode ? 'border-slate-700' : 'border-sky-200'}`}>
          {[
            { icon: Users, label: 'Users', value: currentPlan === 'free' ? '5 max' : currentPlan === 'professional' ? '50 max' : 'Unlimited' },
            { icon: Database, label: 'Storage', value: currentPlan === 'free' ? '1GB' : currentPlan === 'professional' ? '20GB' : 'Unlimited' },
            { icon: Brain, label: 'AI Queries', value: currentPlan === 'free' ? '10/mo' : currentPlan === 'professional' ? '500/mo' : 'Unlimited' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <item.icon className={`w-5 h-5 mx-auto mb-1 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`} />
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{item.label}</p>
              <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Billing Toggle */}
      <div className="text-center">
        <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Choose Your Plan
        </h2>
        <p className={`${darkMode ? 'text-slate-400' : 'text-gray-500'} mb-6`}>
          Transparent pricing for every organization size
        </p>

        <div className={`inline-flex items-center gap-1 p-1 rounded-full border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-100 border-gray-200'}`}>
          <button
            onClick={() => setBilling('monthly')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${billing === 'monthly' ? 'bg-white text-gray-900 shadow' : darkMode ? 'text-slate-400' : 'text-gray-500'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling('yearly')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${billing === 'yearly' ? 'text-white shadow' : darkMode ? 'text-slate-400' : 'text-gray-500'}`}
            style={billing === 'yearly' ? { background: primaryColor } : {}}
          >
            Yearly
            <span className="ml-2 text-xs bg-amber-400 text-amber-900 px-1.5 py-0.5 rounded-full font-bold">Save 20%</span>
          </button>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, i) => {
          const isCurrentPlan = plan.id === currentPlan;
          const price = billing === 'yearly' ? plan.price.yearly : plan.price.monthly;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-3xl p-7 relative border-2 transition-all ${
                plan.highlighted
                  ? 'shadow-2xl scale-105'
                  : darkMode ? 'border-slate-700' : 'border-gray-200'
              } ${darkMode ? 'bg-slate-800' : 'bg-white'}`}
              style={plan.highlighted ? { borderColor: plan.color, boxShadow: `0 20px 60px ${plan.color}25` } : {}}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-4 py-1.5 rounded-full" style={{ background: plan.color }}>
                  MOST POPULAR
                </div>
              )}
              {isCurrentPlan && (
                <div className="absolute -top-4 right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Current
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${plan.color}20` }}>
                  <plan.icon className="w-6 h-6" style={{ color: plan.color }} />
                </div>
                <div>
                  <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{plan.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {price === null ? 'Custom' : price === 0 ? 'Free' : `$${price}`}
                  </span>
                  {price !== null && price !== 0 && (
                    <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>/{billing === 'yearly' ? 'mo, billed yearly' : 'month'}</span>
                  )}
                </div>
              </div>

              <button
                onClick={() => handleUpgrade(plan.id)}
                disabled={isCurrentPlan || upgrading === plan.id}
                className={`w-full py-3 rounded-xl font-semibold text-sm mb-6 flex items-center justify-center gap-2 transition-all ${
                  isCurrentPlan
                    ? darkMode ? 'bg-slate-700 text-slate-400 cursor-default' : 'bg-gray-100 text-gray-400 cursor-default'
                    : 'text-white hover:shadow-lg hover:-translate-y-0.5'
                }`}
                style={!isCurrentPlan ? { background: `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)` } : {}}
              >
                {upgrading === plan.id ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                ) : isCurrentPlan ? 'Current Plan' :
                  plan.id === 'enterprise' ? 'Contact Sales' :
                  `Upgrade to ${plan.name}`}
                {!isCurrentPlan && !upgrading && <ArrowRight className="w-4 h-4" />}
              </button>

              <ul className="space-y-2.5">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${feature.included ? '' : 'opacity-40'}`}
                      style={{ background: feature.included ? `${plan.color}20` : '#94a3b820' }}>
                      <Check className="w-3 h-3" style={{ color: feature.included ? plan.color : '#94a3b8' }} />
                    </div>
                    <span className={`text-sm ${feature.included ? (darkMode ? 'text-slate-200' : 'text-gray-700') : darkMode ? 'text-slate-600 line-through' : 'text-gray-300 line-through'}`}>
                      {feature.label}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {/* Feature Comparison Table */}
      <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className={`p-5 border-b ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'}`}>
          <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Feature Comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-gray-100 bg-white'}`}>
                <th className={`text-left p-4 text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Feature</th>
                {plans.map((p) => (
                  <th key={p.id} className="p-4 text-center">
                    <span className="text-sm font-bold" style={{ color: p.color }}>{p.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureTable.map((row, i) => (
                <tr key={i} className={`border-b last:border-0 ${darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-gray-50 hover:bg-gray-50'} transition-colors`}>
                  <td className={`p-4 text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{row.feature}</td>
                  {['free', 'pro', 'enterprise'].map((plan) => (
                    <td key={plan} className="p-4 text-center">
                      {typeof row[plan] === 'boolean' ? (
                        row[plan] ? (
                          <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )
                      ) : (
                        <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{row[plan]}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contact Sales */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'} flex items-center justify-between gap-6`}>
        <div>
          <h3 className={`font-bold text-lg mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Need a Custom Solution?</h3>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
            For WHO, UN agencies, and large government ministries, we offer tailored solutions with custom contracts and dedicated infrastructure.
          </p>
        </div>
        <button className="flex-shrink-0 flex items-center gap-2 text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap" style={{ background: `linear-gradient(135deg, #8b5cf6, #7c3aed)` }}>
          <Globe className="w-4 h-4" /> Contact Sales
        </button>
      </div>
    </div>
  );
}
