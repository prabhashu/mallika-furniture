import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  User,
  LogOut,
  Eye,
  Calendar,
  ShoppingBag,
  Edit3,
  Save,
  X,
  Lock,
  Sparkles,
  Gift,
  Zap,
  Shield,
  RefreshCw,
  Crown,
  MapPin, 
  AlertTriangle,
  ArrowLeft // ✅ Ensure this is imported
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom'; // ✅ Import Link
import { useAuth } from '../context/AuthContext';
import { useAdmin } from '../context/AdminContext';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { OrderTrackingModal } from '../components/OrderTrackingModal';
import { Order } from '../types';

type TabType = 'orders' | 'profile' | 'membership';

interface SubscriptionData {
  isElite: boolean;
  plan: 'monthly' | 'none';
  nextBillingDate: string;
  status: 'active' | 'cancelled' | 'expired';
}

export function CustomerProfilePage() {
  const navigate = useNavigate();
  const {
    user,
    logout,
    updateProfile,
    changePassword,
  } = useAuth();

  const { addToCart } = useCart();
  const { orders, refreshOrders } = useAdmin();
  
  const [activeTab, setActiveTab] = useState<TabType>('orders');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Profile edit state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Membership state
  const [subscription, setSubscription] = useState<SubscriptionData | null>(user?.subscription || null);
  const [isActivatingMembership, setIsActivatingMembership] = useState(false);
  const [membershipSuccess, setMembershipSuccess] = useState(false);

  // Filter orders for current user
  const userOrders = useMemo(() => {
    if (!user) return [];
    return orders.
      filter((order) => order.email === user.email).
      sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [orders, user]);

  // Refresh orders on mount
  useEffect(() => {
    refreshOrders();
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        refreshOrders();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Fetch Subscription Data (Handles Refresh Issue)
  useEffect(() => {
    const userId = user?.id || user?._id;

    if (userId) {
      fetch(`http://localhost:5000/api/subscription/status/${userId}`)
        .then(res => res.json())
        .then(data => {
            if (data) setSubscription(data);
        })
        .catch(err => console.error("Error fetching sub:", err));
    }
  }, [user]);

  // Refresh orders when switching to orders tab
  useEffect(() => {
    if (activeTab === 'orders') {
      refreshOrders();
    }
  }, [activeTab]);

  if (!user) {
    navigate('/my-account');
    return null;
  }

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    refreshOrders();
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsRefreshing(false);
  };

  const handleTrackOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsTrackingModalOpen(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    setProfileSuccess(false);
    const success = await updateProfile({
      name: editName,
      phone: editPhone,
      email: editEmail
    });
    setIsSavingProfile(false);
    if (success) {
      setIsEditingProfile(false);
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    }
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setEditName(user?.name || '');
    setEditPhone(user?.phone || '');
    setEditEmail(user?.email || '');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess(false);
    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    setIsChangingPassword(true);
    const success = await changePassword(currentPassword, newPassword);
    setIsChangingPassword(false);
    if (success) {
      setPasswordSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPasswordSuccess(false), 3000);
    } else {
      setPasswordError('Current password is incorrect');
    }
  };

  // Add Membership to Cart & Redirect
  const handleActivateMembership = () => {
    const membershipProduct: any = { 
      id: 'MEMBERSHIP_ELITE_MONTHLY',
      name: 'Elite Membership (Monthly)',
      price: 2999,
      image: 'https://cdn-icons-png.flaticon.com/512/6941/6941697.png',
      category: 'Membership', 
      subCategory: 'Subscription',
      description: 'Unlock exclusive benefits: Free Delivery, Priority Support, Exclusive Deals.',
      stock: 9999,
      isDigital: true
    };

    addToCart(membershipProduct);
    navigate('/checkout');
  };

  // Handle Cancel Membership
  const handleCancelMembership = async () => {
    if (!window.confirm("Are you sure? You will lose benefits after the current period.")) return;

    const userId = user.id || user._id;

    setIsActivatingMembership(true); 
    try {
        const res = await fetch('http://localhost:5000/api/subscription/cancel', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: userId })
        });
        const data = await res.json();
        if(data.success) {
            setSubscription(data.subscription);
        }
    } catch (error) {
        console.error(error);
    } finally {
        setIsActivatingMembership(false);
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Payment Pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Processing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Preparing Order': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Ready for Pickup': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Out for Delivery': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Payment Pending': return <Clock className="h-4 w-4" />;
      case 'Processing':
      case 'Preparing Order': return <Package className="h-4 w-4" />;
      case 'Ready for Pickup':
      case 'Out for Delivery': return <Truck className="h-4 w-4" />;
      case 'Delivered': return <CheckCircle className="h-4 w-4" />;
      default: return <Package className="h-4 w-4" />;
    }
  };

  // Logic Variables
  const isMember = subscription?.isElite && subscription?.status === 'active';
  const isCancelled = subscription?.status === 'cancelled';
  const membershipExpiry = subscription?.nextBillingDate ? 
    new Date(subscription.nextBillingDate).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    }) : null;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}>

        {/* ✅ ADDED: Back to Home Button */}
        <div className="mb-6">
          <Link 
            to="/" 
            className="inline-flex items-center text-gray-600 hover:text-primary transition-colors font-medium"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}>

          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-2">
            Manage your account and track orders
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}>

              {/* Profile Header */}
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  {user.name || 'Customer'}
                </h2>
                <p className="text-sm text-gray-600 mt-1">{user.email}</p>
              </div>

              {/* Membership Badge (Sidebar) */}
              {(isMember || isCancelled) &&
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className={`mb-6 p-4 rounded-lg ${isMember ? 'bg-gradient-to-r from-amber-400 to-yellow-400' : 'bg-orange-50 border border-orange-200'}`}>

                <div className={`flex items-center gap-2 mb-2 ${isMember ? 'text-white' : 'text-orange-800'}`}>
                  {isMember ? <Crown className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5"/>}
                  <div>
                    <p className="font-bold text-sm">{isMember ? 'Elite Member' : 'Membership Cancelled'}</p>
                    <p className={`text-xs ${isMember ? 'opacity-90' : 'text-orange-600'}`}>
                      {isMember ? 'Free delivery on all orders' : 'Benefits active until expiry'}
                    </p>
                  </div>
                </div>
                {membershipExpiry &&
                <p className={`text-xs mt-2 ${isMember ? 'text-amber-900' : 'text-orange-700'}`}>
                      {isMember ? `Next Billing: ${membershipExpiry}` : `Expires: ${membershipExpiry}`}
                    </p>
                }
              </motion.div>
              }

              {/* Profile Stats */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="h-5 w-5 text-primary" />
                    <span className="text-sm text-gray-600">Total Orders</span>
                  </div>
                  <span className="font-bold text-gray-900">{userOrders.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-orange-600" />
                    <span className="text-sm text-gray-600">In Transit</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {userOrders.filter((o) => o.status === 'Out for Delivery').length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-600">Delivered</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {userOrders.filter((o) => o.status === 'Delivered').length}
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <Button onClick={handleLogout} variant="outline" fullWidth className="text-red-600 border-red-200 hover:bg-red-50">
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Button>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>

              {/* Tabs */}
              <div className="bg-white rounded-t-2xl shadow-sm border border-gray-100 border-b-0">
                <div className="flex border-b border-gray-200">
                  {['orders', 'profile', 'membership'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as TabType)}
                      className={`flex-1 px-6 py-4 text-sm font-medium transition-colors relative ${activeTab === tab ? 'text-primary' : 'text-gray-600 hover:text-gray-900'}`}>
                      <span className="flex items-center justify-center gap-2 capitalize">
                        {tab === 'orders' && <Package className="h-4 w-4" />}
                        {tab === 'profile' && <User className="h-4 w-4" />}
                        {tab === 'membership' && <Crown className="h-4 w-4" />}
                        {tab}
                      </span>
                      {activeTab === tab &&
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                      }
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="bg-white rounded-b-2xl shadow-sm border border-gray-100 p-6">
                <AnimatePresence mode="wait">
                  {/* Orders Tab */}
                  {activeTab === 'orders' &&
                  <motion.div key="orders" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
                      <div className="flex items-center justify-between mb-6">
                        <div><h2 className="text-2xl font-bold text-gray-900">Order History</h2><p className="text-sm text-gray-600 mt-1">{userOrders.length} {userOrders.length === 1 ? 'order' : 'orders'}</p></div>
                        <Button onClick={handleManualRefresh} variant="outline" size="sm" disabled={isRefreshing}><RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} /> Refresh</Button>
                      </div>
                      {userOrders.length === 0 ?
                        <div className="text-center py-12"><Package className="h-16 w-16 text-gray-400 mx-auto mb-4" /><h3 className="text-xl font-semibold text-gray-900 mb-2">No Orders Yet</h3><p className="text-gray-600 mb-6">Start shopping to see your orders here</p><Button onClick={() => navigate('/shop')}>Browse Products</Button></div> :
                        <div className="space-y-4">
                          {userOrders.map((order, index) => (
                            <motion.div key={order.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                              <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <div className="flex items-center gap-3 mb-2"><h3 className="font-bold text-gray-900">{order.id}</h3><span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>{getStatusIcon(order.status)}{order.status}</span></div>
                                    <div className="flex items-center gap-4 text-sm text-gray-600"><span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(order.date).toLocaleDateString()}</span><span className="flex items-center gap-1"><Package className="h-3 w-3" />{order.items.length} items</span></div>
                                  </div>
                                  <div className="text-right"><p className="text-sm text-gray-600 mb-1">Total</p><p className="text-xl font-bold text-primary">LKR {order.total.toLocaleString()}</p></div>
                                </div>
                                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                                  {order.items.slice(0, 4).map((item) => (
                                    <div key={item.id} className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100"><img src={item.image || 'https://via.placeholder.com/150'} alt={item.name} className="w-full h-full object-cover" /></div>
                                  ))}
                                  {order.items.length > 4 && <div className="w-16 h-16 flex-shrink-0 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-600 font-medium">+{order.items.length - 4}</div>}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 p-3 bg-gray-50 rounded-lg"><MapPin className="h-4 w-4 flex-shrink-0" /><span className="line-clamp-1">{order.address}, {order.city}, {order.district}</span></div>
                                <Button onClick={() => handleTrackOrder(order)} fullWidth variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white"><Eye className="h-4 w-4 mr-2" /> Track Order</Button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      }
                  </motion.div>
                  }

                  {/* Profile Edit Tab */}
                  {activeTab === 'profile' &&
                  <motion.div key="profile" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                        {!isEditingProfile && <Button onClick={() => setIsEditingProfile(true)} variant="outline" size="sm"><Edit3 className="h-4 w-4 mr-2" /> Edit Profile</Button>}
                      </div>
                      {profileSuccess && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800"><CheckCircle className="h-5 w-5" /><span className="text-sm font-medium">Profile updated successfully!</span></motion.div>}
                      <div className="space-y-6 mb-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <Input label="Full Name" value={editName} onChange={(e) => setEditName(e.target.value)} disabled={!isEditingProfile} placeholder="Enter your name" />
                          <Input label="Phone Number" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} disabled={!isEditingProfile} placeholder="077 123 4567" />
                        </div>
                        <Input label="Email Address" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} disabled={!isEditingProfile} type="email" placeholder="your@email.com" />
                        {isEditingProfile && <div className="flex gap-3"><Button onClick={handleSaveProfile} disabled={isSavingProfile} className="flex-1"><Save className="h-4 w-4 mr-2" /> {isSavingProfile ? 'Saving...' : 'Save Changes'}</Button><Button onClick={handleCancelEdit} variant="outline" className="flex-1"><X className="h-4 w-4 mr-2" /> Cancel</Button></div>}
                      </div>
                      <div className="border-t border-gray-200 pt-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Change Password</h3>
                        {passwordSuccess && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800"><CheckCircle className="h-5 w-5" /><span className="text-sm font-medium">Password changed successfully!</span></motion.div>}
                        {passwordError && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-800"><X className="h-5 w-5" /><span className="text-sm font-medium">{passwordError}</span></motion.div>}
                        <form onSubmit={handleChangePassword} className="space-y-4">
                          <Input label="Current Password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Enter current password" required />
                          <Input label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="At least 6 characters" required />
                          <Input label="Confirm New Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter new password" required />
                          <Button type="submit" disabled={isChangingPassword} fullWidth><Lock className="h-4 w-4 mr-2" /> {isChangingPassword ? 'Changing Password...' : 'Change Password'}</Button>
                        </form>
                      </div>
                  </motion.div>
                  }

                  {/* Membership Tab */}
                  {activeTab === 'membership' &&
                  <motion.div key="membership" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">Elite Membership</h2>
                      {membershipSuccess && <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800"><CheckCircle className="h-5 w-5" /><span className="text-sm font-medium">Congratulations! Your Elite membership is now active!</span></motion.div>}
                      {isCancelled && <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-3"><AlertTriangle className="h-6 w-6 text-orange-600 mt-1" /><div><h4 className="font-bold text-orange-900">Membership Cancelled</h4><p className="text-sm text-orange-800">Your benefits are still valid until {membershipExpiry}. You can re-activate anytime.</p></div></motion.div>}
                      {isMember ?
                        <div className="space-y-6">
                          <div className="bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 rounded-2xl p-8 text-white relative overflow-hidden">
                            <Crown className="absolute -bottom-6 -right-6 w-40 h-40 text-white/10 rotate-12" />
                            <div className="flex items-start justify-between mb-6 relative z-10">
                              <div><div className="flex items-center gap-2 mb-2"><Crown className="h-8 w-8" /><h3 className="text-2xl font-bold">Elite Member</h3></div><p className="text-amber-100">Premium benefits active</p></div>
                              <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg"><p className="text-xs font-medium">ACTIVE</p></div>
                            </div>
                            <div className="space-y-2 text-sm relative z-10">
                              <p className="text-amber-100">Member since: {new Date(subscription?.startDate || Date.now()).toLocaleDateString()}</p>
                              {membershipExpiry && <p className="text-amber-100">Next Billing: {membershipExpiry}</p>}
                            </div>
                            <div className="mt-8 relative z-10 border-t border-white/20 pt-4">
                              <button onClick={handleCancelMembership} disabled={isActivatingMembership} className="text-sm text-red-100 hover:text-white hover:underline flex items-center gap-1 transition-colors">Cancel Subscription</button>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="p-4 bg-gray-50 rounded-lg"><div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"><Truck className="h-5 w-5 text-green-600" /></div><h4 className="font-semibold text-gray-900">FREE Delivery</h4></div><p className="text-sm text-gray-600">On all orders, no minimum</p></div>
                              <div className="p-4 bg-gray-50 rounded-lg"><div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"><Zap className="h-5 w-5 text-blue-600" /></div><h4 className="font-semibold text-gray-900">Priority Processing</h4></div><p className="text-sm text-gray-600">Faster order fulfillment</p></div>
                              <div className="p-4 bg-gray-50 rounded-lg"><div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center"><Gift className="h-5 w-5 text-purple-600" /></div><h4 className="font-semibold text-gray-900">Exclusive Deals</h4></div><p className="text-sm text-gray-600">Access to member-only discounts</p></div>
                              <div className="p-4 bg-gray-50 rounded-lg"><div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center"><Shield className="h-5 w-5 text-amber-600" /></div><h4 className="font-semibold text-gray-900">Premium Support</h4></div><p className="text-sm text-gray-600">Dedicated support line</p></div>
                          </div>
                        </div> :
                        <div className="space-y-6">
                          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-8">
                            <div className="flex items-start gap-4 mb-6"><div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center flex-shrink-0"><Crown className="h-8 w-8 text-white" /></div><div><h3 className="text-2xl font-bold text-gray-900 mb-2">Become an Elite Member</h3><p className="text-gray-700">Unlock exclusive benefits and save on every order</p></div></div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                              <div className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" /><div><p className="font-semibold text-gray-900">FREE Delivery</p><p className="text-sm text-gray-600">On all orders, no minimum</p></div></div>
                              <div className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" /><div><p className="font-semibold text-gray-900">Priority Processing</p><p className="text-sm text-gray-600">Faster order fulfillment</p></div></div>
                              <div className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" /><div><p className="font-semibold text-gray-900">Exclusive Deals</p><p className="text-sm text-gray-600">Member-only discounts</p></div></div>
                              <div className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" /><div><p className="font-semibold text-gray-900">Premium Support</p><p className="text-sm text-gray-600">Dedicated support line</p></div></div>
                            </div>
                            <div className="bg-white rounded-lg p-4 mb-6 border border-gray-100 flex items-center justify-between">
                                <div><div className="flex items-baseline gap-2 mb-2"><span className="text-3xl font-bold text-primary">LKR 2,999</span><span className="text-gray-500 font-medium">/ month</span></div><p className="text-sm text-gray-600">Cancel anytime • Secure payment</p></div>
                                {isCancelled && <Button onClick={handleActivateMembership} className="bg-orange-500 hover:bg-orange-600">Re-Activate</Button>}
                            </div>
                            {!isCancelled && 
                                <Button onClick={handleActivateMembership} fullWidth size="lg" className="bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-white font-semibold"><span className="flex items-center justify-center gap-2"><Crown className="h-5 w-5" />Proceed to Checkout (LKR 2,999)</span></Button>
                            }
                          </div>
                        </div>
                      }
                  </motion.div>
                  }
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      <OrderTrackingModal order={selectedOrder} isOpen={isTrackingModalOpen} onClose={() => { setIsTrackingModalOpen(false); setSelectedOrder(null); }} />
    </div>);
}