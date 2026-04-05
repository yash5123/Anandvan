import React, { useState, useEffect } from 'react';
import { Heart, ArrowRight, ShieldCheck, HeartHandshake, Leaf, Users, X, Loader2, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import api from '../api/axios';
import AnimatedContent from '../components/ui/AnimatedContent';
import BorderGlow from '../components/ui/BorderGlow';
import { useAuth } from '../context/AuthContext';

const impactAreas = [
  { icon: HeartHandshake, title: "Medical Care", desc: "Provides specialized treatment, medication, and rehabilitation for residents." },
  { icon: Users, title: "Housing & Food", desc: "Covers daily living expenses, nutritious meals, and maintaining safe shelters." },
  { icon: Leaf, title: "Raw Materials", desc: "Funds seeds, threads, wood, and other supplies for our artisan and farming projects." }
];

const Donate = () => {
  const { isAuthenticated, loginWithGoogle } = useAuth();
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [type, setType] = useState('one-time'); // one-time or monthly
  
  const presetAmounts = [500, 1000, 2000, 5000];

  const handlePresetClick = (val) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    setCustomAmount(val);
    if(val) setAmount(parseInt(val, 10) || 0);
  };

  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Leaderboard states
  const [supporters, setSupporters] = useState([]);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  
  // Success modal states
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [latestDonation, setLatestDonation] = useState(null);

  // Login gate modal state
  const [isLoginGateOpen, setIsLoginGateOpen] = useState(false);

  // Fetch recent supporters
  const fetchSupporters = async () => {
    try {
      const { data } = await api.get('/donations/leaderboard?limit=5');
      if (data.success) {
        setSupporters(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    }
  };

  useEffect(() => {
    fetchSupporters();
  }, []);

  // Time ago helper
  const timeAgo = (dateStr) => {
    const diff = Math.floor((new Date() - new Date(dateStr)) / 1000);
    if (diff < 60) return `Just now`;
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return `${Math.floor(diff / 86400)} days ago`;
  };

  const handleDonate = async () => {
    if (!amount || amount <= 0) {
      toast.error('Please select or enter a valid amount.');
      return;
    }

    // Guard: user must be logged in with Google
    if (!isAuthenticated) {
      setIsLoginGateOpen(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const fullName = `${firstName} ${lastName}`.trim() || 'Anonymous';
      const payload = {
        amount,
        cause: 'General',
        frequency: type,
        name: fullName,
        email,
        message
      };

      const res = await api.post('/donations/mock-donate', payload);
      
      if (res.data.success) {
        setLatestDonation({
          name: fullName,
          amount,
          message: "Your generosity seeds hope and nurtures lives! 🌟"
        });
        setIsSuccessOpen(true);
        // Reset form slightly
        setFirstName('');
        setLastName('');
        setEmail('');
        setMessage('');
        fetchSupporters(); // update leaderboard
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Donation failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 dark:bg-nature-900 transition-colors duration-300">
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto">
          <AnimatedContent direction="up">
            <span className="text-nature-600 dark:text-nature-400 font-bold tracking-widest uppercase mb-4 block transition-colors duration-300">
              Support Our Mission
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-earth-900 dark:text-nature-50 mb-6 transition-colors duration-300">Empower Lives, <br/>Restore Dignity</h1>
            <p className="text-xl text-earth-600 dark:text-nature-300 transition-colors duration-300">
              Your contribution directly builds homes, funds medical treatments, and provides the raw materials our residents need to become self-reliant.
            </p>
          </AnimatedContent>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Donation Form */}
          <div className="lg:col-span-7">
            <BorderGlow>
              <div className="bg-white/80 dark:bg-nature-900/80 backdrop-blur-xl rounded-2xl p-8 shadow-xl transition-colors duration-300">
                <h3 className="font-serif text-2xl font-bold text-earth-900 dark:text-nature-50 mb-6 transition-colors duration-300">Choose Your Impact</h3>
                
                {/* Donation Type Toggle */}
                <div className="flex p-1 bg-earth-100 dark:bg-nature-800 rounded-lg mb-8 transition-colors duration-300">
                  <button 
                    onClick={() => setType('one-time')}
                    className={`flex-1 py-3 text-sm font-bold rounded-md transition-all ${type === 'one-time' ? 'bg-white dark:bg-nature-700 text-nature-700 dark:text-nature-100 shadow-sm' : 'text-earth-600 dark:text-nature-400 hover:text-earth-800 dark:hover:text-nature-200'}`}
                  >
                    Give Once
                  </button>
                  <button 
                    onClick={() => setType('monthly')}
                    className={`flex-1 py-3 text-sm font-bold rounded-md transition-all ${type === 'monthly' ? 'bg-white dark:bg-nature-700 text-nature-700 dark:text-nature-100 shadow-sm' : 'text-earth-600 dark:text-nature-400 hover:text-earth-800 dark:hover:text-nature-200'}`}
                  >
                    Monthly
                  </button>
                </div>

                {/* Amount Selection */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {presetAmounts.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => handlePresetClick(preset)}
                      className={`py-4 rounded-xl font-bold text-lg border-2 transition-all ${
                        amount === preset && !customAmount
                          ? 'border-nature-500 bg-nature-50 dark:bg-nature-800/80 text-nature-700 dark:text-nature-200'
                          : 'border-earth-200 dark:border-nature-700 text-earth-700 dark:text-nature-300 hover:border-nature-300 dark:hover:border-nature-500'
                      }`}
                    >
                      ₹{preset}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-8">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-earth-500 dark:text-nature-400 font-bold text-xl">₹</span>
                    <input 
                      type="text" 
                      placeholder="Custom Amount"
                      value={customAmount}
                      onChange={handleCustomChange}
                      className="w-full pl-10 pr-4 py-4 rounded-xl border border-earth-200 dark:border-nature-700 bg-white dark:bg-nature-800 focus:border-nature-500 dark:focus:border-nature-400 focus:ring-2 focus:ring-nature-200 outline-none transition-all text-lg font-bold text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500"
                    />
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4 mb-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="First Name (Optional)" 
                      value={firstName}
                      onChange={e => setFirstName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors" 
                    />
                    <input 
                      type="text" 
                      placeholder="Last Name" 
                      value={lastName}
                      onChange={e => setLastName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors" 
                    />
                  </div>
                  <input 
                    type="email" 
                    placeholder="Email Address (Optional)" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors" 
                  />
                  <textarea 
                    placeholder="Leave a message of support... (Optional)" 
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    rows="2"
                    className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors resize-none" 
                  />
                </div>

                <div className="flex items-start gap-3 mb-8 text-sm text-earth-600 dark:text-nature-300">
                  <ShieldCheck className="w-5 h-5 text-nature-600 dark:text-nature-400 flex-shrink-0 mt-0.5" />
                  <p>All donations are secure and encrypted. You will receive an 80G tax exemption receipt on your provided email address within 24 hours.</p>
                </div>

                <button 
                  onClick={handleDonate}
                  disabled={isSubmitting}
                  className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
                  ) : (
                    <><Heart className="w-5 h-5" /> Donate ₹{amount || 0} {type === 'monthly' ? 'Monthly' : ''}</>
                  )}
                </button>
                
              </div>
            </BorderGlow>
          </div>

          {/* Right Sidebar: Impact & Info */}
          <div className="lg:col-span-5 space-y-8">
            <AnimatedContent direction="left">
              <div className="bg-nature-900 dark:bg-nature-950 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden transition-colors duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 dark:bg-white/5 rounded-full blur-2xl -mt-10 -mr-10"></div>
                
                <h3 className="font-serif text-2xl font-bold mb-6 relative z-10">Where Your Money Goes</h3>
                
                <div className="space-y-6 relative z-10">
                  {impactAreas.map((area, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                        <area.icon className="w-6 h-6 text-earth-300" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">{area.title}</h4>
                        <p className="text-sm text-earth-200 leading-relaxed">{area.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedContent>

            <AnimatedContent direction="up" delay={0.2}>
              <div className="glass-panel dark:bg-nature-900/60 p-6 rounded-2xl border dark:border-nature-700/50">
                <h4 className="font-bold text-earth-900 dark:text-nature-50 mb-4 flex items-center gap-2 transition-colors duration-300">
                  <Users className="w-5 h-5 text-nature-600 dark:text-nature-400" /> Recent Supporters
                </h4>
                <div className="space-y-4 min-h-[160px]">
                  {supporters.length === 0 ? (
                    <p className="text-sm text-earth-500 dark:text-nature-400 italic text-center py-6">
                      Be the first to donate today!
                    </p>
                  ) : (
                    supporters.slice(0, 3).map((donor, idx) => (
                      <div key={idx} className="flex justify-between items-center pb-4 border-b border-earth-100 dark:border-nature-800 last:border-0 last:pb-0 transition-colors duration-300">
                        <div>
                          <p className="font-semibold text-earth-800 dark:text-nature-100">{donor.name}</p>
                          <p className="text-xs text-earth-500 dark:text-nature-400">{timeAgo(donor.date)}</p>
                        </div>
                        <span className="font-bold text-nature-700 dark:text-nature-300">₹{donor.amount}</span>
                      </div>
                    ))
                  )}
                </div>
                
                {supporters.length > 0 && (
                  <button 
                    onClick={() => setIsLeaderboardOpen(true)}
                    className="w-full mt-6 py-2 text-nature-600 dark:text-nature-400 font-bold hover:bg-nature-50 dark:hover:bg-nature-800 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    View Community Leaderboard <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </AnimatedContent>
          </div>

        </div>
      </div>

      {/* LOGIN GATE MODAL */}
      <AnimatePresence>
        {isLoginGateOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-earth-900/70 backdrop-blur-md"
            onClick={() => setIsLoginGateOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-nature-900 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden relative"
            >
              {/* Gradient top bar */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-nature-400 via-earth-400 to-nature-500" />

              <button
                onClick={() => setIsLoginGateOpen(false)}
                className="absolute top-4 right-4 text-earth-300 hover:text-earth-600 dark:text-nature-600 dark:hover:text-nature-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="px-8 pt-10 pb-8 text-center">
                {/* Icon */}
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-nature-100 to-earth-100 dark:from-nature-800 dark:to-nature-700 flex items-center justify-center mb-6 shadow-inner">
                  <Heart className="w-10 h-10 text-nature-500" fill="currentColor" />
                </div>

                <h2 className="text-2xl font-serif font-bold text-earth-900 dark:text-nature-50 mb-2">
                  Sign in to Donate
                </h2>
                <p className="text-earth-500 dark:text-nature-400 text-sm mb-8 leading-relaxed">
                  Please sign in with your Google account to complete your donation of{' '}
                  <span className="font-bold text-nature-600 dark:text-nature-300">₹{amount}</span>.
                  Your contribution helps us serve more lives.
                </p>

                {/* Google Sign-in Button */}
                <button
                  onClick={() => { setIsLoginGateOpen(false); loginWithGoogle(); }}
                  className="w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl font-semibold text-earth-800 dark:text-nature-100 bg-white dark:bg-nature-800 border-2 border-earth-200 dark:border-nature-600 hover:border-nature-400 dark:hover:border-nature-400 hover:shadow-md transition-all duration-200 group mb-3"
                >
                  {/* Google SVG logo */}
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                  <LogIn className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-1 transition-opacity" />
                </button>

                <button
                  onClick={() => setIsLoginGateOpen(false)}
                  className="w-full py-2.5 text-sm text-earth-400 dark:text-nature-500 hover:text-earth-600 dark:hover:text-nature-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUCCESS MODAL POPUP */}
      <AnimatePresence>
        {isSuccessOpen && latestDonation && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-earth-900/60 backdrop-blur-md"
            onClick={() => setIsSuccessOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-nature-900 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-nature-400 via-nature-500 to-earth-400"></div>
              
              <button 
                onClick={() => setIsSuccessOpen(false)}
                className="absolute top-4 right-4 text-earth-400 hover:text-earth-600 dark:text-nature-500 dark:hover:text-nature-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 text-center">
                <div className="w-20 h-20 mx-auto bg-nature-100 dark:bg-nature-800 rounded-full flex items-center justify-center mb-6">
                  <Heart className="w-10 h-10 text-nature-500 animate-pulse drop-shadow-[0_0_10px_rgba(74,103,65,0.5)]" fill="currentColor" />
                </div>
                
                <h2 className="text-3xl font-serif font-bold text-earth-900 dark:text-nature-50 mb-2">Thank You!</h2>
                
                <div className="bg-nature-50 dark:bg-nature-800/50 rounded-xl p-4 my-6 border border-nature-100 dark:border-nature-700/50">
                  <p className="text-lg text-earth-800 dark:text-nature-200">
                    <span className="font-bold text-nature-700 dark:text-nature-300">{latestDonation.name}</span> has generously donated<br/>
                    <span className="font-bold text-2xl text-earth-900 dark:text-white mt-1 block">₹{latestDonation.amount}</span>
                  </p>
                </div>
                
                <p className="text-earth-600 dark:text-nature-400 italic font-medium">
                  "{latestDonation.message}"
                </p>
                
                <button 
                  onClick={() => setIsSuccessOpen(false)}
                  className="mt-8 btn-primary w-full py-3"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEADERBOARD FULL MODAL */}
      <AnimatePresence>
        {isLeaderboardOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[100] flex animate-in items-center justify-center p-4 bg-earth-900/60 backdrop-blur-sm"
            onClick={() => setIsLeaderboardOpen(false)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-nature-900 rounded-2xl w-full max-w-lg max-h-[80vh] flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-earth-100 dark:border-nature-800 flex justify-between items-center">
                <h2 className="font-serif text-2xl font-bold flex items-center gap-2 dark:text-nature-50">
                  <Users className="text-nature-600" /> Community Leaderboard
                </h2>
                <button onClick={() => setIsLeaderboardOpen(false)} className="text-earth-400 hover:text-earth-800 dark:hover:text-nature-200 p-1">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {supporters.map((donor, idx) => (
                  <div key={idx} className="bg-earth-50 dark:bg-nature-800/50 rounded-xl p-4 flex justify-between items-center border border-earth-100 dark:border-nature-800">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-nature-100 dark:bg-nature-700 text-nature-700 dark:text-nature-200 font-bold flex items-center justify-center text-lg">
                        {donor.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-earth-900 dark:text-nature-100">{donor.name}</p>
                        <p className="text-xs text-earth-500 dark:text-nature-400">{timeAgo(donor.date)}</p>
                        {donor.message && (
                          <p className="text-sm text-nature-600 dark:text-nature-400 mt-1 italic line-clamp-2">"{donor.message}"</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-lg text-earth-800 dark:text-nature-200">₹{donor.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Donate;
