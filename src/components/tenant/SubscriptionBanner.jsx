import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, X, ArrowRight } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';

export default function SubscriptionBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { tenant } = useAuthStore();
  const { darkMode } = useAppStore();

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2.5 flex items-center justify-between gap-4 flex-shrink-0">
      <div className="flex items-center gap-2 text-white">
        <Zap className="w-4 h-4 flex-shrink-0" />
        <p className="text-sm font-medium">
          You are on the <strong>Free Plan</strong> — Limited to 5 users, 3 projects & 1GB storage.
        </p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <Link
          to="/subscription"
          className="text-xs font-semibold bg-white text-sky-600 px-4 py-1.5 rounded-lg hover:bg-sky-50 transition-colors flex items-center gap-1"
        >
          Upgrade Plan <ArrowRight className="w-3 h-3" />
        </Link>
        <Link to="/subscription" className="text-xs text-sky-100 hover:text-white font-medium underline">
          Compare Plans
        </Link>
        <button onClick={() => setDismissed(true)} className="text-white/70 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
