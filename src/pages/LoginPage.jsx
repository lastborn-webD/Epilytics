import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Eye, EyeOff, Lock, Mail, Activity } from 'lucide-react';
import { mockAuthService, tenantService } from '../services/mockData';
import useAuthStore from '../store/authStore';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingMsg, setPendingMsg] = useState('');
  const [suspendedMsg, setSuspendedMsg] = useState('');
  const navigate = useNavigate();
  const { setUser, setTenant } = useAuthStore();

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setPendingMsg('');
    setSuspendedMsg('');

    try {
      const { user, tenant } = await mockAuthService.login(data.email, data.password);

      // Super Admin
      if (user.role === 'super_admin') {
        setUser(user);
        setTenant(null);
        toast.success('Welcome back, Administrator!');
        navigate('/admin');
        return;
      }

      // Check tenant status
      if (tenant.status === 'suspended') {
        setSuspendedMsg('Your organization has been suspended. Please contact support.');
        setIsLoading(false);
        return;
      }

      if (tenant.status === 'pending') {
        setPendingMsg('Your organization is awaiting approval. Auto-approving in 2 seconds...');
        setUser(user);
        setTenant(tenant);

        // Auto-approve after 2 seconds
        setTimeout(async () => {
          const approved = await tenantService.approveTenant(tenant.tenantId);
          setTenant(approved);
          toast.success('Organization approved! Welcome to Epilytics.');
          navigate('/dashboard');
        }, 2000);
        return;
      }

      // Approved
      setUser(user);
      setTenant(tenant);
      toast.success(`Welcome back, ${user.firstName}!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Outer background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/50 via-black to-pink-900/30" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex relative z-10"
        style={{ minHeight: '580px' }}
      >
        {/* Left Panel - Visual */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-sky-900 to-emerald-900" />
          <div className="absolute inset-0">
            {/* Animated circles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${80 + i * 60}px`,
                  height: `${80 + i * 60}px`,
                  border: '1px solid rgba(14, 165, 233, 0.2)',
                  left: '50%',
                  top: '45%',
                  transform: 'translate(-50%, -50%)',
                }}
                animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}

            {/* Floating cards */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-16 left-8 bg-white/10 backdrop-blur border border-white/20 rounded-xl p-3 text-white"
            >
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-semibold">Disease Tracker</span>
              </div>
              <div className="text-2xl font-bold">2.4M</div>
              <div className="text-xs text-slate-300">Cases monitored</div>
            </motion.div>

            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute bottom-20 right-8 bg-white/10 backdrop-blur border border-white/20 rounded-xl p-3 text-white"
            >
              <div className="text-xs text-emerald-400 font-semibold mb-1">✓ AI Analysis Complete</div>
              <div className="text-xs text-slate-300">Schistosomiasis report ready</div>
            </motion.div>
          </div>

          <div className="relative z-10 flex flex-col justify-end p-10 text-white">
            <div className="mb-3 flex items-center gap-2">
              <div className="w-10 h-10 bg-sky-500/30 backdrop-blur border border-sky-500/30 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-sky-400" />
              </div>
              <span className="text-lg font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Epil<span className="text-sky-400">ytics</span>
              </span>
            </div>
            <h2 className="text-4xl font-bold mb-3 leading-tight" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              Advancing<br />Global Health<br />Intelligence
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              AI-powered surveillance and research tools for the world's most critical public health challenges.
            </p>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-12">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Epil<span className="text-sky-500">ytics</span></span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>Welcome Back</h1>
          <p className="text-gray-500 text-sm mb-8">Enter your credentials to access your workspace</p>

          {/* Status messages */}
          {pendingMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-xl"
            >
              <div className="flex items-start gap-2">
                <div className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mt-0.5" />
                <p className="text-amber-700 text-sm">{pendingMsg}</p>
              </div>
            </motion.div>
          )}

          {suspendedMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl"
            >
              <p className="text-red-700 text-sm font-medium">⚠️ {suspendedMsg}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
                  })}
                  type="email"
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all bg-gray-50"
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  {...register('password', { required: 'Password is required' })}
                  type={showPassword ? 'text' : 'password'}
                  className="w-full border border-gray-200 rounded-xl pl-10 pr-12 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all bg-gray-50"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" {...register('remember')} className="accent-sky-500 w-4 h-4 rounded" />
                <span className="text-gray-600 text-sm">Remember me</span>
              </label>
              <button type="button" className="text-sky-600 text-sm font-medium hover:text-sky-700">
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gray-900 text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-sky-50 border border-sky-100 rounded-xl">
            <p className="text-sky-700 text-xs font-semibold mb-2">Demo Credentials:</p>
            <p className="text-sky-600 text-xs">Admin: <strong>admin@epilytics.com</strong> / <strong>but-you-8Oi</strong></p>
            <p className="text-sky-600 text-xs mt-1">Or register a new organization to test the full flow.</p>
          </div>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-sky-600 font-semibold hover:text-sky-700">Sign Up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
