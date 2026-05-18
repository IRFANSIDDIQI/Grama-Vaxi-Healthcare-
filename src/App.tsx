import { useState, useEffect, useMemo } from 'react';
import { 
  Plus, 
  Calendar, 
  MapPin, 
  Activity, 
  Camera, 
  ChevronRight, 
  AlertTriangle, 
  Bell,
  Stethoscope,
  Trash2,
  CheckCircle2,
  Languages,
  MoreVertical,
  ArrowUpRight,
  ShieldCheck,
  Heart,
  LayoutDashboard,
  TrendingUp,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Animal, Alert, KANNADA_STRINGS } from './types';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Removed insecure client-side SDK init

export default function App() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [alerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'camp',
      title: 'Vaccination Camp',
      location: 'Temple Square',
      date: 'Tomorrow, 9:00 AM',
      description: 'Government camp for FMD vaccination.'
    },
    {
      id: '2',
      type: 'disease',
      title: 'Disease Warning',
      location: 'South Fields',
      date: 'Ongoing',
      description: 'Reported cases of Blue Tongue in neighboring village.'
    }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [lang, setLang] = useState<'en' | 'kn'>('en');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ledger' | 'calendar' | 'alerts'>('dashboard');
  const [showDiseaseForm, setShowDiseaseForm] = useState(false);
  const [diseaseAnalysis, setDiseaseAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form State
  const [newAnimal, setNewAnimal] = useState<Partial<Animal>>({
    type: 'Sheep',
    breed: '',
    age: 0,
  });

  const statsData = useMemo(() => {
    const types = animals.reduce((acc, a) => {
      acc[a.type] = (acc[a.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(types).map(([name, value]) => ({ name, value }));
  }, [animals]);

  const healthScore = 92; // Simulated aggregate village health score
  const gaugeData = [
    { value: healthScore, fill: '#34A853' },
    { value: 100 - healthScore, fill: '#F1F3F4' }
  ];

  const trendsData = [
    { name: 'Mon', count: 12 },
    { name: 'Tue', count: 15 },
    { name: 'Wed', count: 18 },
    { name: 'Thu', count: 14 },
    { name: 'Fri', count: 22 },
    { name: 'Sat', count: 25 },
    { name: 'Sun', count: animals.length },
  ];

  const COLORS = ['#34A853', '#4285F4', '#FBBC04', '#EA4335'];

  useEffect(() => {
    const saved = localStorage.getItem('gv_animals');
    if (saved) setAnimals(JSON.parse(saved));
  }, []);

  const saveAnimals = (updated: Animal[]) => {
    setAnimals(updated);
    localStorage.setItem('gv_animals', JSON.stringify(updated));
  };

  const handleAddAnimal = () => {
    const animal: Animal = {
      id: Date.now().toString(),
      name: newAnimal.name || `Animal #${animals.length + 1}`,
      type: (newAnimal.type as any) || 'Sheep',
      breed: newAnimal.breed || 'Local',
      age: newAnimal.age || 0,
      nextVaccinationDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 months later
      photo: `https://picsum.photos/seed/${Math.random()}/200`
    };
    saveAnimals([...animals, animal]);
    setIsAdding(false);
    setNewAnimal({ type: 'Sheep', breed: '', age: 0 });
  };

  const deleteAnimal = (id: string) => {
    saveAnimals(animals.filter(a => a.id !== id));
    setDeleteId(null);
  };

  const analyzeDisease = async (symptoms: string) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-disease', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms, lang })
      });
      
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setDiseaseAnalysis(data.text);
    } catch (e) {
      setDiseaseAnalysis("Please check your internet connection or try again later. Contact your local vet if symptoms persist.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const t = (key: keyof typeof KANNADA_STRINGS) => {
    if (lang === 'kn') return KANNADA_STRINGS[key];
    const words = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
    return words;
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] font-sans text-[#1A1C1E] pb-32">
      {/* Dynamic Background Accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#34A853] blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#4285F4] blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-[100] bg-white/80 backdrop-blur-xl border-b border-[#F1F3F4] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 bg-gradient-to-br from-[#34A853] to-[#1E8E3E] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#34A853]/20"
          >
            <Activity size={26} />
          </motion.div>
          <div>
            <h1 className="font-black text-xl tracking-tight leading-tight bg-gradient-to-r from-[#1A1C1E] to-[#5E6266] bg-clip-text text-transparent">
              {lang === 'kn' ? KANNADA_STRINGS.appName : "Grama-Vaxi"}
            </h1>
            <div className="flex items-center gap-1.5 opacity-60">
              <div className="w-1.5 h-1.5 rounded-full bg-[#34A853] animate-pulse" />
              <span className="text-[10px] uppercase font-black tracking-widest tracking-widest">Village ID: KA-424</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
          className="flex items-center gap-2 bg-[#F8F9FA] px-4 py-2.5 rounded-2xl hover:bg-[#F1F3F4] transition-all border border-[#E1E2E4]"
        >
          <Languages size={18} className="text-[#3C4043]" />
          <span className="text-xs font-bold">{lang === 'kn' ? "English" : "ಕನ್ನಡ"}</span>
        </button>
      </header>

      {/* Hero Stats Section */}
      <section className="px-6 mt-6 grid grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-5 rounded-[32px] border border-[#F1F3F4] shadow-sm relative overflow-hidden group"
        >
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-widest text-[#5E6266] mb-1">Population</p>
            <h3 className="text-3xl font-black">{animals.length}</h3>
            <p className="text-[10px] font-bold text-[#34A853] mt-1 flex items-center gap-0.5">
              <Plus size={10} /> Active Herd
            </p>
          </div>
          <Activity className="absolute bottom-[-10px] right-[-10px] text-[#F1F3F4] size-24 group-hover:text-[#E6F4EA] transition-colors" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-5 rounded-[32px] border border-[#F1F3F4] shadow-sm relative overflow-hidden group"
        >
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-widest text-[#5E6266] mb-1">Health Rate</p>
            <h3 className="text-3xl font-black">98%</h3>
            <p className="text-[10px] font-bold text-[#4285F4] mt-1 flex items-center gap-0.5">
              Optimal Level
            </p>
          </div>
          <ShieldCheck className="absolute bottom-[-10px] right-[-10px] text-[#F1F3F4] size-24 group-hover:text-[#E8F0FE] transition-colors" />
        </motion.div>
      </section>

      {/* Main Content Areas */}
      <main className="px-6 mt-8">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.section 
              key="dashboard"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6 pb-12"
            >
              <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-black text-3xl tracking-tighter">Village Control</h3>
                   <p className="text-xs font-bold text-[#5E6266] uppercase tracking-[0.2em] mt-1">LAKSHMIPURA ZONE // STABLE</p>
                </div>
                <div className="flex items-center gap-2 neo-blur px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#1A1C1E]">
                  <div className="w-2 h-2 bg-[#34A853] rounded-full animate-pulse shadow-[0_0_8px_#34A853]" />
                  Secure System
                </div>
              </div>

              {/* Advanced Hero Health Gauge */}
              <div className="bento-card p-10 bg-gradient-to-br from-[#1A1C1E] to-[#3C4043] text-white border-none shadow-2xl">
                <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="relative w-48 h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={gaugeData}
                          innerRadius={65}
                          outerRadius={85}
                          startAngle={180}
                          endAngle={0}
                          paddingAngle={0}
                          dataKey="value"
                          stroke="none"
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                       <span className="text-5xl font-black">{healthScore}%</span>
                       <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Health Index</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-6">
                    <div>
                      <h4 className="text-2xl font-black mb-2 leading-tight tracking-tight">Your herd is performing at peak efficiency.</h4>
                      <p className="text-sm opacity-60 font-medium">No active disease outbreaks detected in a 10km radius. Mandatory FMD vaccinations are up-to-date.</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="bg-white/10 px-4 py-3 rounded-2xl backdrop-blur-md border border-white/5">
                        <p className="text-[9px] font-black uppercase opacity-40 mb-1">Total Assets</p>
                        <p className="text-xl font-black tracking-tight">{animals.length} Heads</p>
                      </div>
                      <div className="bg-white/10 px-4 py-3 rounded-2xl backdrop-blur-md border border-white/5">
                        <p className="text-[9px] font-black uppercase opacity-40 mb-1">Pending Alerts</p>
                        <p className="text-xl font-black tracking-tight text-[#FBBC04]">02 Active</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento Grid Analytics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bento-card p-8 flex flex-col min-h-[350px]">
                   <div className="flex items-center justify-between mb-8">
                     <div>
                       <h4 className="font-black text-xl tracking-tight">Growth & Trends</h4>
                       <p className="text-[10px] font-bold text-[#5E6266] uppercase tracking-wider">Historical Population</p>
                     </div>
                     <TrendingUp size={20} className="text-[#34A853]" />
                   </div>
                   <div className="flex-1 w-full h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendsData}>
                        <defs>
                          <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#34A853" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#34A853" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1A1C1E', borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', color: '#fff' }} 
                        />
                        <Area type="monotone" dataKey="count" stroke="#34A853" strokeWidth={5} fillOpacity={1} fill="url(#colorCount)" />
                      </AreaChart>
                    </ResponsiveContainer>
                   </div>
                </div>

                <div className="bento-card p-8 min-h-[350px]">
                   <h4 className="font-black text-xl tracking-tight mb-2">Recent Logs</h4>
                   <p className="text-[10px] font-bold text-[#5E6266] uppercase tracking-wider mb-6">Activity Timeline</p>
                   
                   <div className="space-y-6">
                     {[
                       { title: "System Check", time: "2h ago", icon: <ShieldCheck className="text-[#34A853]" />, desc: "Database integrity validated." },
                       { title: "New Registration", time: "5h ago", icon: <Plus className="text-[#4285F4]" />, desc: "Luna tagged with ID #921." },
                       { title: "Report Cleared", time: "1d ago", icon: <CheckCircle2 className="text-[#34A853]" />, desc: "Disease alert in Sector 4 resolved." }
                     ].map((item, idx) => (
                       <div key={idx} className="flex gap-4 group">
                          <div className="w-10 h-10 rounded-2xl bg-[#F8F9FA] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            {item.icon}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="font-black text-sm">{item.title}</h5>
                               <span className="text-[9px] font-bold text-[#80868B]">{item.time}</span>
                            </div>
                            <p className="text-xs text-[#5E6266] mt-0.5 font-medium">{item.desc}</p>
                          </div>
                       </div>
                     ))}
                   </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setIsAdding(true)}
                  className="bg-[#1A1C1E] text-white p-6 rounded-[2.5rem] flex flex-col gap-3 hover:bg-black transition-all group"
                >
                  <Plus className="group-hover:rotate-90 transition-transform duration-500" />
                  <span className="font-bold text-lg leading-tight uppercase tracking-tight text-left">Register<br/>New Animal</span>
                </button>
                <button 
                  onClick={() => setShowDiseaseForm(true)}
                  className="bg-[#FCE8E6] text-[#EA4335] p-6 rounded-[2.5rem] flex flex-col gap-3 hover:bg-[#FAD2CF] transition-all"
                >
                  <Stethoscope />
                  <span className="font-bold text-lg leading-tight uppercase tracking-tight text-left">AI Health<br/>Diagnosis</span>
                </button>
              </div>
            </motion.section>
          )}

          {activeTab === 'ledger' && (
            <motion.section 
              key="ledger"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-2xl tracking-tight">{t('ledger')}</h3>
                  <p className="text-xs text-[#5E6266] font-medium">Manage your livestock inventory</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsAdding(true)}
                  className="w-12 h-12 bg-[#34A853] text-white rounded-full flex items-center justify-center shadow-xl shadow-[#34A853]/30"
                >
                  <Plus size={24} />
                </motion.button>
              </div>

              {animals.length === 0 ? (
                <div className="bg-white border border-[#E1E2E4] rounded-[48px] p-12 text-center shadow-sm">
                  <div className="w-20 h-20 bg-[#F8F9FA] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Activity size={32} className="text-[#DADCE0]" />
                  </div>
                  <h4 className="font-black text-xl mb-2">Start your ledger</h4>
                  <p className="text-sm text-[#5E6266] leading-relaxed max-w-[200px] mx-auto">
                    No animals registered. Register your first to start tracking health.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {animals.map((animal, idx) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={animal.id}
                      className="bg-white rounded-[32px] p-4 border border-[#F1F3F4] shadow-sm flex items-center gap-4 group hover:border-[#34A853]/30 hover:shadow-md transition-all relative overflow-hidden"
                    >
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#F8F9FA] flex-shrink-0">
                        <img src={animal.photo} alt={animal.type} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-black text-lg truncate tracking-tight">{animal.name}</h4>
                          <span className="px-2 py-0.5 bg-[#E6F4EA] text-[#137333] text-[9px] font-black uppercase tracking-widest rounded-full">
                            {animal.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-[#5E6266]">
                          <span className="flex items-center gap-1"><MapPin size={12} className="opacity-40" /> {animal.breed}</span>
                          <span className="flex items-center gap-1"><Heart size={12} className="opacity-40 text-red-400" /> {animal.age}Y</span>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                             <div className="w-24 h-1.5 bg-[#F1F3F4] rounded-full overflow-hidden">
                               <div className="w-[85%] h-full bg-[#34A853]" />
                             </div>
                             <span className="text-[10px] font-bold text-[#1E8E3E]">Health 85%</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button 
                          onClick={() => setDeleteId(animal.id)}
                          className="p-3 bg-[#FCE8E6] text-[#EA4335] rounded-2xl hover:bg-[#EA4335] hover:text-white transition-all shadow-sm"
                          aria-label="Delete Animal"
                        >
                          <Trash2 size={18} />
                        </button>
                        <button className="p-3 bg-[#F8F9FA] text-[#5E6266] rounded-2xl hover:bg-[#E1E2E4] transition-all">
                          <ArrowUpRight size={18} />
                        </button>
                      </div>

                      {/* Delete Confirmation Overlay */}
                      <AnimatePresence>
                        {deleteId === animal.id && (
                          <motion.div 
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            className="absolute inset-0 bg-[#EA4335] flex items-center justify-between px-8 text-white z-20"
                          >
                            <span className="font-black text-lg">Remove this animal?</span>
                            <div className="flex gap-4">
                              <button onClick={() => setDeleteId(null)} className="font-bold border-b-2 border-white/40">Cancel</button>
                              <button 
                                onClick={() => deleteAnimal(animal.id)} 
                                className="bg-white text-[#EA4335] px-6 py-2 rounded-2xl font-black shadow-lg"
                              >
                                Delete
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.section>
          )}

          {activeTab === 'calendar' && (
            <motion.section 
              key="calendar"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <h3 className="font-black text-2xl tracking-tight">{t('calendar')}</h3>
              
              <div className="grid gap-3">
                {animals.sort((a, b) => (a.nextVaccinationDate || '').localeCompare(b.nextVaccinationDate || '')).map((animal) => (
                  <div key={animal.id} className="bg-white rounded-[28px] p-5 border border-[#F1F3F4] shadow-sm flex items-center justify-between group overflow-hidden relative">
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E8F0FE] to-[#D2E3FC] flex items-center justify-center text-[#1967D2] shadow-inner">
                        <Calendar size={24} />
                      </div>
                      <div>
                        <p className="font-black text-lg leading-tight mb-1">{animal.name}</p>
                        <div className="flex items-center gap-2">
                           <span className="px-2 py-0.5 bg-[#F1F3F4] rounded-md text-[9px] font-black uppercase text-[#5E6266]">{animal.type}</span>
                           <p className="text-[11px] font-bold text-[#1967D2]">{t('nextShot')}: {animal.nextVaccinationDate}</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative z-10">
                      <button className="flex items-center gap-2 bg-[#1A1C1E] text-white px-5 py-2.5 rounded-2xl font-black text-xs hover:bg-black transition-all active:scale-95">
                        Remind Me
                      </button>
                    </div>
                    <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#F8F9FA]/50 to-transparent pointer-events-none" />
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {activeTab === 'alerts' && (
            <motion.section 
              key="alerts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-2xl tracking-tight">{t('alerts')}</h3>
                  <p className="text-xs text-[#5E6266] font-medium">Critical updates for your town</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowDiseaseForm(true)}
                  className="bg-[#FCE8E6] text-[#EA4335] px-5 py-2.5 rounded-2xl font-black text-xs flex items-center gap-2 shadow-sm border border-[#FAD2CF]"
                >
                  <AlertTriangle size={16} />
                  {t('reportSick')}
                </motion.button>
              </div>

              <div className="grid gap-4">
                {alerts.map((alert) => (
                  <div 
                    key={alert.id}
                    className={`rounded-[36px] p-6 border shadow-sm relative overflow-hidden ${
                      alert.type === 'camp' 
                      ? 'bg-[#E6F4EA] border-[#CEEAD6] text-[#137333]' 
                      : 'bg-[#FCE8E6] border-[#FAD2CF] text-[#C5221F]'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-2xl shadow-inner ${alert.type === 'camp' ? 'bg-[#CEEAD6]' : 'bg-[#FAD2CF]'}`}>
                          {alert.type === 'camp' ? <Bell size={22} /> : <AlertTriangle size={22} />}
                        </div>
                        <div>
                           <span className="font-black text-[10px] uppercase tracking-[0.2em] opacity-60">
                             {alert.type === 'camp' ? 'UPCOMING CAMP' : 'HEALTH ADVISORY'}
                           </span>
                           <h4 className="text-xl font-black leading-tight">{alert.title}</h4>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-white/40 rounded-full text-[10px] font-black">{alert.date}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm font-bold opacity-80 mb-6 bg-white/30 p-3 rounded-2xl backdrop-blur-sm">
                      <span className="flex items-center gap-1"><MapPin size={16} /> {alert.location}</span>
                    </div>
                    
                    <p className="text-sm leading-relaxed mb-6 font-medium">{alert.description}</p>
                    
                    <button className="w-full bg-white text-[#1A1C1E] py-4 rounded-2xl text-sm font-black shadow-lg shadow-black/5 flex items-center justify-center gap-2 hover:bg-[#F8F9FA] transition-all">
                      Confirm Attendance <ArrowUpRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Modern Add Animal Drawer */}
      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/70 flex items-end p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white w-full rounded-t-[48px] rounded-b-[32px] p-8 shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-8 px-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#1E8E3E] rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#80868B]">Official Ledger</span>
                </div>
                <h3 className="text-3xl font-black tracking-tighter tracking-tight">Register Animal</h3>
              </div>
              
              <div className="space-y-8 mb-10 overflow-y-auto max-h-[60vh] px-2 custom-scrollbar">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { type: 'Sheep', icon: <Heart size={24} /> },
                    { type: 'Goat', icon: <Activity size={24} /> },
                    { type: 'Cattle', icon: <ShieldCheck size={24} /> }
                  ].map(item => (
                    <button 
                      key={item.type}
                      onClick={() => setNewAnimal({...newAnimal, type: item.type as any})}
                      className={`py-10 rounded-[2.5rem] border-2 flex flex-col items-center gap-4 transition-all active:scale-90 ${
                        newAnimal.type === item.type 
                        ? 'border-[#34A853] bg-[#34A853] text-white shadow-2xl shadow-[#34A853]/40' 
                        : 'border-[#F1F3F4] bg-[#F8F9FA] text-[#80868B] hover:border-[#DADCE0]'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${newAnimal.type === item.type ? 'bg-white/20' : 'bg-white shadow-sm text-[#1A1C1E]'}`}>
                        {item.icon}
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-[0.2em]">{item.type}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-10">
                  <div className="grid gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-[#80868B] tracking-widest ml-4">Identity Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Luna"
                        className="w-full bg-[#F8F9FA] border-none rounded-[2rem] p-6 focus:ring-4 focus:ring-[#34A853]/10 font-black text-xl placeholder:text-[#DADCE0] transition-all"
                        onChange={(e) => setNewAnimal({...newAnimal, name: e.target.value})}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase text-[#80868B] tracking-widest ml-4">Breed Type</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Mandya"
                          className="w-full bg-[#F8F9FA] border-none rounded-[2rem] p-6 focus:ring-4 focus:ring-[#34A853]/10 font-bold transition-all"
                          onChange={(e) => setNewAnimal({...newAnimal, breed: e.target.value})}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase text-[#80868B] tracking-widest ml-4">Age (Years)</label>
                        <input 
                          type="number" 
                          placeholder="2"
                          className="w-full bg-[#F8F9FA] border-none rounded-[2rem] p-6 focus:ring-4 focus:ring-[#34A853]/10 font-bold transition-all"
                          onChange={(e) => setNewAnimal({...newAnimal, age: Number(e.target.value)})}
                        />
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-[#FDFCFB] border-2 border-dashed border-[#DADCE0] py-16 rounded-[3rem] flex flex-col items-center gap-4 text-[#80868B] hover:bg-[#F8F9FA] hover:border-[#34A853] hover:text-[#34A853] transition-all group">
                    <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-black/5 group-hover:scale-110 transition-transform duration-500">
                      <Camera size={40} />
                    </div>
                    <span className="text-[12px] font-black uppercase tracking-[0.3em]">Capture Biological ID</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setIsAdding(false)}
                  className="flex-1 py-5 font-black text-[#5E6266] rounded-2xl hover:bg-[#F8F9FA] transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAddAnimal}
                  className="flex-1 py-5 bg-[#34A853] text-white rounded-2xl font-black shadow-2xl shadow-[#34A853]/40 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Complete Registration
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Advanced Disease Analysis Modal */}
      <AnimatePresence>
        {showDiseaseForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/80 flex items-center justify-center p-4 backdrop-blur-lg"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-lg rounded-[48px] p-10 shadow-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#EA4335] to-[#FBBC04]" />
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-[#FCE8E6] rounded-2xl flex items-center justify-center text-[#EA4335]">
                    <Stethoscope size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">{t('reportSick')}</h3>
                    <p className="text-xs text-[#5E6266] font-medium">AI-Assisted Diagnostics</p>
                  </div>
                </div>
                <button onClick={() => { setShowDiseaseForm(false); setDiseaseAnalysis(null); }} className="p-2 hover:bg-[#F8F9FA] rounded-full transition-colors">
                  <Plus size={24} className="rotate-45 text-[#80868B]" />
                </button>
              </div>

              {!diseaseAnalysis ? (
                <div className="space-y-6">
                  <p className="text-sm text-[#5E6266] leading-relaxed font-medium">
                    Please describe any visible symptoms, behavior changes, or concerns. Our AI will provide immediate first-aid guidance.
                  </p>
                  <textarea 
                    rows={5}
                    placeholder="e.g. Sheep is lethargic, has blisters on hooves, refusing food..."
                    className="w-full bg-[#F8F9FA] rounded-3xl p-6 border-2 border-[#F1F3F4] focus:border-[#EA4335] focus:ring-0 font-bold transition-all text-lg"
                    id="symptomsInput"
                  />
                  <button 
                    disabled={isAnalyzing}
                    onClick={() => {
                      const input = document.getElementById('symptomsInput') as HTMLTextAreaElement;
                      if (input.value) analyzeDisease(input.value);
                    }}
                    className="w-full bg-[#EA4335] text-white py-5 rounded-[24px] font-black shadow-2xl shadow-[#EA4335]/30 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 transition-all text-lg"
                  >
                    {isAnalyzing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Consulting AI...</span>
                      </div>
                    ) : (
                      <>
                        <Activity size={24} />
                        <span>Generate Health Advice</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div className="bg-[#FFF4F2] p-8 rounded-[32px] border-2 border-[#FAD2CF] text-[#C5221F] text-base leading-relaxed whitespace-pre-line font-bold">
                    <div className="flex items-center gap-2 mb-4 text-[10px] uppercase tracking-widest opacity-60">
                      <ShieldCheck size={14} /> Intelligence Response
                    </div>
                    {diseaseAnalysis}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => window.print()}
                      className="py-5 bg-[#F8F9FA] text-[#1A1C1E] rounded-2xl font-black text-sm flex items-center justify-center gap-2"
                    >
                      Export PDF
                    </button>
                    <button 
                      className="py-5 bg-[#34A853] text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-[#34A853]/20"
                    >
                      Emergency Call
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Futuristic Floating Navigation */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[95%] max-w-md bg-white/70 backdrop-blur-2xl border border-white/20 px-4 py-4 flex justify-around items-center rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-[100] ring-1 ring-black/5">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1.5 transition-all relative px-4 ${activeTab === 'dashboard' ? 'text-[#34A853]' : 'text-[#80868B]'}`}
        >
          <LayoutDashboard size={activeTab === 'dashboard' ? 24 : 20} className="transition-all" />
          <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${activeTab === 'dashboard' ? 'opacity-100' : 'opacity-0 scale-50'}`}>Board</span>
          {activeTab === 'dashboard' && <motion.div layoutId="nav-dot" className="absolute -bottom-2 w-1.5 h-1.5 bg-[#34A853] rounded-full shadow-[0_0_10px_#34A853]" />}
        </button>

        <button 
          onClick={() => setActiveTab('ledger')}
          className={`flex flex-col items-center gap-1.5 transition-all relative px-4 ${activeTab === 'ledger' ? 'text-[#34A853]' : 'text-[#80868B]'}`}
        >
          <Activity size={activeTab === 'ledger' ? 24 : 20} className="transition-all" />
          <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${activeTab === 'ledger' ? 'opacity-100' : 'opacity-0 scale-50'}`}>Ledger</span>
          {activeTab === 'ledger' && <motion.div layoutId="nav-dot" className="absolute -bottom-2 w-1.5 h-1.5 bg-[#34A853] rounded-full shadow-[0_0_10px_#34A853]" />}
        </button>
        
        <button 
          onClick={() => setActiveTab('calendar')}
          className={`flex flex-col items-center gap-1.5 transition-all relative px-4 ${activeTab === 'calendar' ? 'text-[#34A853]' : 'text-[#80868B]'}`}
        >
          <Calendar size={activeTab === 'calendar' ? 24 : 20} className="transition-all" />
          <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${activeTab === 'calendar' ? 'opacity-100' : 'opacity-0 scale-50'}`}>Record</span>
          {activeTab === 'calendar' && <motion.div layoutId="nav-dot" className="absolute -bottom-2 w-1.5 h-1.5 bg-[#34A853] rounded-full shadow-[0_0_10px_#34A853]" />}
        </button>

        <button 
          onClick={() => setActiveTab('alerts')}
          className={`flex flex-col items-center gap-1.5 transition-all relative px-4 ${activeTab === 'alerts' ? 'text-[#34A853]' : 'text-[#80868B]'}`}
        >
          <div className="relative">
            <Bell size={activeTab === 'alerts' ? 24 : 20} className="transition-all" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#EA4335] rounded-full border-2 border-white animate-bounce" />
          </div>
          <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${activeTab === 'alerts' ? 'opacity-100' : 'opacity-0 scale-50'}`}>Alerts</span>
          {activeTab === 'alerts' && <motion.div layoutId="nav-dot" className="absolute -bottom-2 w-1.5 h-1.5 bg-[#34A853] rounded-full shadow-[0_0_10px_#34A853]" />}
        </button>
      </nav>
    </div>
  );
}

