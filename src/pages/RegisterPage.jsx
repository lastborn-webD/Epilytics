import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Activity, Building2, User, Lock, ChevronRight, ChevronLeft, Eye, EyeOff, Check, Globe, Mail, Phone } from 'lucide-react';
import { mockAuthService } from '../services/mockData';

const orgTypes = [
  'World Health Organization',
  'Ministry of Health',
  'Non-Governmental Organization',
  'University / Research Institution',
  'Public Health Program',
  'Hospital / Healthcare System',
  'International Aid Organization',
  'Government Agency',
  'Other',
];

const countries = [
  'Nigeria', 'Ethiopia', 'Democratic Republic of Congo', 'Tanzania', 'Ghana', 'Kenya',
  'Uganda', 'Mozambique', 'Madagascar', 'Cameroon', 'Ivory Coast', 'Niger', 'Burkina Faso',
  'Mali', 'Senegal', 'Zimbabwe', 'Rwanda', 'Benin', 'Sierra Leone', 'Togo',
  'Switzerland', 'United States', 'United Kingdom', 'France', 'Germany', 'India',
  'Brazil', 'Australia', 'Canada', 'Japan', 'South Africa', 'Egypt',
];

const steps = [
  { id: 1, title: 'Organization', icon: Building2 },
  { id: 2, title: 'Personal Info', icon: User },
  { id: 3, title: 'Security', icon: Lock },
];

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors }, trigger, getValues } = useForm({
    mode: 'onChange',
  });

  const password = watch('password');

  const stepFields = {
    1: ['orgName', 'orgType', 'country', 'orgEmail'],
    2: ['firstName', 'lastName', 'email', 'phone', 'jobTitle'],
    3: ['password', 'confirmPassword'],
  };

  const nextStep = async () => {
    const valid = await trigger(stepFields[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, 3));
  };

  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const orgData = {
        orgName: data.orgName,
        orgType: data.orgType,
        country: data.country,
        orgEmail: data.orgEmail,
        website: data.website,
      };
      const userData = {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        jobTitle: data.jobTitle,
      };

      await mockAuthService.register(data.email, data.password, userData, orgData);
      toast.success('Registration successful! Your organization is pending approval.', { duration: 5000 });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: '' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    const levels = [
      { score: 0, label: '', color: '' },
      { score: 1, label: 'Weak', color: 'bg-red-500' },
      { score: 2, label: 'Fair', color: 'bg-amber-500' },
      { score: 3, label: 'Good', color: 'bg-blue-500' },
      { score: 4, label: 'Strong', color: 'bg-emerald-500' },
    ];
    return levels[score];
  };

  const pwdStrength = getPasswordStrength(password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-xl relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/30">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              Epil<span className="text-sky-400">ytics</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-2">Public Health Research Platform</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Plus Jakarta Sans' }}>Register Your Organization</h1>
            <p className="text-slate-400 text-sm">Step {currentStep} of 3 — {steps[currentStep - 1].title}</p>
          </div>

          {/* Stepper */}
          <div className="flex items-center justify-center gap-0 mb-8">
            {steps.map((step, i) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={{
                      backgroundColor: currentStep > step.id ? '#22c55e' : currentStep === step.id ? '#0ea5e9' : '#334155',
                    }}
                    className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all"
                    style={{
                      borderColor: currentStep >= step.id ? 'transparent' : '#475569',
                    }}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <step.icon className="w-4 h-4 text-white" />
                    )}
                  </motion.div>
                  <span className={`text-xs mt-1 font-medium ${currentStep >= step.id ? 'text-white' : 'text-slate-500'}`}>{step.title}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 mb-4 transition-all ${currentStep > step.id ? 'bg-emerald-500' : 'bg-slate-600'}`} />
                )}
              </React.Fragment>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {/* Step 1: Organization */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Organization Name *</label>
                    <input
                      {...register('orgName', { required: 'Organization name is required' })}
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                      placeholder="e.g. World Health Organization"
                    />
                    {errors.orgName && <p className="text-red-400 text-xs mt-1">{errors.orgName.message}</p>}
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Organization Type *</label>
                    <select
                      {...register('orgType', { required: 'Organization type is required' })}
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                    >
                      <option value="">Select type...</option>
                      {orgTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.orgType && <p className="text-red-400 text-xs mt-1">{errors.orgType.message}</p>}
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Country *</label>
                    <select
                      {...register('country', { required: 'Country is required' })}
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                    >
                      <option value="">Select country...</option>
                      {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country.message}</p>}
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Organization Email *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('orgEmail', {
                          required: 'Organization email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' }
                        })}
                        type="email"
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="org@organization.org"
                      />
                    </div>
                    {errors.orgEmail && <p className="text-red-400 text-xs mt-1">{errors.orgEmail.message}</p>}
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Website <span className="text-slate-500">(Optional)</span></label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('website')}
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="https://www.organization.org"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Personal Info */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-1.5">First Name *</label>
                      <input
                        {...register('firstName', { required: 'First name is required' })}
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="John"
                      />
                      {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <label className="block text-slate-300 text-sm font-medium mb-1.5">Last Name *</label>
                      <input
                        {...register('lastName', { required: 'Last name is required' })}
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="Doe"
                      />
                      {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
                        })}
                        type="email"
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="john.doe@example.com"
                      />
                    </div>
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('phone', { required: 'Phone number is required' })}
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Job Title *</label>
                    <input
                      {...register('jobTitle', { required: 'Job title is required' })}
                      className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                      placeholder="e.g. Epidemiologist, Research Director"
                    />
                    {errors.jobTitle && <p className="text-red-400 text-xs mt-1">{errors.jobTitle.message}</p>}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Security */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Password *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('password', {
                          required: 'Password is required',
                          minLength: { value: 8, message: 'At least 8 characters' },
                        })}
                        type={showPassword ? 'text' : 'password'}
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-10 pr-12 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="Create a strong password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}

                    {/* Password strength */}
                    {password && (
                      <div className="mt-2">
                        <div className="flex gap-1 mb-1">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className={`h-1.5 flex-1 rounded-full transition-all ${i <= pwdStrength.score ? pwdStrength.color : 'bg-slate-600'}`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-slate-400">Strength: <span className="font-medium text-white">{pwdStrength.label}</span></p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-1.5">Confirm Password *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        {...register('confirmPassword', {
                          required: 'Please confirm your password',
                          validate: (v) => v === password || 'Passwords do not match',
                        })}
                        type={showConfirm ? 'text' : 'password'}
                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-10 pr-12 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:bg-slate-700 transition-all"
                        placeholder="Confirm your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
                  </div>

                  <div className="bg-sky-500/10 border border-sky-500/20 rounded-xl p-4">
                    <p className="text-sky-300 text-xs leading-relaxed">
                      By registering, your organization will be created with <strong>Pending</strong> status. 
                      Platform administrators will review and approve your workspace within 24 hours.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <input type="checkbox" {...register('terms', { required: 'Accept terms to continue' })} className="mt-1 accent-sky-500" id="terms" />
                    <label htmlFor="terms" className="text-slate-400 text-sm">
                      I agree to the <a href="#" className="text-sky-400 hover:underline">Terms of Service</a> and <a href="#" className="text-sky-400 hover:underline">Privacy Policy</a>
                    </label>
                  </div>
                  {errors.terms && <p className="text-red-400 text-xs">{errors.terms.message}</p>}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex gap-3 mt-8">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-700/50 border border-slate-600 text-slate-300 py-3 rounded-xl font-semibold hover:bg-slate-700 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-sky-500/30 transition-all"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-sky-500/30 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Registering...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" /> Complete Registration
                    </>
                  )}
                </button>
              )}
            </div>
          </form>

          <p className="text-center text-slate-500 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-sky-400 font-medium hover:text-sky-300">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
