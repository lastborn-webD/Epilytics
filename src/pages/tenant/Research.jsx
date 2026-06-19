import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FlaskConical, Plus, Search, Filter, Upload, FileText, Database,
  BookOpen, StickyNote, FolderOpen, Users, Calendar, ChevronRight,
  MoreVertical, Activity, Microscope, TrendingUp
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { projectService } from '../../services/mockData';
import { toast } from 'sonner';

const tabs = ['Studies', 'Projects', 'Datasets', 'Publications', 'Notes'];

export default function Research() {
  const { tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState('Projects');
  const [search, setSearch] = useState('');
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  useEffect(() => {
    projectService.getProjects(tenant?.tenantId).then(setProjects).catch(console.error);
  }, [tenant]);

  const handleCreateProject = async () => {
    if (!newProjectName.trim()) return;
    const project = await projectService.createProject(tenant?.tenantId, {
      title: newProjectName,
      description: 'New research project',
      status: 'active',
      disease: 'General',
      startDate: new Date().toISOString().split('T')[0],
      lead: 'Dr. Team Lead',
      participants: 0,
      progress: 0,
    });
    setProjects((prev) => [project, ...prev]);
    setNewProjectName('');
    setShowNewProject(false);
    toast.success('Project created successfully!');
  };

  const datasets = [
    { name: 'Schistosomiasis_Q4_2024.xlsx', type: 'Excel', size: '2.4MB', uploaded: '2 days ago', rows: 12450 },
    { name: 'Trachoma_Survey_West_Africa.csv', type: 'CSV', size: '890KB', uploaded: '5 days ago', rows: 6780 },
    { name: 'MDA_Coverage_Report_2024.pdf', type: 'PDF', size: '1.2MB', uploaded: '1 week ago', rows: null },
    { name: 'LF_Treatment_Data_All_Regions.csv', type: 'CSV', size: '3.1MB', uploaded: '2 weeks ago', rows: 24100 },
  ];

  const publications = [
    {
      title: 'Declining Schistosomiasis Prevalence in West Africa: Evidence from 5-Year Longitudinal Study',
      journal: 'PLOS Neglected Tropical Diseases',
      year: 2024, status: 'Published', citations: 12,
    },
    {
      title: 'Community-Based Trachoma Elimination Strategies: A Systematic Review',
      journal: 'Tropical Medicine & International Health',
      year: 2024, status: 'In Review', citations: 0,
    },
    {
      title: 'AI-Driven Surveillance for NTD Monitoring: Opportunities and Challenges',
      journal: 'The Lancet Digital Health',
      year: 2024, status: 'Draft', citations: 0,
    },
  ];

  const notes = [
    { title: 'Observations on MDA Coverage Gaps in Northern Region', date: '2024-10-28', tags: ['Schistosomiasis', 'MDA'] },
    { title: 'Meeting Notes: WHO NTD Roadmap Review Session', date: '2024-10-25', tags: ['WHO', 'Policy'] },
    { title: 'Statistical Analysis Findings - Q3 Data', date: '2024-10-20', tags: ['Statistics', 'Analysis'] },
  ];

  const filtered = projects.filter((p) => p.title?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>Research Workspace</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Manage studies, datasets, publications, and research notes</p>
        </div>
        <div className="flex gap-3">
          <button
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
          >
            <Upload className="w-4 h-4" /> Upload File
          </button>
          <button
            onClick={() => setShowNewProject(true)}
            className="flex items-center gap-2 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}
          >
            <Plus className="w-4 h-4" /> New Project
          </button>
        </div>
      </div>

      {/* New Project Modal */}
      {showNewProject && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-md rounded-2xl p-6 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-2xl`}
          >
            <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Create New Project</h3>
            <input
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="Project title..."
              className={`w-full border rounded-xl px-4 py-3 text-sm mb-4 outline-none focus:border-sky-500 ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleCreateProject()}
            />
            <div className="flex gap-3">
              <button onClick={() => setShowNewProject(false)} className={`flex-1 py-2.5 rounded-xl border text-sm font-medium ${darkMode ? 'border-slate-600 text-slate-300' : 'border-gray-200 text-gray-600'}`}>Cancel</button>
              <button onClick={handleCreateProject} className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: primaryColor }}>Create</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-100 border-gray-200'} w-fit`}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab ? 'text-white shadow-sm' : darkMode ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
            style={activeTab === tab ? { background: primaryColor } : {}}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border max-w-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <Search className="w-4 h-4 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`flex-1 text-sm outline-none bg-transparent ${darkMode ? 'text-white placeholder-slate-500' : 'text-gray-700 placeholder-gray-400'}`}
          placeholder={`Search ${activeTab.toLowerCase()}...`}
        />
      </div>

      {/* Content */}
      {activeTab === 'Projects' && (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-5 rounded-2xl border hover:shadow-lg transition-all cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-500' : 'bg-white border-gray-200 hover:border-sky-200'}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    p.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                    p.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>{p.status}</span>
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{p.disease}</span>
                </div>
                <button className={`p-1 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}>
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              <h3 className={`font-bold text-sm mb-2 leading-snug ${darkMode ? 'text-white' : 'text-gray-900'}`}>{p.title}</h3>
              <p className={`text-xs mb-4 line-clamp-2 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{p.description}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className={darkMode ? 'text-slate-400' : 'text-gray-500'}>Progress</span>
                  <span className="font-semibold" style={{ color: primaryColor }}>{p.progress}%</span>
                </div>
                <div className={`h-2 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${p.progress}%`, background: primaryColor }} />
                </div>
              </div>

              <div className={`flex items-center justify-between mt-4 pt-3 border-t ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-gray-400" />
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{p.participants?.toLocaleString()} participants</span>
                </div>
                <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{p.lead}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'Datasets' && (
        <div className="space-y-3">
          {/* Upload Area */}
          <div className={`border-2 border-dashed rounded-2xl p-8 text-center mb-4 ${darkMode ? 'border-slate-600 hover:border-sky-500' : 'border-gray-300 hover:border-sky-400'} transition-colors cursor-pointer`}>
            <Upload className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`} />
            <p className={`font-medium text-sm mb-1 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Upload Dataset</p>
            <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Supports CSV, Excel, PDF • Max 100MB</p>
          </div>

          {datasets.map((d, i) => (
            <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-gray-200 hover:bg-gray-50'} transition-all`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                d.type === 'CSV' ? 'bg-emerald-100' : d.type === 'Excel' ? 'bg-green-100' : 'bg-red-100'
              }`}>
                <Database className={`w-5 h-5 ${d.type === 'CSV' ? 'text-emerald-600' : d.type === 'Excel' ? 'text-green-600' : 'text-red-500'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{d.name}</p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                  {d.size} • {d.rows ? `${d.rows.toLocaleString()} rows` : 'Document'} • Uploaded {d.uploaded}
                </p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${d.type === 'CSV' ? 'bg-emerald-100 text-emerald-700' : d.type === 'Excel' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {d.type}
              </span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Publications' && (
        <div className="space-y-4">
          {publications.map((pub, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} hover:shadow-md transition-all`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      pub.status === 'Published' ? 'bg-emerald-100 text-emerald-700' :
                      pub.status === 'In Review' ? 'bg-amber-100 text-amber-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>{pub.status}</span>
                    <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{pub.year}</span>
                    {pub.citations > 0 && (
                      <span className="text-xs text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">{pub.citations} citations</span>
                    )}
                  </div>
                  <h3 className={`font-bold text-sm mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{pub.title}</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{pub.journal}</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-sky-50 text-sky-500">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'Notes' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-5 rounded-2xl border cursor-pointer hover:shadow-md transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
            >
              <div className="flex items-start gap-3 mb-3">
                <StickyNote className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <h3 className={`font-semibold text-sm leading-snug ${darkMode ? 'text-white' : 'text-gray-900'}`}>{note.title}</h3>
              </div>
              <div className="flex items-center gap-1 mb-3">
                <Calendar className="w-3 h-3 text-gray-400" />
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{note.date}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {note.tags.map((tag, j) => (
                  <span key={j} className="text-xs bg-sky-50 text-sky-600 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
          {/* New Note */}
          <button className={`p-5 rounded-2xl border-2 border-dashed text-center ${darkMode ? 'border-slate-700 hover:border-slate-500' : 'border-gray-200 hover:border-sky-300'} transition-colors`}>
            <Plus className={`w-6 h-6 mx-auto mb-2 ${darkMode ? 'text-slate-500' : 'text-gray-300'}`} />
            <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>New Note</p>
          </button>
        </div>
      )}

      {activeTab === 'Studies' && (
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { title: 'Schistosomiasis Cohort Study 2024', phase: 'Phase 3', enrolled: 1240, target: 1500, status: 'Ongoing' },
            { title: 'Trachoma Elimination Impact Assessment', phase: 'Phase 2', enrolled: 890, target: 1000, status: 'Ongoing' },
            { title: 'MDA Coverage Survey - Northern Regions', phase: 'Phase 1', enrolled: 340, target: 600, status: 'Recruiting' },
          ].map((study, i) => (
            <div key={i} className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} hover:shadow-md transition-all`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full font-medium">{study.phase}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${study.status === 'Ongoing' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{study.status}</span>
              </div>
              <h3 className={`font-bold text-sm mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{study.title}</h3>
              <div className="flex justify-between text-xs mb-1">
                <span className={darkMode ? 'text-slate-400' : 'text-gray-500'}>Enrollment</span>
                <span className="font-semibold">{study.enrolled}/{study.target}</span>
              </div>
              <div className={`h-2 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                <div className="h-full rounded-full" style={{ width: `${(study.enrolled / study.target) * 100}%`, background: primaryColor }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
