import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Send, Plus, Search, Trash2, MessageSquare, FileText,
  Microscope, Lightbulb, BarChart3, BookOpen, Sparkles, Copy, Check
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { aiService } from '../../services/mockData';

const suggestions = [
  { icon: Microscope, title: 'Analyze disease trends', desc: 'Summarize schistosomiasis data for Q3 2024', color: '#0ea5e9' },
  { icon: BarChart3, title: 'Statistical explanation', desc: 'Explain prevalence patterns in endemic zones', color: '#10b981' },
  { icon: FileText, title: 'Draft intervention report', desc: 'Create MDA coverage assessment report', color: '#8b5cf6' },
  { icon: Lightbulb, title: 'Policy recommendations', desc: 'Suggest NTD elimination strategies', color: '#f59e0b' },
];

function parseMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '<br/><br/>');
}

export default function AIAssistant() {
  const { user, tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const [searchQ, setSearchQ] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startNewConversation = () => {
    setActiveConv(null);
    setMessages([]);
    inputRef.current?.focus();
  };

  const sendMessage = async (text = input) => {
    if (!text.trim() || isLoading) return;

    const userMsg = { role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    let convId = activeConv;
    if (!convId) {
      const conv = await aiService.createConversation(tenant?.tenantId, text.slice(0, 40));
      convId = conv.id;
      setActiveConv(convId);
      setConversations((prev) => [conv, ...prev]);
    }

    try {
      const response = await aiService.sendMessage(convId, text, tenant?.tenantId);
      setMessages((prev) => [...prev, { role: 'assistant', content: response, timestamp: new Date().toISOString() }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'I apologize, but I encountered an error. Please try again.', timestamp: new Date().toISOString() }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const copyMessage = (content, i) => {
    navigator.clipboard.writeText(content);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  };

  const filteredConvs = conversations.filter((c) => c.title?.toLowerCase().includes(searchQ.toLowerCase()));

  return (
    <div className={`flex h-full ${darkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <div className={`w-64 flex-shrink-0 flex flex-col border-r ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${primaryColor}20` }}>
              <Brain className="w-4 h-4" style={{ color: primaryColor }} />
            </div>
            <span className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>Epilytics AI</span>
          </div>
          <button
            onClick={startNewConversation}
            className="w-full flex items-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold text-white transition-all"
            style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}
          >
            <Plus className="w-4 h-4" /> New Conversation
          </button>
        </div>

        <div className="p-3 border-b">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'}`}>
            <Search className="w-3.5 h-3.5 text-gray-400" />
            <input
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              className={`flex-1 bg-transparent text-xs outline-none ${darkMode ? 'text-white placeholder-slate-500' : 'text-gray-700 placeholder-gray-400'}`}
              placeholder="Search conversations..."
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {filteredConvs.length > 0 ? (
            <>
              <p className={`text-xs font-semibold uppercase tracking-wider px-2 mb-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Recent Chats</p>
              {filteredConvs.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => { setActiveConv(conv.id); setMessages(conv.messages || []); }}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-left transition-all ${
                    activeConv === conv.id
                      ? 'bg-sky-50 border border-sky-200'
                      : darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                  <span className="text-xs truncate">{conv.title || 'New Conversation'}</span>
                </button>
              ))}
            </>
          ) : (
            <p className={`text-xs px-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>No conversations yet</p>
          )}
        </div>

        {/* Upgrade prompt */}
        {tenant?.plan === 'free' && (
          <div className="p-3 m-3 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white">
            <p className="text-xs font-bold mb-1">Upgrade to Pro</p>
            <p className="text-xs text-purple-100 mb-2">Unlimited AI queries, smarter models</p>
            <button className="text-xs font-semibold bg-white text-purple-600 px-3 py-1.5 rounded-lg w-full">Learn More →</button>
          </div>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {messages.length === 0 ? (
          /* Welcome Screen */
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-2xl"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}>
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Hello, {user?.firstName}!
              </h2>
              <p className={`text-lg mb-10 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                How can I help with your public health research today?
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {suggestions.map((s, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => sendMessage(s.desc)}
                    className={`p-4 rounded-2xl border text-left hover:shadow-md transition-all group ${darkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-500' : 'bg-white border-gray-200 hover:border-sky-200'}`}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${s.color}20` }}>
                      <s.icon className="w-5 h-5" style={{ color: s.color }} />
                    </div>
                    <p className={`font-semibold text-sm mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{s.title}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{s.desc}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          /* Messages */
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}>
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                  )}

                  <div className={`max-w-2xl ${msg.role === 'user' ? 'order-first' : ''}`}>
                    <div
                      className={`px-5 py-4 rounded-2xl relative group ${
                        msg.role === 'user'
                          ? 'text-white ml-8'
                          : darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200 shadow-sm'
                      }`}
                      style={msg.role === 'user' ? { background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` } : {}}
                    >
                      {msg.role === 'assistant' ? (
                        <div
                          className={`prose text-sm leading-relaxed ${darkMode ? 'text-slate-200' : 'text-gray-700'}`}
                          dangerouslySetInnerHTML={{ __html: parseMarkdown(msg.content) }}
                        />
                      ) : (
                        <p className="text-sm">{msg.content}</p>
                      )}

                      {msg.role === 'assistant' && (
                        <button
                          onClick={() => copyMessage(msg.content, i)}
                          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-gray-100"
                        >
                          {copied === i ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
                        </button>
                      )}
                    </div>
                    <p className={`text-xs mt-1 px-1 ${darkMode ? 'text-slate-500' : 'text-gray-400'} ${msg.role === 'user' ? 'text-right' : ''}`}>
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </p>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow">
                      {user?.firstName?.[0] || 'U'}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}>
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div className={`px-5 py-4 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200 shadow-sm'}`}>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full"
                        style={{ background: primaryColor }}
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Area */}
        <div className={`p-4 border-t ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'}`}>
          <div className={`flex items-end gap-3 border rounded-2xl px-4 py-3 transition-all focus-within:border-sky-400 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'}`}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              className={`flex-1 bg-transparent outline-none text-sm resize-none max-h-32 ${darkMode ? 'text-white placeholder-slate-500' : 'text-gray-900 placeholder-gray-400'}`}
              placeholder="Ask me about NTD data, research analysis, or policy recommendations..."
              style={{ lineHeight: '1.5' }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className={`text-xs text-center mt-2 ${darkMode ? 'text-slate-600' : 'text-gray-400'}`}>
            AI responses are for research assistance only. Always verify with domain experts.
          </p>
        </div>
      </div>
    </div>
  );
}
