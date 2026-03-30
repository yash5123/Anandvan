import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Package, Heart, LogOut, Settings,
  X, Printer, Shield, Phone, MapPin, ExternalLink, AlertCircle, LocateFixed, Loader2, CheckCircle2,
} from 'lucide-react';

/* ─── Indian phone validation ────────────────────────────────────── */
// State stores ONLY the 10 bare digits. +91 is rendered as a static prefix label.
const INDIAN_PHONE_RE = /^[6-9]\d{9}$/;

const validatePhone = (digits) => {
  if (!digits) return '';   // empty = optional, no error
  if (!/^\d+$/.test(digits)) return 'Only digits are allowed';
  if (digits.length < 10) return 'Phone number must be exactly 10 digits';
  if (!INDIAN_PHONE_RE.test(digits)) return 'Must start with 6, 7, 8, or 9';
  return '';
};

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import toast from 'react-hot-toast';

/* ─────────────────────────────────────────────────────────────────── */
/*  Helpers                                                             */
/* ─────────────────────────────────────────────────────────────────── */
const formatOrderId = (order) => {
  if (order.orderNumber) return `#${String(order.orderNumber).padStart(4, '0')}`;
  // Fallback for older orders without a sequential number
  return `#${order._id.slice(-4).toUpperCase()}`;
};

const getOrderItemNames = (order) =>
  order.items?.map((i) => i.product?.name || 'Product').join(', ') || '—';

const STATUS_STYLES = {
  delivered:  'bg-green-100  dark:bg-green-900/30  text-green-700  dark:text-green-400',
  confirmed:  'bg-blue-100   dark:bg-blue-900/30   text-blue-700   dark:text-blue-400',
  shipped:    'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  cancelled:  'bg-red-100    dark:bg-red-900/30    text-red-700    dark:text-red-400',
  pending:    'bg-gray-100   dark:bg-gray-900/30   text-gray-600   dark:text-gray-400',
};

/* ─────────────────────────────────────────────────────────────────── */
/*  Receipt Modal                                                       */
/* ─────────────────────────────────────────────────────────────────── */
const ReceiptModal = ({ donation, user, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.92, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 340, damping: 26 }}
      className="bg-white dark:bg-nature-900 rounded-2xl shadow-2xl w-full max-w-md p-8 relative"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-earth-400 hover:text-earth-700 dark:hover:text-white transition-colors"
        aria-label="Close receipt"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Header */}
      <div className="text-center mb-6">
        <Heart className="w-10 h-10 text-nature-600 mx-auto mb-3" />
        <h2 className="font-serif text-2xl font-bold text-earth-900 dark:text-nature-50">
          Donation Receipt
        </h2>
        <p className="text-earth-400 dark:text-nature-400 text-sm mt-1">AnandVan Foundation</p>
      </div>

      {/* Details table */}
      <div className="border border-earth-200 dark:border-nature-700 rounded-xl overflow-hidden mb-6 text-sm">
        {[
          { label: 'Donor Name',     value: user?.name  || 'Donor' },
          { label: 'Email',          value: user?.email || '—' },
          {
            label: 'Amount',
            value: `₹${donation.amount?.toLocaleString('en-IN')}`,
            cls:   'font-bold text-nature-600 dark:text-nature-400',
          },
          {
            label: 'Date',
            value: new Date(donation.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'long', year: 'numeric',
            }),
          },
          { label: 'Cause',     value: donation.cause     || 'General' },
          { label: 'Frequency', value: donation.frequency === 'monthly' ? 'Monthly' : 'One-time' },
          ...(donation.razorpayPaymentId
            ? [{ label: 'Transaction ID', value: donation.razorpayPaymentId.slice(-12), cls: 'font-mono text-xs' }]
            : []),
        ].map((row, i) => (
          <div
            key={i}
            className="flex justify-between items-center px-5 py-3 border-b last:border-0 border-earth-100 dark:border-nature-800"
          >
            <span className="text-earth-500 dark:text-nature-400">{row.label}</span>
            <span className={`text-earth-900 dark:text-nature-50 font-medium text-right ${row.cls || ''}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-earth-400 dark:text-nature-500 text-center mb-5">
        Thank you for your generous contribution to AnandVan. This receipt is for your records.
      </p>

      <button
        onClick={() => window.print()}
        className="btn-primary flex items-center gap-2 mx-auto"
      >
        <Printer className="w-4 h-4" /> Print Receipt
      </button>
    </motion.div>
  </motion.div>
);

/* ─────────────────────────────────────────────────────────────────── */
/*  Spinner helper                                                      */
/* ─────────────────────────────────────────────────────────────────── */
const Spinner = ({ text = 'Loading…' }) => (
  <div className="text-center py-14">
    <div className="w-8 h-8 border-2 border-nature-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
    <p className="text-earth-500 dark:text-nature-400 text-sm">{text}</p>
  </div>
);

/* ─────────────────────────────────────────────────────────────────── */
/*  Dashboard                                                           */
/* ─────────────────────────────────────────────────────────────────── */
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  /* Orders */
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const ordersFetched = useRef(false);

  /* Donations */
  const [donations, setDonations] = useState([]);
  const [donationsLoading, setDonationsLoading] = useState(false);
  const donationsFetched = useRef(false);

  /* Receipt modal */
  const [receiptDonation, setReceiptDonation] = useState(null);

  /* Profile form fields — phone is stored as 10 bare digits, +91 shown as label */
  const [phone, setPhone] = useState('');
  const [city,  setCity]  = useState(user?.city  || '');
  const [phoneError, setPhoneError] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);

  /* Sync form when user loads */
  useEffect(() => {
    if (user) {
      // DB may store "9876543210" or "+919876543210" — normalise to bare digits
      const raw = (user.phone || '').replace(/^\+91/, '');
      setPhone(raw);
      setCity(user.city || '');
      setPhoneError('');
    }
  }, [user]);

  const handlePhoneChange = (e) => {
    // Only allow digits, cap at 10 characters
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
    setPhoneError(validatePhone(digits));
  };

  /* ── Locate city via browser GPS + BigDataCloud (no API key) ── */
  const [locating, setLocating] = useState(false);

  const handleLocateCity = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`
          );
          const data = await res.json();
          // Prefer city > locality > principalSubdivision
          const detected = data.city || data.locality || data.principalSubdivision || '';
          if (detected) {
            setCity(detected);
            toast.success(`City detected: ${detected}`);
          } else {
            toast.error('Could not determine city from your location.');
          }
        } catch {
          toast.error('Failed to fetch location data. Please try again.');
        } finally {
          setLocating(false);
        }
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          toast.error('Location access denied. Please allow location in your browser settings.');
        } else {
          toast.error('Could not get your location. Please enter city manually.');
        }
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  /* Fetch on tab switch (once only) */
  useEffect(() => {
    if (activeTab === 'orders' && !ordersFetched.current) {
      ordersFetched.current = true;
      fetchOrders();
    }
    if (activeTab === 'donations' && !donationsFetched.current) {
      donationsFetched.current = true;
      fetchDonations();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    setOrdersLoading(true);
    try {
      const { data } = await api.get('/users/me/orders');
      if (data.success) setOrders(data.data);
    } catch {
      toast.error('Could not load orders.');
    } finally {
      setOrdersLoading(false);
    }
  };

  const fetchDonations = async () => {
    setDonationsLoading(true);
    try {
      const { data } = await api.get('/users/me/donations');
      if (data.success) setDonations(data.data);
    } catch {
      toast.error('Could not load donations.');
    } finally {
      setDonationsLoading(false);
    }
  };

  const handleMarkDelivered = async (orderId) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/deliver`);
      if (data.success) {
        setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: 'delivered' } : o));
        toast.success('Order marked as delivered!');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update order.');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleSaveProfile = async () => {
    const err = validatePhone(phone);
    if (err) { setPhoneError(err); return; }
    setProfileSaving(true);
    // phone is already bare 10 digits — send directly
    const result = await updateProfile({ phone, city });
    setProfileSaving(false);
    if (result?.success) {
      toast.success('Profile updated!');
    } else {
      toast.error(result?.error || 'Failed to save changes.');
    }
  };

  /* ── Sidebar button ── */
  const SidebarButton = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-left ${
        activeTab === id
          ? 'bg-nature-600 dark:bg-nature-500 text-white shadow-md'
          : 'text-earth-600 dark:text-nature-400 hover:bg-earth-100 dark:hover:bg-nature-800/50 hover:text-earth-900 dark:hover:text-nature-50'
      }`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      {label}
    </button>
  );

  /* ─────────────────────────────────────────────────────────────── */
  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 dark:bg-nature-900 transition-colors duration-300">

      {/* Receipt Modal */}
      <AnimatePresence>
        {receiptDonation && (
          <ReceiptModal
            donation={receiptDonation}
            user={user}
            onClose={() => setReceiptDonation(null)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="font-serif text-4xl font-bold text-earth-900 dark:text-nature-50 mb-2 transition-colors duration-300">
                My Account
              </h1>
              <p className="text-earth-600 dark:text-nature-300 transition-colors duration-300">
                Welcome back, {user?.name?.split(' ')[0] || 'Friend'}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="btn-outline flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Sidebar ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full lg:w-64 flex-shrink-0"
          >
            <div className="glass-panel p-4 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300 space-y-1">
              <SidebarButton id="profile"   icon={User}     label="Profile Info"   />
              <SidebarButton id="orders"    icon={Package}  label="Order History"  />
              <SidebarButton id="donations" icon={Heart}    label="My Donations"   />
              <SidebarButton id="settings"  icon={Settings} label="Settings"       />
            </div>
          </motion.div>

          {/* ── Main content ── */}
          <div className="flex-grow">
            <AnimatePresence mode="wait">

              {/* ── PROFILE ── */}
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass-panel p-8 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300"
                >
                  <h3 className="font-serif text-2xl font-bold text-earth-900 dark:text-nature-50 mb-6 transition-colors duration-300">
                    Personal Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* Name – read-only (from Google) */}
                    <div>
                      <label className="block text-sm font-medium text-earth-500 dark:text-nature-400 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={user?.name || ''}
                        disabled
                        className="w-full px-4 py-3 rounded-lg bg-earth-100 dark:bg-nature-800/50 border border-earth-200 dark:border-nature-700 text-earth-600 dark:text-nature-400 cursor-not-allowed transition-colors"
                      />
                      <p className="text-xs text-earth-400 dark:text-nature-600 mt-1">Managed via your Google account</p>
                    </div>

                    {/* Email – read-only (from Google) */}
                    <div>
                      <label className="block text-sm font-medium text-earth-500 dark:text-nature-400 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={user?.email || ''}
                        disabled
                        className="w-full px-4 py-3 rounded-lg bg-earth-100 dark:bg-nature-800/50 border border-earth-200 dark:border-nature-700 text-earth-500 dark:text-nature-500 cursor-not-allowed transition-colors"
                      />
                      <p className="text-xs text-earth-400 dark:text-nature-600 mt-1">Managed via your Google account</p>
                    </div>

                    {/* Phone – +91 prefix label + 10-digit only input */}
                    <div>
                      <label className="block text-sm font-medium text-earth-500 dark:text-nature-400 mb-2">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5" /> Phone Number
                        </span>
                      </label>
                      <div className={`flex rounded-lg overflow-hidden border transition-colors ${
                        phoneError
                          ? 'border-red-400 dark:border-red-500'
                          : 'border-earth-200 dark:border-nature-700 focus-within:border-nature-500'
                      }`}>
                        {/* Static country code — not editable */}
                        <span className="px-3 py-3 bg-earth-100 dark:bg-nature-700 text-earth-600 dark:text-nature-300 font-medium text-sm border-r border-earth-200 dark:border-nature-600 flex items-center select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          inputMode="numeric"
                          value={phone}
                          onChange={handlePhoneChange}
                          placeholder="9876543210"
                          maxLength={10}
                          className="flex-1 px-4 py-3 bg-earth-50 dark:bg-nature-800 dark:text-nature-50 focus:outline-none transition-colors text-sm"
                        />
                      </div>
                      {phoneError ? (
                        <p className="flex items-start gap-1.5 text-xs text-red-500 dark:text-red-400 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                          {phoneError}
                        </p>
                      ) : (
                        <p className="text-xs text-earth-400 dark:text-nature-600 mt-1">
                          10-digit Indian mobile number (e.g. 9876543210)
                        </p>
                      )}
                    </div>

                    {/* City – editable + locate button */}
                    <div>
                      <label className="block text-sm font-medium text-earth-500 dark:text-nature-400 mb-2">
                        <span className="flex items-center justify-between">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" /> City
                          </span>
                          <button
                            type="button"
                            onClick={handleLocateCity}
                            disabled={locating}
                            className="flex items-center gap-1.5 text-xs font-medium text-nature-600 dark:text-nature-400 hover:text-nature-700 dark:hover:text-nature-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            {locating
                              ? <><Loader2 className="w-3 h-3 animate-spin" /> Detecting…</>
                              : <><LocateFixed className="w-3 h-3" /> Locate me</>}
                          </button>
                        </span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Enter your city or click Locate me"
                          className="w-full px-4 py-3 rounded-lg bg-earth-50 dark:bg-nature-800 border border-earth-200 dark:border-nature-700 dark:text-nature-50 focus:outline-none focus:border-nature-500 transition-colors pr-10"
                        />
                        {locating && (
                          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-nature-500 animate-spin" />
                        )}
                      </div>
                      <p className="text-xs text-earth-400 dark:text-nature-600 mt-1">
                        Start typing or use "Locate me" to auto-fill from GPS
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleSaveProfile}
                      disabled={profileSaving || !!phoneError}
                      className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {profileSaving ? 'Saving…' : 'Save Changes'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ── ORDERS ── */}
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

                  {ordersLoading ? (
                    <Spinner text="Loading your orders…" />
                  ) : orders.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-earth-200 dark:border-nature-700/50 text-earth-500 dark:text-nature-400 text-sm">
                            <th className="pb-4 font-medium">Order ID</th>
                            <th className="pb-4 font-medium">Date</th>
                            <th className="pb-4 font-medium">Items</th>
                            <th className="pb-4 font-medium">Total</th>
                            <th className="pb-4 font-medium">Status</th>
                            <th className="pb-4 font-medium">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-earth-100 dark:divide-nature-800/50">
                          {orders.map((order) => (
                            <tr
                              key={order._id}
                              className="text-earth-800 dark:text-nature-300 hover:bg-earth-50/50 dark:hover:bg-nature-800/30 transition-colors"
                            >
                              <td className="py-4 font-mono font-bold text-nature-700 dark:text-nature-400">
                                {formatOrderId(order)}
                              </td>
                              <td className="py-4 text-earth-600 dark:text-nature-400">
                                {new Date(order.createdAt).toLocaleDateString('en-IN')}
                              </td>
                              <td
                                className="py-4 max-w-[200px] truncate"
                                title={getOrderItemNames(order)}
                              >
                                {getOrderItemNames(order)}
                              </td>
                              <td className="py-4 font-bold">
                                ₹{order.total?.toLocaleString('en-IN')}
                              </td>
                              <td className="py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_STYLES[order.status] || STATUS_STYLES.pending}`}>
                                  {order.status
                                    ? order.status.charAt(0).toUpperCase() + order.status.slice(1)
                                    : 'Pending'}
                                </span>
                              </td>
                              <td className="py-4">
                                {order.status !== 'delivered' && order.status !== 'cancelled' ? (
                                  <button
                                    onClick={() => handleMarkDelivered(order._id)}
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Delivered
                                  </button>
                                ) : (
                                  <span className="text-xs text-earth-400 dark:text-nature-600">—</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-14 text-earth-500 dark:text-nature-400">
                      <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p className="font-medium mb-1">No orders yet</p>
                      <p className="text-sm">Items you purchase from the shop will appear here.</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── DONATIONS ── */}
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

                  {donationsLoading ? (
                    <Spinner text="Loading your donations…" />
                  ) : donations.length > 0 ? (
                    <div className="space-y-4">
                      {donations.map((donation) => (
                        <div
                          key={donation._id}
                          className="bg-white dark:bg-nature-800/80 border border-earth-200 dark:border-nature-700/50 p-6 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-all duration-300"
                        >
                          <div>
                            <p className="font-bold text-earth-900 dark:text-nature-50 text-lg">
                              ₹{donation.amount?.toLocaleString('en-IN')}
                            </p>
                            <p className="text-earth-500 dark:text-nature-400 text-sm mt-0.5">
                              {new Date(donation.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric', month: 'long', year: 'numeric',
                              })}
                              {' · '}
                              {donation.frequency === 'monthly' ? 'Monthly' : 'One-time'}
                              {' · '}
                              {donation.cause || 'General'}
                            </p>
                          </div>

                          <button
                            onClick={() => setReceiptDonation(donation)}
                            className="flex items-center gap-2 px-4 py-2 border border-nature-600 dark:border-nature-500 text-nature-700 dark:text-nature-400 rounded-lg text-sm font-medium hover:bg-nature-50 dark:hover:bg-nature-800 transition-colors flex-shrink-0"
                          >
                            <Printer className="w-4 h-4" /> Receipt
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-14 text-earth-500 dark:text-nature-400">
                      <Heart className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p className="font-medium mb-1">No donations yet</p>
                      <p className="text-sm">Your donations will appear here once you make one.</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── SETTINGS ── */}
              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Google account card */}
                  <div className="glass-panel p-8 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300">
                    <h3 className="font-serif text-2xl font-bold text-earth-900 dark:text-nature-50 mb-1 transition-colors duration-300">
                      Settings
                    </h3>
                    <p className="text-earth-500 dark:text-nature-400 text-sm mb-7">
                      Manage your account and preferences
                    </p>

                    {/* Account info */}
                    <div className="flex items-center gap-4 p-5 rounded-xl bg-earth-50 dark:bg-nature-800/60 border border-earth-200 dark:border-nature-700/50 mb-7">
                      <div className="w-12 h-12 rounded-full bg-nature-100 dark:bg-nature-700 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {user?.photo ? (
                          <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-6 h-6 text-nature-600 dark:text-nature-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-earth-900 dark:text-nature-50 truncate">
                          {user?.name}
                        </p>
                        <p className="text-earth-500 dark:text-nature-400 text-sm truncate">
                          {user?.email}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs text-earth-400 dark:text-nature-500 mt-0.5">
                          <Shield className="w-3 h-3" /> Signed in with Google
                        </span>
                      </div>
                      <a
                        href="https://myaccount.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-nature-600 dark:text-nature-400 hover:underline flex-shrink-0"
                      >
                        Manage <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <h4 className="font-semibold text-earth-800 dark:text-nature-100 mb-3 transition-colors duration-300">
                      Account Actions
                    </h4>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-5 py-3 rounded-xl border border-red-200 dark:border-red-800/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-medium text-sm"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>

                  {/* Account info summary */}
                  <div className="glass-panel p-6 rounded-2xl bg-white/70 dark:bg-nature-900/40 border dark:border-nature-700/50 transition-colors duration-300">
                    <h4 className="font-semibold text-earth-800 dark:text-nature-100 mb-4 transition-colors duration-300">
                      Account Information
                    </h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between py-3 border-b border-earth-100 dark:border-nature-800">
                        <span className="text-earth-500 dark:text-nature-400">Account Type</span>
                        <span className="text-earth-900 dark:text-nature-50 font-medium capitalize">
                          {user?.role || 'Customer'}
                        </span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-earth-100 dark:border-nature-800">
                        <span className="text-earth-500 dark:text-nature-400">Phone</span>
                        <span className="text-earth-900 dark:text-nature-50 font-medium">
                          {user?.phone || 'Not added'}
                        </span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-earth-100 dark:border-nature-800">
                        <span className="text-earth-500 dark:text-nature-400">City</span>
                        <span className="text-earth-900 dark:text-nature-50 font-medium">
                          {user?.city || 'Not added'}
                        </span>
                      </div>
                      <div className="flex justify-between py-3">
                        <span className="text-earth-500 dark:text-nature-400">Member Since</span>
                        <span className="text-earth-900 dark:text-nature-50 font-medium">
                          {user?.createdAt
                            ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
                            : 'Recently joined'}
                        </span>
                      </div>
                    </div>
                  </div>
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
