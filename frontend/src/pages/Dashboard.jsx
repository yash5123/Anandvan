import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Package, Heart, LogOut, Settings, Bell } from 'lucide-react';
import BorderGlow from '../components/ui/BorderGlow';

// Mock Data
const mockUser = {
  name: "Yash S",
  email: "yash@example.com",
  joinDate: "March 2024",
  totalDonated: 15500,
  orders: [
    { id: "ORD-12345", date: "2024-03-15", items: "Handwoven Saree, Organic Honey", total: 1950, status: "Delivered" },
    { id: "ORD-12346", date: "2024-03-25", items: "Bamboo Basket", total: 850, status: "Processing" }
  ],
  donations: [
    { id: "DON-001", date: "2024-03-01", amount: 5000, type: "One-time", receipt: "Available" },
    { id: "DON-002", date: "2024-03-20", amount: 10500, type: "One-time", receipt: "Available" }
  ]
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('profile'); // profile, orders, donations

  const SidebarButton = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left ${
        activeTab === id 
        ? 'bg-nature-600 dark:bg-nature-500 text-white shadow-md' 
        : 'text-earth-600 dark:text-nature-400 hover:bg-earth-100 dark:hover:bg-nature-800/50 hover:text-earth-900 dark:hover:text-nature-50'
      }`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 dark:bg-nature-900 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="font-serif text-4xl font-bold text-earth-900 dark:text-nature-50 mb-2 transition-colors duration-300">My Account</h1>
              <p className="text-earth-600 dark:text-nature-300 transition-colors duration-300">Welcome back, {mockUser.name.split(' ')[0]}</p>
            </div>
            
            <button className="btn-outline flex items-center gap-2">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="w-full lg:w-64 flex-shrink-0 space-y-2">
            <div className="glass-panel p-4 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300">
              <SidebarButton id="profile" icon={User} label="Profile Info" />
              <SidebarButton id="orders" icon={Package} label="Order History" />
              <SidebarButton id="donations" icon={Heart} label="My Donations" />
              <SidebarButton id="settings" icon={Settings} label="Settings" />
            </div>
            
            {/* Impact Summary Mini Card */}
            <BorderGlow className="mt-6">
              <div className="p-6 bg-nature-900 dark:bg-nature-950 text-white rounded-2xl text-center relative overflow-hidden transition-colors duration-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl -mt-8 -mr-8"></div>
                <Heart className="w-8 h-8 text-earth-300 mx-auto mb-3 relative z-10" />
                <p className="text-sm text-nature-200 font-medium mb-1 relative z-10">Total Impact</p>
                <p className="text-3xl font-bold relative z-10">₹{mockUser.totalDonated.toLocaleString()}</p>
              </div>
            </BorderGlow>
          </motion.div>

          {/* Main Content Area */}
          <div className="flex-grow">
            <AnimatePresence mode="wait">
              
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass-panel p-8 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300"
                >
                  <h3 className="font-serif text-2xl font-bold text-earth-900 dark:text-nature-50 mb-6 transition-colors duration-300">Personal Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <label className="block text-sm font-medium text-earth-500 dark:text-nature-400 mb-2 transition-colors duration-300">Full Name</label>
                      <input type="text" defaultValue={mockUser.name} className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-800 border border-earth-200 dark:border-nature-700 dark:text-nature-50 focus:outline-none focus:border-nature-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-earth-500 dark:text-nature-400 mb-2 transition-colors duration-300">Email Address</label>
                      <input type="email" defaultValue={mockUser.email} disabled className="w-full px-4 py-3 rounded-lg bg-earth-100 dark:bg-nature-800/50 border border-earth-200 dark:border-nature-700 text-earth-500 dark:text-nature-500 cursor-not-allowed transition-colors" />
                    </div>
                  </div>

                  <div className="border-t border-earth-200 dark:border-nature-700/50 pt-8 transition-colors duration-300">
                    <h4 className="font-bold text-earth-800 dark:text-nature-100 mb-4 flex items-center gap-2 transition-colors duration-300">
                      <Bell className="w-5 h-5 text-nature-600 dark:text-nature-400" /> Notification Preferences
                    </h4>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 text-earth-700 dark:text-nature-300 cursor-pointer transition-colors duration-300">
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-white dark:bg-nature-800 text-nature-600 focus:ring-nature-500 border-earth-300 dark:border-nature-600" />
                        Receive updates about artisan projects
                      </label>
                      <label className="flex items-center gap-3 text-earth-700 dark:text-nature-300 cursor-pointer transition-colors duration-300">
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-white dark:bg-nature-800 text-nature-600 focus:ring-nature-500 border-earth-300 dark:border-nature-600" />
                        Order status notifications
                      </label>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button className="btn-primary">Save Changes</button>
                  </div>
                </motion.div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass-panel p-8 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300"
                >
                  <h3 className="font-serif text-2xl font-bold text-earth-900 dark:text-nature-50 mb-6 flex items-center gap-3 transition-colors duration-300">
                    <Package className="text-nature-600 dark:text-nature-400" /> Order History
                  </h3>
                  
                  {mockUser.orders.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-earth-200 dark:border-nature-700/50 text-earth-500 dark:text-nature-400 text-sm transition-colors duration-300">
                            <th className="pb-4 font-medium">Order ID</th>
                            <th className="pb-4 font-medium">Date</th>
                            <th className="pb-4 font-medium">Items</th>
                            <th className="pb-4 font-medium">Total</th>
                            <th className="pb-4 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-earth-100 dark:divide-nature-800/50">
                          {mockUser.orders.map((order) => (
                            <tr key={order.id} className="text-earth-800 dark:text-nature-300 hover:bg-earth-50/50 dark:hover:bg-nature-800/30 transition-colors">
                              <td className="py-4 font-medium">{order.id}</td>
                              <td className="py-4 text-earth-600 dark:text-nature-400">{new Date(order.date).toLocaleDateString()}</td>
                              <td className="py-4 max-w-[200px] truncate" title={order.items}>{order.items}</td>
                              <td className="py-4 font-bold">₹{order.total}</td>
                              <td className="py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                  order.status === 'Delivered' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                                }`}>
                                  {order.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-earth-500 dark:text-nature-400 transition-colors duration-300">
                      <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>You haven't placed any orders yet.</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Donations Tab */}
              {activeTab === 'donations' && (
                <motion.div
                  key="donations"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass-panel p-8 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300"
                >
                  <h3 className="font-serif text-2xl font-bold text-earth-900 dark:text-nature-50 mb-6 flex items-center gap-3 transition-colors duration-300">
                    <Heart className="text-nature-600 dark:text-nature-400" /> My Donations
                  </h3>
                  
                  {mockUser.donations.length > 0 ? (
                    <div className="space-y-4">
                      {mockUser.donations.map((donation) => (
                        <div key={donation.id} className="bg-white dark:bg-nature-800/80 border border-earth-200 dark:border-nature-700/50 p-6 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-all duration-300">
                          <div>
                            <p className="font-bold text-earth-900 dark:text-nature-50 text-lg">{`₹${donation.amount}`}</p>
                            <p className="text-earth-500 dark:text-nature-400 text-sm">
                              {new Date(donation.date).toLocaleDateString()} • {donation.type}
                            </p>
                          </div>
                          
                          <div className="flex gap-3 w-full sm:w-auto">
                            <button className="flex-1 sm:flex-none px-4 py-2 bg-earth-100 dark:bg-nature-700/50 text-earth-700 dark:text-nature-300 rounded-lg text-sm font-medium hover:bg-earth-200 dark:hover:bg-nature-600 transition-colors">
                              View Certificate
                            </button>
                            <button className="flex-1 sm:flex-none px-4 py-2 border border-nature-600 dark:border-nature-500 text-nature-700 dark:text-nature-400 rounded-lg text-sm font-medium hover:bg-nature-50 dark:hover:bg-nature-800 transition-colors">
                              80G Receipt
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-earth-500 dark:text-nature-400 transition-colors duration-300">
                      <Heart className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>You haven't made any donations yet.</p>
                    </div>
                  )}
                </motion.div>
              )}
              
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
