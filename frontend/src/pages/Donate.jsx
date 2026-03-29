import React, { useState } from 'react';
import { Heart, ArrowRight, ShieldCheck, HeartHandshake, Leaf, Users } from 'lucide-react';
import AnimatedContent from '../components/ui/AnimatedContent';
import BorderGlow from '../components/ui/BorderGlow';

const impactAreas = [
  { icon: HeartHandshake, title: "Medical Care", desc: "Provides specialized treatment, medication, and rehabilitation for residents." },
  { icon: Users, title: "Housing & Food", desc: "Covers daily living expenses, nutritious meals, and maintaining safe shelters." },
  { icon: Leaf, title: "Raw Materials", desc: "Funds seeds, threads, wood, and other supplies for our artisan and farming projects." }
];

const Donate = () => {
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
    if(val) setAmount(parseInt(val, 10));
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
            <h1 className="heading-primary mb-6 transition-colors duration-300">Empower Lives, <br/>Restore Dignity</h1>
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
                    <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors" />
                    <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors" />
                  </div>
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors" />
                  <input type="text" placeholder="PAN Number (for 80G Tax Exemption)" className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-900/50 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-400 transition-colors" />
                </div>

                <div className="flex items-start gap-3 mb-8 text-sm text-earth-600 dark:text-nature-300">
                  <ShieldCheck className="w-5 h-5 text-nature-600 dark:text-nature-400 flex-shrink-0 mt-0.5" />
                  <p>All donations are secure and encrypted. You will receive an 80G tax exemption receipt on your provided email address within 24 hours.</p>
                </div>

                <button className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" />
                  Donate ₹{amount || 0} {type === 'monthly' ? 'Monthly' : ''}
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
                <div className="space-y-4">
                  {[
                    { name: "Aarav Sharma", amount: 5000, time: "2 hours ago" },
                    { name: "Priya Patel", amount: 2000, time: "5 hours ago" },
                    { name: "Anonymous", amount: 10000, time: "1 day ago" }
                  ].map((donor, idx) => (
                    <div key={idx} className="flex justify-between items-center pb-4 border-b border-earth-100 dark:border-nature-800 last:border-0 last:pb-0 transition-colors duration-300">
                      <div>
                        <p className="font-semibold text-earth-800 dark:text-nature-100">{donor.name}</p>
                        <p className="text-xs text-earth-500 dark:text-nature-400">{donor.time}</p>
                      </div>
                      <span className="font-bold text-nature-700 dark:text-nature-300">₹{donor.amount}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-2 text-nature-600 dark:text-nature-400 font-bold hover:bg-nature-50 dark:hover:bg-nature-800 rounded-lg transition-colors flex items-center justify-center gap-1">
                  View Leaderboard <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </AnimatedContent>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Donate;
