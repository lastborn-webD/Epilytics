import { v4 as uuidv4 } from 'uuid';

// In-memory mock database
let mockDB = {
  users: {},
  tenants: {},
  subscriptions: {},
  projects: {},
  datasets: {},
  reports: {},
  notifications: {},
  activities: {},
  auditLogs: {},
  aiConversations: {},
  branding: {},
};

// Super Admin account
const SUPER_ADMIN = {
  uid: 'super-admin-001',
  email: 'admin@epilytics.com',
  role: 'super_admin',
  firstName: 'Platform',
  lastName: 'Administrator',
  tenantId: null,
  createdAt: new Date().toISOString(),
};

// Pre-populate with sample tenants
const sampleTenantId1 = 'tenant-who-001';
const sampleTenantId2 = 'tenant-moh-002';

mockDB.tenants[sampleTenantId1] = {
  id: sampleTenantId1,
  tenantId: sampleTenantId1,
  name: 'World Health Organization',
  type: 'International Organization',
  country: 'Switzerland',
  email: 'who@who.int',
  website: 'https://www.who.int',
  status: 'approved',
  plan: 'enterprise',
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  userCount: 45,
};

mockDB.tenants[sampleTenantId2] = {
  id: sampleTenantId2,
  tenantId: sampleTenantId2,
  name: 'Ministry of Health Nigeria',
  type: 'Government Ministry',
  country: 'Nigeria',
  email: 'info@health.gov.ng',
  website: 'https://www.health.gov.ng',
  status: 'approved',
  plan: 'professional',
  createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  userCount: 18,
};

mockDB.branding[sampleTenantId1] = {
  tenantId: sampleTenantId1,
  logo: null,
  primaryColor: '#0ea5e9',
  secondaryColor: '#0284c7',
  accentColor: '#22c55e',
  sidebarStyle: 'dark',
  welcomeMessage: 'Welcome to WHO Epilytics Workspace',
  themeMode: 'light',
};

mockDB.branding[sampleTenantId2] = {
  tenantId: sampleTenantId2,
  logo: null,
  primaryColor: '#10b981',
  secondaryColor: '#059669',
  accentColor: '#3b82f6',
  sidebarStyle: 'light',
  welcomeMessage: 'Welcome to MoH Nigeria Research Hub',
  themeMode: 'light',
};

// Auth service mock
export const mockAuthService = {
  currentUser: null,
  sessions: {
    'admin@epilytics.com': {
      password: 'but-you-8Oi',
      uid: 'super-admin-001',
    },
  },

  register: async (email, password, userData, orgData) => {
    await delay(1000);

    if (mockAuthService.sessions[email]) {
      throw new Error('Email already in use');
    }

    const uid = uuidv4();
    const tenantId = uuidv4();

    // Create auth session
    mockAuthService.sessions[email] = { password, uid };

    // Create tenant
    const tenant = {
      id: tenantId,
      tenantId,
      name: orgData.orgName,
      type: orgData.orgType,
      country: orgData.country,
      email: orgData.orgEmail,
      website: orgData.website || '',
      status: 'pending',
      plan: 'free',
      createdAt: new Date().toISOString(),
      userCount: 1,
    };
    mockDB.tenants[tenantId] = tenant;

    // Create user
    const user = {
      uid,
      tenantId,
      email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      jobTitle: userData.jobTitle,
      role: 'admin',
      createdAt: new Date().toISOString(),
    };
    mockDB.users[uid] = user;

    // Create default branding
    mockDB.branding[tenantId] = {
      tenantId,
      logo: null,
      primaryColor: '#0ea5e9',
      secondaryColor: '#0284c7',
      accentColor: '#22c55e',
      sidebarStyle: 'dark',
      welcomeMessage: `Welcome to ${orgData.orgName} Workspace`,
      themeMode: 'light',
    };

    // Create subscription
    mockDB.subscriptions[tenantId] = {
      tenantId,
      plan: 'free',
      status: 'active',
      startDate: new Date().toISOString(),
      maxUsers: 5,
      maxProjects: 3,
      storage: '1GB',
    };

    // Audit log
    const logId = uuidv4();
    mockDB.auditLogs[logId] = {
      id: logId,
      tenantId,
      action: 'TENANT_REGISTERED',
      userId: uid,
      timestamp: new Date().toISOString(),
      details: `Organization ${orgData.orgName} registered`,
    };

    return { uid, tenantId };
  },

  login: async (email, password) => {
    await delay(800);

    const session = mockAuthService.sessions[email];
    if (!session) throw new Error('Invalid email or password');
    if (session.password !== password) throw new Error('Invalid email or password');

    // Super admin
    if (email === 'admin@epilytics.com') {
      return { user: SUPER_ADMIN, tenant: null };
    }

    const user = mockDB.users[session.uid];
    if (!user) throw new Error('User record not found');

    const tenant = mockDB.tenants[user.tenantId];
    if (!tenant) throw new Error('Tenant not found');

    return { user, tenant };
  },

  resetPassword: async (email) => {
    await delay(500);
    if (!mockAuthService.sessions[email]) throw new Error('Email not found');
    return true;
  },
};

// Tenant service
export const tenantService = {
  approveTenant: async (tenantId) => {
    await delay(2000);
    if (mockDB.tenants[tenantId]) {
      mockDB.tenants[tenantId].status = 'approved';
    }
    return mockDB.tenants[tenantId];
  },

  suspendTenant: async (tenantId) => {
    await delay(500);
    if (mockDB.tenants[tenantId]) {
      mockDB.tenants[tenantId].status = 'suspended';
    }
    return mockDB.tenants[tenantId];
  },

  getAllTenants: async () => {
    await delay(500);
    return Object.values(mockDB.tenants);
  },

  getTenant: async (tenantId) => {
    await delay(300);
    return mockDB.tenants[tenantId];
  },

  updateBranding: async (tenantId, branding) => {
    await delay(500);
    mockDB.branding[tenantId] = { ...mockDB.branding[tenantId], ...branding };
    return mockDB.branding[tenantId];
  },

  getBranding: async (tenantId) => {
    await delay(200);
    return mockDB.branding[tenantId] || {
      tenantId,
      primaryColor: '#0ea5e9',
      secondaryColor: '#0284c7',
      accentColor: '#22c55e',
      themeMode: 'light',
    };
  },

  deleteTenant: async (tenantId) => {
    await delay(500);
    delete mockDB.tenants[tenantId];
    return true;
  },
};

// User service
export const userService = {
  getAllUsers: async () => {
    await delay(500);
    return Object.values(mockDB.users);
  },

  getUsersByTenant: async (tenantId) => {
    await delay(300);
    return Object.values(mockDB.users).filter((u) => u.tenantId === tenantId);
  },
};

// Project service
export const projectService = {
  getProjects: async (tenantId) => {
    await delay(400);
    const sampleProjects = [
      {
        id: uuidv4(),
        tenantId,
        title: 'Schistosomiasis Prevalence Study - West Africa',
        description: 'Longitudinal study tracking schistosomiasis prevalence across 5 countries',
        status: 'active',
        disease: 'Schistosomiasis',
        startDate: '2024-01-15',
        endDate: '2025-12-31',
        lead: 'Dr. Amina Okonkwo',
        participants: 1240,
        progress: 67,
      },
      {
        id: uuidv4(),
        tenantId,
        title: 'Trachoma Elimination Program Assessment',
        description: 'Post-intervention assessment of trachoma elimination targets',
        status: 'active',
        disease: 'Trachoma',
        startDate: '2024-03-01',
        endDate: '2024-12-31',
        lead: 'Dr. James Mwangi',
        participants: 890,
        progress: 45,
      },
      {
        id: uuidv4(),
        tenantId,
        title: 'Lymphatic Filariasis MDA Coverage Analysis',
        description: 'Analysis of mass drug administration coverage rates',
        status: 'completed',
        disease: 'Lymphatic Filariasis',
        startDate: '2023-06-01',
        endDate: '2024-06-30',
        lead: 'Dr. Sarah Chen',
        participants: 3500,
        progress: 100,
      },
    ];
    return sampleProjects;
  },

  createProject: async (tenantId, projectData) => {
    await delay(600);
    const project = { id: uuidv4(), tenantId, ...projectData, createdAt: new Date().toISOString() };
    mockDB.projects[project.id] = project;
    return project;
  },
};

// Report service
export const reportService = {
  getReports: async (tenantId) => {
    await delay(400);
    return [
      {
        id: uuidv4(),
        tenantId,
        title: 'Q3 2024 NTD Surveillance Report',
        type: 'Surveillance',
        status: 'ready',
        size: '3.2 MB',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: uuidv4(),
        tenantId,
        title: 'Annual Schistosomiasis Treatment Coverage 2024',
        type: 'Annual',
        status: 'ready',
        size: '5.8 MB',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: uuidv4(),
        tenantId,
        title: 'Trachoma Elimination Progress Q2 2024',
        type: 'Quarterly',
        status: 'ready',
        size: '2.1 MB',
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: uuidv4(),
        tenantId,
        title: 'Geographic Distribution Analysis - LF Endemic Zones',
        type: 'Analysis',
        status: 'generating',
        size: null,
        createdAt: new Date().toISOString(),
      },
    ];
  },
};

// AI conversation service
export const aiService = {
  conversations: {},

  getConversations: async (tenantId) => {
    await delay(300);
    return Object.values(aiService.conversations).filter((c) => c.tenantId === tenantId);
  },

  createConversation: async (tenantId, title) => {
    const id = uuidv4();
    const conv = { id, tenantId, title, messages: [], createdAt: new Date().toISOString() };
    aiService.conversations[id] = conv;
    return conv;
  },

  sendMessage: async (conversationId, message, tenantId) => {
    await delay(1500);
    const responses = [
      `Based on the epidemiological data for the region, the prevalence of schistosomiasis shows a **declining trend** of approximately 12% over the past 3 years, which correlates strongly with the MDA program rollout.\n\n**Key findings:**\n- Treatment coverage reached 78% in high-endemic zones\n- Re-infection rates decreased by 34% in school-age children\n- Geographic clusters remain in riverine communities\n\n**Recommendations:**\n1. Intensify WASH interventions in identified hotspot zones\n2. Expand snail control programs to upstream tributaries\n3. Integrate school-based screening with treatment programs`,
      `The statistical analysis of your dataset reveals several significant patterns:\n\n**Age Distribution Analysis:**\n- Children 5-14 years: Highest burden (42% of cases)\n- Adults 25-40: Secondary peak due to occupational exposure\n- Elderly (>60): Lowest prevalence but highest morbidity\n\n**Gender Distribution:**\n- Male: 58% of reported cases\n- Female: 42%\n- Differential likely driven by occupational water contact patterns\n\n**Statistical Significance:** p < 0.001 across all age groups`,
      `I've analyzed your research notes and can provide the following policy recommendations:\n\n## Policy Framework for NTD Elimination\n\n### Short-term Actions (0-12 months)\n- Scale up preventive chemotherapy coverage to ≥75% of at-risk population\n- Establish community health worker networks in endemic districts\n\n### Medium-term Strategies (1-3 years)\n- Integrate NTD programs with existing primary healthcare infrastructure\n- Implement digital surveillance systems for real-time reporting\n\n### Long-term Goals (3-5 years)\n- Achieve WHO elimination targets by 2030\n- Develop sustainable domestic financing mechanisms`,
    ];

    const response = responses[Math.floor(Math.random() * responses.length)];

    if (aiService.conversations[conversationId]) {
      aiService.conversations[conversationId].messages.push(
        { role: 'user', content: message, timestamp: new Date().toISOString() },
        { role: 'assistant', content: response, timestamp: new Date().toISOString() }
      );
    }

    return response;
  },
};

// Audit log service
export const auditService = {
  getLogs: async () => {
    await delay(400);
    const sampleLogs = [
      { id: uuidv4(), action: 'TENANT_REGISTERED', userId: 'user-1', details: 'WHO registered', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
      { id: uuidv4(), action: 'TENANT_APPROVED', userId: 'super-admin-001', details: 'WHO approved', timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString() },
      { id: uuidv4(), action: 'USER_LOGIN', userId: 'user-1', details: 'User logged in from 192.168.1.1', timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString() },
      { id: uuidv4(), action: 'REPORT_GENERATED', userId: 'user-2', details: 'Q3 NTD Report generated', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString() },
      { id: uuidv4(), action: 'AI_QUERY', userId: 'user-1', details: 'AI research assistant queried', timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
      { id: uuidv4(), action: 'SUBSCRIPTION_UPGRADED', userId: 'user-2', details: 'Plan upgraded to Professional', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
    ];
    return [...sampleLogs, ...Object.values(mockDB.auditLogs)].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  },
};

// Surveillance data
export const surveillanceData = {
  getDiseaseTrends: () => [
    { month: 'Jan', schistosomiasis: 4200, trachoma: 2800, onchocerciasis: 1900, lf: 3100 },
    { month: 'Feb', schistosomiasis: 3800, trachoma: 2600, onchocerciasis: 1750, lf: 2900 },
    { month: 'Mar', schistosomiasis: 3600, trachoma: 2400, onchocerciasis: 1800, lf: 2700 },
    { month: 'Apr', schistosomiasis: 3400, trachoma: 2200, onchocerciasis: 1650, lf: 2600 },
    { month: 'May', schistosomiasis: 3200, trachoma: 2100, onchocerciasis: 1600, lf: 2500 },
    { month: 'Jun', schistosomiasis: 3000, trachoma: 1900, onchocerciasis: 1500, lf: 2300 },
    { month: 'Jul', schistosomiasis: 2800, trachoma: 1800, onchocerciasis: 1400, lf: 2100 },
    { month: 'Aug', schistosomiasis: 2600, trachoma: 1750, onchocerciasis: 1350, lf: 2000 },
    { month: 'Sep', schistosomiasis: 2500, trachoma: 1600, onchocerciasis: 1300, lf: 1900 },
    { month: 'Oct', schistosomiasis: 2400, trachoma: 1500, onchocerciasis: 1250, lf: 1800 },
    { month: 'Nov', schistosomiasis: 2300, trachoma: 1400, onchocerciasis: 1200, lf: 1700 },
    { month: 'Dec', schistosomiasis: 2100, trachoma: 1300, onchocerciasis: 1150, lf: 1600 },
  ],

  getAgeDistribution: () => [
    { age: '0-4', cases: 1200 },
    { age: '5-9', cases: 2800 },
    { age: '10-14', cases: 3400 },
    { age: '15-19', cases: 2100 },
    { age: '20-29', cases: 1800 },
    { age: '30-44', cases: 1400 },
    { age: '45-59', cases: 900 },
    { age: '60+', cases: 600 },
  ],

  getGenderDistribution: () => [
    { name: 'Male', value: 58, color: '#0ea5e9' },
    { name: 'Female', value: 42, color: '#ec4899' },
  ],

  getTreatmentCoverage: () => [
    { country: 'Nigeria', coverage: 72, target: 80 },
    { country: 'Ethiopia', coverage: 68, target: 75 },
    { country: 'DRC', coverage: 55, target: 75 },
    { country: 'Tanzania', coverage: 81, target: 80 },
    { country: 'Ghana', coverage: 88, target: 85 },
    { country: 'Kenya', coverage: 75, target: 80 },
  ],

  getRegionalData: () => [
    { region: 'West Africa', cases: 12400, treated: 9100, coverage: 73 },
    { region: 'East Africa', cases: 8900, treated: 7200, coverage: 81 },
    { region: 'Central Africa', cases: 6700, treated: 3800, coverage: 57 },
    { region: 'South Africa', cases: 3200, treated: 2800, coverage: 88 },
    { region: 'North Africa', cases: 1800, treated: 1500, coverage: 83 },
  ],
};

// Platform analytics
export const platformAnalytics = {
  getStats: () => ({
    totalTenants: Object.keys(mockDB.tenants).length + 2,
    activeTenants: Object.values(mockDB.tenants).filter((t) => t.status === 'approved').length + 2,
    pendingTenants: Object.values(mockDB.tenants).filter((t) => t.status === 'pending').length,
    totalUsers: Object.keys(mockDB.users).length + 63,
    totalRevenue: 48750,
    monthlyGrowth: 12.4,
    aiRequests: 2840,
    reportsGenerated: 156,
  }),

  getRevenueData: () => [
    { month: 'Jan', revenue: 28000 },
    { month: 'Feb', revenue: 31000 },
    { month: 'Mar', revenue: 34000 },
    { month: 'Apr', revenue: 36000 },
    { month: 'May', revenue: 39000 },
    { month: 'Jun', revenue: 42000 },
    { month: 'Jul', revenue: 44000 },
    { month: 'Aug', revenue: 46000 },
    { month: 'Sep', revenue: 47000 },
    { month: 'Oct', revenue: 48750 },
  ],

  getPlanDistribution: () => [
    { name: 'Free', value: 45, color: '#94a3b8' },
    { name: 'Professional', value: 35, color: '#0ea5e9' },
    { name: 'Enterprise', value: 20, color: '#8b5cf6' },
  ],
};

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export { mockDB };
