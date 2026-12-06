import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard, Package, Users, ShoppingBag, Heart, Image as ImageIcon,
  Plus, Trash2, Download, Loader2, Upload,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';

const PRODUCT_CATEGORIES = [
  'Sarees',
  'Kurtas & Kurtis',
  'Shawls & Dupattas',
  "Kids' Wear",
  'Accessories',
  'Home',
  'Cloth Painting',
  'Clothing',
];

const GALLERY_CATEGORIES = ['Farm Life', 'Crafting', 'Celebrations', 'Daily Life'];
const ORDER_STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [residents, setResidents] = useState([]);
  const [orders, setOrders] = useState([]);
  const [donations, setDonations] = useState([]);
  const [gallery, setGallery] = useState([]);

  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    category: PRODUCT_CATEGORIES[0],
    fabric: '',
    stock: '1',
    madeBy: '',
    description: '',
    featured: false,
    files: [],
  });

  const [residentForm, setResidentForm] = useState({
    name: '',
    age: '',
    condition: '',
    yearsAtAnandVan: '0',
    craftSpecialty: '',
    bio: '',
    featured: false,
    files: [],
  });

  const [galleryForm, setGalleryForm] = useState({
    category: GALLERY_CATEGORIES[0],
    caption: '',
    files: [],
  });

  const [submitting, setSubmitting] = useState(false);

  const loadAllAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [dashRes, prodRes, resRes, ordRes, donRes, galRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/products?limit=50'),
        api.get('/residents?limit=50'),
        api.get('/admin/orders?limit=50'),
        api.get('/admin/donations?limit=50'),
        api.get('/gallery?limit=50'),
      ]);

      if (dashRes.data.success) setStats(dashRes.data.data);
      if (prodRes.data.success) setProducts(prodRes.data.data || []);
      if (resRes.data.success) {
        const resList = resRes.data.data || [];
        setResidents(resList);
        setProductForm((prev) => ({
          ...prev,
          madeBy: prev.madeBy || resList[0]?._id || '',
        }));
      }
      if (ordRes.data.success) setOrders(ordRes.data.data || []);
      if (donRes.data.success) setDonations(donRes.data.data || []);
      if (galRes.data.success) setGallery(galRes.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!productForm.madeBy) {
      toast.error('Please add or select a resident maker first.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', productForm.name);
      fd.append('price', productForm.price);
      fd.append('category', productForm.category);
      fd.append('fabric', productForm.fabric);
      fd.append('stock', productForm.stock);
      fd.append('madeBy', productForm.madeBy);
      fd.append('description', productForm.description);
      fd.append('featured', String(productForm.featured));
      Array.from(productForm.files).forEach((file) => fd.append('images', file));

      const { data } = await api.post('/admin/products', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.success) {
        toast.success('Product created!');
        setProductForm({
          name: '',
          price: '',
          category: PRODUCT_CATEGORIES[0],
          fabric: '',
          stock: '1',
          madeBy: residents[0]?._id || '',
          description: '',
          featured: false,
          files: [],
        });
        loadAllAdminData();
      }
    } catch (err) {
      const msg = err.response?.data?.errors?.join(', ') || err.response?.data?.message || 'Failed to create product';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await api.delete(`/admin/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success('Product deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleCreateResident = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', residentForm.name);
      fd.append('age', residentForm.age);
      fd.append('condition', residentForm.condition);
      fd.append('yearsAtAnandVan', residentForm.yearsAtAnandVan);
      fd.append('craftSpecialty', residentForm.craftSpecialty);
      fd.append('bio', residentForm.bio);
      fd.append('featured', String(residentForm.featured));
      Array.from(residentForm.files).forEach((file) => fd.append('images', file));

      const { data } = await api.post('/admin/residents', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.success) {
        toast.success('Resident added!');
        setResidentForm({
          name: '',
          age: '',
          condition: '',
          yearsAtAnandVan: '0',
          craftSpecialty: '',
          bio: '',
          featured: false,
          files: [],
        });
        loadAllAdminData();
      }
    } catch (err) {
      const msg = err.response?.data?.errors?.join(', ') || err.response?.data?.message || 'Failed to add resident';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteResident = async (id) => {
    try {
      await api.delete(`/admin/residents/${id}`);
      setResidents((prev) => prev.filter((r) => r._id !== id));
      toast.success('Resident deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleOrderStatusChange = async (orderId, status) => {
    try {
      const { data } = await api.put(`/admin/orders/${orderId}/status`, { status });
      if (data.success) {
        setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status } : o)));
        toast.success(`Order status updated to ${status}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleExportDonationsCsv = async () => {
    try {
      const response = await api.get('/admin/donations?format=csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'text/csv' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'anandvan_donations.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error('CSV export failed');
    }
  };

  const handleUploadGallery = async (e) => {
    e.preventDefault();
    if (!galleryForm.files || galleryForm.files.length === 0) {
      toast.error('Please select at least one image.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('category', galleryForm.category);
      fd.append('caption', galleryForm.caption);
      Array.from(galleryForm.files).forEach((file) => fd.append('images', file));

      const { data } = await api.post('/admin/gallery', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.success) {
        toast.success('Gallery images uploaded!');
        setGalleryForm({ category: GALLERY_CATEGORIES[0], caption: '', files: [] });
        loadAllAdminData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteGallery = async (id) => {
    try {
      await api.delete(`/admin/gallery/${id}`);
      setGallery((prev) => prev.filter((g) => g._id !== id));
      toast.success('Image deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: ShoppingBag },
    { id: 'residents', label: 'Residents', icon: Users },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'donations', label: 'Donations', icon: Heart },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  ];

  if (loading) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center bg-earth-50">
        <Loader2 className="w-10 h-10 text-nature-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-nature-600">Management</span>
          <h1 className="font-serif text-4xl font-bold text-earth-900 mt-1">AnandVan Admin Portal</h1>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === t.id
                  ? 'bg-nature-600 text-white shadow-md'
                  : 'bg-white text-earth-700 hover:bg-nature-50 border border-earth-200'
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: 'Total Donations', value: `₹${(stats.donations?.total || 0).toLocaleString('en-IN')}` },
              { label: 'Total Orders', value: stats.orders?.total || 0 },
              { label: 'Products', value: stats.products || 0 },
              { label: 'Residents', value: stats.residents || 0 },
              { label: 'Registered Users', value: stats.users || 0 },
            ].map((card) => (
              <div key={card.label} className="glass-panel bg-white/80 p-6 rounded-2xl">
                <p className="text-xs uppercase tracking-wider text-earth-500 font-semibold">{card.label}</p>
                <p className="text-3xl font-serif font-bold text-earth-900 mt-2">{card.value}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <form onSubmit={handleCreateProduct} className="glass-panel bg-white/80 p-6 rounded-2xl space-y-4 h-fit">
              <h2 className="font-serif text-xl font-bold text-earth-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-nature-600" /> Add Product
              </h2>
              <input
                required
                placeholder="Product Name"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="Price (₹)"
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
                />
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="Stock"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
                />
              </div>
              <select
                value={productForm.category}
                onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              >
                {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select
                required
                value={productForm.madeBy}
                onChange={(e) => setProductForm({ ...productForm, madeBy: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              >
                <option value="">Select Resident Maker</option>
                {residents.map((r) => <option key={r._id} value={r._id}>{r.name}</option>)}
              </select>
              <input
                placeholder="Fabric / Material"
                value={productForm.fabric}
                onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <textarea
                rows="3"
                placeholder="Description"
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <label className="flex items-center gap-2 text-sm text-earth-700">
                <input
                  type="checkbox"
                  checked={productForm.featured}
                  onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                />
                Featured on homepage
              </label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => setProductForm({ ...productForm, files: e.target.files })}
                className="w-full text-xs text-earth-600"
              />
              <button disabled={submitting} type="submit" className="btn-primary w-full py-2.5 text-sm">
                {submitting ? 'Saving...' : 'Create Product'}
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {products.map((p) => (
                <div key={p._id} className="glass-panel bg-white/80 p-4 rounded-xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={p.images?.[0] || '/images/shop/saree.jpg'}
                      alt={p.name}
                      className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-earth-900 truncate">{p.name}</p>
                      <p className="text-xs text-earth-500">
                        {p.category} · ₹{p.price} · Stock: {p.stock} {p.madeBy?.name ? `· ${p.madeBy.name}` : ''}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteProduct(p._id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    aria-label="Delete product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'residents' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <form onSubmit={handleCreateResident} className="glass-panel bg-white/80 p-6 rounded-2xl space-y-4 h-fit">
              <h2 className="font-serif text-xl font-bold text-earth-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-nature-600" /> Add Resident
              </h2>
              <input
                required
                placeholder="Full Name"
                value={residentForm.name}
                onChange={(e) => setResidentForm({ ...residentForm, name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="number"
                  min="1"
                  placeholder="Age"
                  value={residentForm.age}
                  onChange={(e) => setResidentForm({ ...residentForm, age: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
                />
                <input
                  type="number"
                  min="0"
                  placeholder="Years at AnandVan"
                  value={residentForm.yearsAtAnandVan}
                  onChange={(e) => setResidentForm({ ...residentForm, yearsAtAnandVan: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
                />
              </div>
              <input
                required
                placeholder="Condition / Background"
                value={residentForm.condition}
                onChange={(e) => setResidentForm({ ...residentForm, condition: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <input
                required
                placeholder="Craft Specialty"
                value={residentForm.craftSpecialty}
                onChange={(e) => setResidentForm({ ...residentForm, craftSpecialty: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <textarea
                rows="3"
                placeholder="Biography"
                value={residentForm.bio}
                onChange={(e) => setResidentForm({ ...residentForm, bio: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => setResidentForm({ ...residentForm, files: e.target.files })}
                className="w-full text-xs text-earth-600"
              />
              <button disabled={submitting} type="submit" className="btn-primary w-full py-2.5 text-sm">
                {submitting ? 'Saving...' : 'Add Resident'}
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {residents.map((r) => (
                <div key={r._id} className="glass-panel bg-white/80 p-4 rounded-xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={r.photos?.[0] || '/images/gallery/1.jpg'}
                      alt={r.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-earth-900 truncate">{r.name}</p>
                      <p className="text-xs text-earth-500">{r.craftSpecialty} · Age {r.age}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteResident(r._id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    aria-label="Delete resident"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="glass-panel bg-white/80 p-6 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-earth-200 text-earth-500">
                  <th className="pb-3">Order</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Items</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-earth-100">
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="py-3 font-mono font-bold">
                      #{order.orderNumber ? String(order.orderNumber).padStart(4, '0') : order._id.slice(-4).toUpperCase()}
                    </td>
                    <td className="py-3">{order.user?.name || order.address?.fullName}</td>
                    <td className="py-3 max-w-xs truncate">
                      {order.items?.map((i) => i.productName || i.product?.name || 'Product').join(', ')}
                    </td>
                    <td className="py-3 font-bold">₹{order.total?.toLocaleString('en-IN')}</td>
                    <td className="py-3">
                      <select
                        value={order.status}
                        onChange={(e) => handleOrderStatusChange(order._id, e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg border border-earth-200 bg-white text-xs font-semibold capitalize"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'donations' && (
          <div className="glass-panel bg-white/80 p-6 rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-xl font-bold text-earth-900">All Donations ({donations.length})</h2>
              <button
                onClick={handleExportDonationsCsv}
                className="btn-outline !py-2 !px-4 text-sm flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>
            <div className="space-y-2">
              {donations.map((d) => (
                <div key={d._id} className="bg-white border border-earth-100 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="font-bold text-earth-900">{d.donor?.name || d.guestDonor?.name || 'Anonymous'}</p>
                    <p className="text-xs text-earth-500">
                      {new Date(d.createdAt).toLocaleDateString('en-IN')} · {d.cause} · {d.frequency}
                    </p>
                  </div>
                  <p className="font-bold text-nature-700">₹{d.amount?.toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <form onSubmit={handleUploadGallery} className="glass-panel bg-white/80 p-6 rounded-2xl space-y-4 h-fit">
              <h2 className="font-serif text-xl font-bold text-earth-900 flex items-center gap-2">
                <Upload className="w-5 h-5 text-nature-600" /> Upload Photos
              </h2>
              <select
                value={galleryForm.category}
                onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              >
                {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input
                placeholder="Caption (optional)"
                value={galleryForm.caption}
                onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-earth-200 bg-white text-sm"
              />
              <input
                required
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => setGalleryForm({ ...galleryForm, files: e.target.files })}
                className="w-full text-xs text-earth-600"
              />
              <button disabled={submitting} type="submit" className="btn-primary w-full py-2.5 text-sm">
                {submitting ? 'Uploading...' : 'Upload to Gallery'}
              </button>
            </form>

            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {gallery.map((g) => (
                <div key={g._id} className="relative group rounded-xl overflow-hidden bg-white border border-earth-200">
                  <img src={g.imageUrl} alt={g.caption || g.category} className="w-full h-36 object-cover" />
                  <div className="p-2 text-xs text-earth-700 flex justify-between items-center">
                    <span className="truncate">{g.category}</span>
                    <button
                      onClick={() => handleDeleteGallery(g._id)}
                      className="text-red-500 hover:text-red-700 p-1"
                      aria-label="Delete gallery image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
