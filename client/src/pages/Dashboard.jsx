import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [activities, setActivities] = useState([]);
  const [showLogForm, setShowLogForm] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    activity: '',
    duration: '',
    distance: '',
    activityName: '' // Custom name field
  });

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  const fetchDashboardData = async () => {
    try {
      // Headers handled by interceptors
      const summaryRes = await api.get('/dashboard/summary');
      const activitiesRes = await api.get('/activities');
      setSummary(summaryRes.data);
      setActivities(activitiesRes.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchDashboardData();
    }
  }, [user, navigate]);

  const onLogSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        activityName: formData.activityName,
        type: formData.activity,
        distance: Number(formData.distance || 0),
        duration: Number(formData.duration || 0)
      };

      await api.post('/activities', payload);
      setFormData({ activity: '', duration: '', distance: '', activityName: '' });
      setShowLogForm(false);
      fetchDashboardData();
    } catch (error) {
      console.error('Error logging activity:', error);
      alert('Error logging activity: ' + (error.response?.data?.msg || error.message));
    }
  };

  const formatCO2 = (value) => {
    return value ? value.toFixed(2) : '0.00';
  };

  return (
    <div className="bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed min-h-screen font-body">
      {/* SideNavBar - Tonal background shift instead of border */}
      <aside className="fixed left-0 top-0 h-full py-8 px-6 w-64 border-r-0 bg-surface-container-low font-headline tracking-tight z-40 shadow-sm overflow-y-auto">
        <div className="mb-10 px-2">
          <h1 className="text-2xl font-bold tracking-tighter text-primary">Living Ledger</h1>
          <div className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant opacity-60 mt-1 font-label">Carbon Tracker</div>
        </div>
        <nav className="flex-1 space-y-2">
          <a className="flex items-center gap-3 px-4 py-3 text-primary font-bold border-r-4 border-primary bg-secondary-container/30 transition-colors" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </a>
          <button onClick={() => setShowLogForm(true)} className="flex items-center gap-3 px-4 py-3 text-outline font-medium hover:bg-secondary-container/20 transition-all w-full text-left rounded-lg">
            <span className="material-symbols-outlined">eco</span>
            <span>Log Activity</span>
          </button>
          <button onClick={onLogout} className="flex items-center gap-3 px-4 py-3 text-outline font-medium hover:bg-secondary-container/20 transition-all w-full text-left rounded-lg">
            <span className="material-symbols-outlined">logout</span>
            <span>Logout</span>
          </button>
        </nav>
        <div className="mt-auto pt-8">
          <button onClick={() => setShowLogForm(true)} className="w-full text-on-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-ambient hover:scale-[1.02] transition-transform bg-litho-gradient font-headline">
            <span className="material-symbols-outlined text-sm">add</span>
            Log Footprint
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 min-h-screen flex flex-col">
        {/* TopNavBar */}
        <header className="flex justify-between items-center w-full px-8 py-4 sticky top-0 z-30 bg-surface/80 backdrop-blur-md font-headline font-semibold">
          <div className="flex items-center bg-surface-container-high px-5 py-2.5 rounded-full w-96">
            <span className="material-symbols-outlined text-on-surface-variant text-xl">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm w-full font-body outline-none ml-2" placeholder="Search insights..." type="text" />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-primary hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-outline-variant/30">
              <div className="text-right">
                <p className="text-xs font-bold text-on-surface leading-none">{user?.name || 'User'}</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter opacity-70">Pro Member</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold ring-2 ring-primary-fixed">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Canvas */}
        <div className="p-8 space-y-12 relative flex-grow">
          
          {/* Welcome Header */}
          <section className="max-w-4xl">
            <h2 className="text-4xl font-extrabold tracking-tight text-primary mb-3 font-headline">Good morning, {user?.name?.split(' ')[0] || 'friend'}.</h2>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest font-label">
                <span className="material-symbols-outlined text-sm mr-1">trending_down</span>
                15% Improvement
              </span>
              <p className="text-on-surface-variant font-medium font-body italic opacity-80">You're making a measurable difference today.</p>
            </div>
          </section>

          {/* Summary Cards Row - No Line Rule: Boundaries defined by background shifts */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-between hover:scale-[1.02] transition-transform shadow-ambient">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant font-label">Total Emissions</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-primary">{formatCO2(summary?.totalEmissions)}</span>
                <span className="text-on-surface-variant font-medium text-xs font-body">kg CO₂</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-between hover:scale-[1.02] transition-transform shadow-ambient">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant font-label">Activities Logged</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-primary">{activities.length}</span>
                <span className="text-on-surface-variant font-medium text-xs font-body">logs</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col items-center justify-center shadow-ambient relative">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle className="text-surface-container-high" cx="48" cy="48" fill="transparent" r="40" strokeWidth="8" stroke="currentColor"></circle>
                <circle className="text-primary-container" cx="48" cy="48" fill="transparent" r="40" strokeWidth="8" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-primary">75%</span>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant mt-4 text-center font-label">Goal Progress</p>
            </div>

            <div className="bg-tertiary p-8 rounded-xl flex flex-col justify-between text-on-tertiary shadow-ambient opacity-95">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] opacity-60 font-label">Active Streak</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-6xl font-black italic font-headline">07</span>
                <div className="flex flex-col">
                  <span className="text-xs font-bold leading-tight uppercase font-label">Days</span>
                  <span className="text-xs font-bold leading-tight opacity-50 uppercase font-label">Strong</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-8 relative">
            
            {/* Recent Activity Table */}
            <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-ambient overflow-hidden">
              <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low/30">
                <h3 className="text-xl font-bold text-primary font-headline">Recent Activity</h3>
                <button className="text-primary font-bold text-xs uppercase tracking-widest font-label hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low/50">
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60 font-label">Activity</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60 font-label">Date</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60 font-label text-right">Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {activities.length > 0 ? (
                      activities.map(act => (
                        <tr key={act._id} className="hover:bg-surface-container-low/50 transition-colors group">
                          <td className="px-8 py-6 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-primary-fixed/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-sm">
                              <span className="material-symbols-outlined text-xl">
                                {act.category === 'Transport' ? 'directions_car' : 
                                 act.category === 'Food' ? 'restaurant' : 
                                 act.category === 'Energy' ? 'bolt' : 'public'}
                              </span>
                            </div>
                            <span className="font-bold capitalize font-body text-on-surface">{act.activityName}</span>
                          </td>
                          <td className="px-8 py-6 text-sm text-on-surface-variant font-body">
                            {new Date(act.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="px-8 py-6 text-right font-bold text-primary text-lg font-headline">
                            {formatCO2(act.co2Value)} <span className="text-[10px] opacity-60 ml-1 uppercase font-label">kg</span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="px-8 py-12 text-center text-on-surface-variant font-body italic opacity-60">No activities logged in the current archival period.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Insights Module */}
            <div className="col-span-12 lg:col-span-4 space-y-8 flex flex-col">
              <div className="bg-litho-gradient p-10 rounded-xl text-on-primary flex flex-col justify-between min-h-[360px] relative overflow-hidden group shadow-ambient">
                <div className="absolute -top-32 -right-32 w-80 h-80 bg-surface-bright opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 font-label">Insight of the week</span>
                  <h3 className="text-3xl font-extrabold mt-3 leading-tight font-headline">Highest Emission Source</h3>
                </div>
                <div className="flex items-center gap-5 py-10">
                  <div className="p-5 bg-on-primary/10 rounded-2xl backdrop-blur-md shadow-sm">
                    <span className="material-symbols-outlined text-4xl">warning</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest font-label text-on-primary/70 mb-1">{summary?.highestCategory || 'N/A'}</p>
                    <p className="text-3xl font-black font-headline">Dominant Peak</p>
                  </div>
                </div>
                <p className="text-xs font-medium opacity-80 leading-relaxed border-t border-on-primary/20 pt-6 font-body">
                   Our algorithms have identified {summary?.highestCategory || 'your activities'} as the primary driver of your environmental impact.
                </p>
              </div>
              
              <div className="bg-secondary-container p-8 rounded-xl flex flex-col items-start gap-4 shadow-sm">
                <div className="w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center text-secondary shadow-sm">
                  <span className="material-symbols-outlined text-2xl">auto_awesome</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-secondary-container uppercase tracking-widest font-label">Sustainability Tip</p>
                  <p className="text-sm text-on-secondary-container/90 leading-relaxed mt-2 font-body font-medium italic">"{summary?.tips?.[0] || 'Consistency is the seed of sustainability. Continue logging to unlock precision insights.'}"</p>
                </div>
              </div>
            </div>

            {/* In-Dashboard Modal/Slide-over for the form */}
            {showLogForm && (
              <div className="fixed inset-0 bg-surface-dim/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6 transition-all duration-300">
                <div className="bg-surface-container-lowest max-w-lg w-full rounded-xl shadow-ambient overflow-hidden animate-in fade-in zoom-in slide-in-from-bottom-10 duration-300">
                  <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low/50">
                    <div>
                      <h3 className="text-2xl font-bold font-headline text-primary">Log a New Footprint</h3>
                      <p className="text-xs text-on-surface-variant font-body mt-1">Every entry contributes to your Living Ledger.</p>
                    </div>
                    <button onClick={() => setShowLogForm(false)} className="text-outline hover:text-on-surface transition-colors p-2 hover:bg-surface-container rounded-full">
                      <span className="material-symbols-outlined text-3xl">close</span>
                    </button>
                  </div>
                  
                  <form onSubmit={onLogSubmit} className="p-10 space-y-8">
                    <div className="space-y-6">
                      <div>
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant block mb-3 px-1 font-label">Activity Category</label>
                        <select 
                          name="activity" 
                          value={formData.activity} 
                          onChange={(e) => setFormData({...formData, activity: e.target.value})} 
                          required
                          className="w-full h-16 px-6 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/40 transition-all text-on-surface uppercase text-xs font-bold font-body outline-none appearance-none shadow-sm"
                        >
                          <option value="">Select Activity...</option>
                          <option value="driving">Private Transport (Car)</option>
                          <option value="flight">Aviation (Flight)</option>
                          <option value="public_transport">Public Transit (Train/Bus)</option>
                          <option value="meat_meal">Dietary (Meat Engagement)</option>
                          <option value="electricity">Utility (Electricity)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant block mb-3 px-1 font-label">Activity Description (Optional)</label>
                        <input 
                          type="text" 
                          name="activityName" 
                          value={formData.activityName} 
                          onChange={(e) => setFormData({...formData, activityName: e.target.value})} 
                          placeholder="e.g. Daily Commute"
                          className="w-full h-16 px-6 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/40 transition-all text-on-surface font-bold font-body outline-none shadow-sm"
                        />
                      </div>

                      {['driving', 'flight', 'public_transport'].includes(formData.activity) && (
                        <div className="animate-in slide-in-from-top-4 duration-300">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant block mb-3 px-1 font-label">Distance (Kilometers)</label>
                          <input 
                            type="number" 
                            name="distance" 
                            value={formData.distance} 
                            onChange={(e) => setFormData({...formData, distance: e.target.value})} 
                            required
                            min="0"
                            step="0.1"
                            className="w-full h-16 px-6 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/40 transition-all text-on-surface font-bold font-headline text-2xl outline-none placeholder:text-outline/30 shadow-sm"
                            placeholder="0.0"
                          />
                        </div>
                      )}

                      {['electricity'].includes(formData.activity) && (
                        <div className="animate-in slide-in-from-top-4 duration-300">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant block mb-3 px-1 font-label">Usage Amount (Units)</label>
                          <input 
                            type="number" 
                            name="duration" 
                            value={formData.duration} 
                            onChange={(e) => setFormData({...formData, duration: e.target.value})} 
                            required
                            min="0"
                            step="0.1"
                            className="w-full h-16 px-6 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/40 transition-all text-on-surface font-bold font-headline text-2xl outline-none placeholder:text-outline/30 shadow-sm"
                            placeholder="0.0"
                          />
                        </div>
                      )}

                    </div>

                    <div className="pt-4">
                       <button className="w-full py-6 text-on-primary rounded-full font-bold text-xl hover:scale-[1.02] active:scale-95 transition-all bg-litho-gradient shadow-ambient font-headline" type="submit">
                          Capture Data Point
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Area */}
        <footer className="w-full p-8 text-center text-[10px] font-black uppercase tracking-widest text-outline bg-surface-container-low font-label">
           The Living Ledger Archival System — Environmentally Conscious Design
        </footer>

      </main>
    </div>
  );
};

export default Dashboard;
