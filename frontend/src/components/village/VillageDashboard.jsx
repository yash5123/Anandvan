import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { motion } from 'framer-motion';
import { MapPin, Users, BookOpen, CheckCircle2, Factory, Zap, Stethoscope, Droplet, Wifi } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const VillageDashboard = () => {
  const [village, setVillage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVillage = async () => {
      try {
        const res = await api.get(`/village/Anandvan`);
        if (res.data.success) {
          setVillage(res.data.data);
        } else {
          setError(res.data.message || 'Failed to load village data.');
        }
      } catch (err) {
        console.error("Village data fetch error:", err);
        setError("Error connecting to server. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchVillage();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-20">
        <div className="w-10 h-10 border-4 border-nature-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !village) {
    return (
      <div className="text-center p-10 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl mx-auto max-w-4xl">
        <p>{error || "Village data not available."}</p>
      </div>
    );
  }

  const { 
    demographics = {}, 
    literacy = {}, 
    derived = {}, 
    facilities = {}, 
    address = {}, 
    social_links = [] 
  } = village || {};
  
  const fbLink = Array.isArray(social_links) ? social_links.find(s => s.platform === 'facebook') : null;

  const popData = [
    { name: 'Total', value: demographics?.population?.total ?? demographics?.population ?? 0 },
    { name: 'Male', value: demographics?.population?.male ?? demographics?.male ?? 0 },
    { name: 'Female', value: demographics?.population?.female ?? demographics?.female ?? 0 },
    { name: 'SC', value: demographics?.sc_population?.total ?? 0 },
    { name: 'ST', value: demographics?.st_population?.total ?? 0 }
  ];

  const litData = [
    { name: 'Literate', value: literacy?.literate?.total ?? 0, color: '#10b981' }, 
    { name: 'Illiterate', value: literacy?.illiterate?.total ?? 0, color: '#f43f5e' }
  ];

  const facilityIcons = [
    { key: 'electricity', label: 'Electricity', icon: Zap },
    { key: 'education', label: 'Education', icon: BookOpen },
    { key: 'medical', label: 'Medical', icon: Stethoscope },
    { key: 'tap_water', label: 'Water', icon: Droplet },
    { key: 'communication', label: 'Connectivity', icon: Wifi },
    { key: 'bus', label: 'Public Transport', icon: Factory }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans">
      <div className="text-center mb-16">
        <span className="text-nature-600 dark:text-nature-400 font-bold tracking-widest uppercase mb-4 block text-sm">Village Profile</span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-earth-900 dark:text-nature-50">Discover {village.name}</h2>
        <p className="text-earth-600 dark:text-nature-300 max-w-2xl mx-auto">
          An interactive look at our community demographic metrics, established facilities, and location based on the 2011 Census.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Basic Info Card */}
        <div className="glass-panel p-8 bg-white dark:bg-nature-800 rounded-3xl shadow-sm border border-earth-100 dark:border-nature-700 col-span-1 lg:col-span-1">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-earth-900 dark:text-nature-100">
            <MapPin className="text-nature-500" /> Location Details
          </h3>
          <ul className="space-y-4 text-earth-700 dark:text-nature-300">
            <li className="flex justify-between border-b pb-2 dark:border-nature-700 font-medium">
              <span className="opacity-70">Pincode</span>
              <span className="text-earth-900 dark:text-nature-50">{address?.pincode || 'N/A'}</span>
            </li>
            <li className="flex justify-between border-b pb-2 dark:border-nature-700 font-medium">
              <span className="opacity-70">Area</span>
              <span className="text-earth-900 dark:text-nature-50">{village?.areaSqKm || 'N/A'} Sq. Km</span>
            </li>
            <li className="flex justify-between border-b pb-2 dark:border-nature-700 font-medium">
              <span className="opacity-70">District</span>
              <span className="text-earth-900 dark:text-nature-50">{address?.district || 'Chandrapur'}</span>
            </li>
            <li className="flex justify-between pb-2 font-medium">
              <span className="opacity-70">State</span>
              <span className="text-earth-900 dark:text-nature-50">{address?.state || 'Maharashtra'}</span>
            </li>
          </ul>

          <div className="mt-8 bg-earth-50 dark:bg-nature-900 p-4 rounded-xl border border-earth-200 dark:border-nature-700">
            <p className="font-medium text-sm text-earth-800 dark:text-nature-200 mb-2">Full Address</p>
            <p className="text-sm leading-relaxed text-earth-600 dark:text-nature-400">{address?.full || 'Anandvan Village, Maharashtra'}</p>
          </div>

          {fbLink && (
            <a 
              href={fbLink.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#1877F2] hover:bg-[#166fe5] text-white rounded-xl transition-colors font-medium"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
              Official Facebook Page
            </a>
          )}
        </div>

        {/* Demographics Area */}
        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="glass-panel p-6 bg-white dark:bg-nature-800 rounded-3xl shadow-sm border border-earth-100 dark:border-nature-700 flex flex-col items-center">
            <h3 className="text-lg font-bold mb-2 text-earth-900 dark:text-nature-100 w-full text-left">Population Breakdown</h3>
            <p className="text-sm text-earth-500 mb-6 w-full text-left">Total: <strong className="text-earth-900 dark:text-white">{demographics?.population?.total ?? demographics?.population ?? 0}</strong> | Sex Ratio: <strong>{derived?.sex_ratio || 'N/A'}</strong></p>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={popData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <XAxis dataKey="name" tick={{fill: '#8b8378', fontSize: 12}} />
                  <YAxis tick={{fill: '#8b8378', fontSize: 12}} />
                  <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {popData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#047857' : index < 3 ? '#34d399' : '#a7f3d0'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel p-6 bg-white dark:bg-nature-800 rounded-3xl shadow-sm border border-earth-100 dark:border-nature-700 flex flex-col items-center">
             <h3 className="text-lg font-bold mb-2 text-earth-900 dark:text-nature-100 w-full text-left">Literacy Spread</h3>
             <p className="text-sm text-earth-500 mb-6 w-full text-left">Rate: <strong className="text-emerald-600 dark:text-emerald-400">{derived?.literacy_rate || 'N/A'}%</strong></p>
             <div className="w-full h-64 relative">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={litData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {litData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}} />
                  </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                 <span className="text-2xl font-bold text-earth-900 dark:text-white">{demographics?.population?.total ?? demographics?.population ?? 0}</span>
                 <span className="text-xs text-earth-500">People</span>
               </div>
             </div>
             <div className="flex gap-6 mt-2">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span><span className="text-sm text-earth-600 dark:text-nature-300">Literate</span></div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-rose-500"></span><span className="text-sm text-earth-600 dark:text-nature-300">Illiterate</span></div>
             </div>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Facilities Checklist */}
        <div className="glass-panel p-8 bg-white dark:bg-nature-800 rounded-3xl shadow-sm border border-earth-100 dark:border-nature-700">
           <h3 className="text-xl font-bold mb-6 text-earth-900 dark:text-nature-100">Village Facilities</h3>
           <div className="grid grid-cols-2 gap-y-6 gap-x-4">
             {facilityIcons.map((f, idx) => (
               <div key={idx} className="flex items-center gap-3">
                 <div className={`p-2 rounded-lg ${facilities?.[f.key] ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'}`}>
                   {React.createElement(f.icon, { size: 20 })}
                 </div>
                 <div className="flex flex-col">
                   <span className="font-medium text-earth-800 dark:text-nature-200">{f.label}</span>
                   {facilities?.[f.key] ? 
                     <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Available</span> : 
                     <span className="text-xs text-red-500 dark:text-red-400">Not Available</span>
                   }
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Map */}
        <div className="glass-panel p-2 bg-white dark:bg-nature-800 rounded-3xl shadow-sm border border-earth-100 dark:border-nature-700 min-h-[300px] relative overflow-hidden">
          <iframe 
            width="100%" 
            height="100%" 
            style={{ border: 0, borderRadius: '1.25rem', minHeight: '300px' }} 
            loading="lazy" 
            allowFullScreen 
            referrerPolicy="no-referrer-when-downgrade" 
            src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY_HERE&q=722C%2BW9J+Warora+Maharashtra`}>
          </iframe>
          {/* Note: since there's no Maps API key provided typically, we might fallback to OSM or an interactive label. But wait, embed/v1 needs an API key. I will use a generic maps link or iframe format without key if possible. Let's use OpenStreetMap for standard embed. */}
          <div className="absolute inset-0 bg-nature-100 dark:bg-nature-900 rounded-3xl flex flex-col items-center justify-center p-6 text-center z-10">
             <MapPin className="w-12 h-12 text-nature-500 mb-4" />
             <h4 className="font-bold text-lg mb-2 text-earth-900 dark:text-white">Location Map</h4>
             <p className="text-earth-600 dark:text-nature-400 text-sm mb-4">View Anandvan's precise location on the map.</p>
             <a href={`https://maps.google.com/?q=${encodeURIComponent((address?.plus_code || '') + ' ' + (address?.district || 'Warora') + ' ' + (address?.state || 'Maharashtra'))}`} target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-nature-600 text-white rounded-full text-sm font-medium hover:bg-nature-700 transition-colors">
               Open in Google Maps
             </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VillageDashboard;
