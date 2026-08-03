import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { collection, onSnapshot, query, updateDoc, deleteDoc, doc, orderBy, getDocs, addDoc } from 'firebase/firestore';
import { Booking, Notice } from '../types';
import { motion } from 'motion/react';
import { LogOut, LayoutDashboard, CalendarCheck, Clock, CheckCircle2, Trash2, Edit, AlertCircle, Bell } from 'lucide-react';

export default function Admin() {
  const { t } = useLanguage();
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('admin@physiocare.com');
  const [password, setPassword] = useState('rumi1234');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Data State
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [editingNotice, setEditingNotice] = useState(false);
  const [noticeEn, setNoticeEn] = useState('');
  const [noticeBn, setNoticeBn] = useState('');

  // Setup Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Fetch Data when authenticated
  useEffect(() => {
    if (!user) return;

    // Listen to Bookings
    const qBookings = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubBookings = onSnapshot(qBookings, (snapshot) => {
      const bks: Booking[] = [];
      snapshot.forEach(doc => {
        bks.push({ id: doc.id, ...doc.data() } as Booking);
      });
      setBookings(bks);
    });

    // Listen to Notices
    const qNotice = query(collection(db, 'notices'));
    const unsubNotice = onSnapshot(qNotice, (snapshot) => {
      if (!snapshot.empty) {
        const nData = { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Notice;
        setNotice(nData);
        setNoticeEn(nData.textEn);
        setNoticeBn(nData.textBn);
      }
    });

    return () => {
      unsubBookings();
      unsubNotice();
    };
  }, [user]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setAuthError('Invalid email or password.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const updateBookingStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status: newStatus });
    } catch (error) {
      console.error("Error updating status: ", error);
      alert('Error updating status');
    }
  };

  const deleteBookingRecord = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await deleteDoc(doc(db, 'bookings', id));
      } catch (error) {
        console.error("Error deleting document: ", error);
      }
    }
  };

  const saveNotice = async () => {
    if (notice?.id) {
      try {
        await updateDoc(doc(db, 'notices', notice.id), {
          textEn: noticeEn,
          textBn: noticeBn
        });
        setEditingNotice(false);
      } catch (error) {
        console.error("Error updating notice: ", error);
        alert('Error saving notice');
      }
    }
  };

  // Pre-seed Notice Document if empty (only for this demo environment setup)
  const initializeNotice = async () => {
     if (!notice) {
       const qNotice = query(collection(db, 'notices'));
       const snap = await getDocs(qNotice);
       if (snap.empty) {
         await addDoc(collection(db, 'notices'), {
           textEn: 'Notice: Our center is closed every Friday and on public holidays.',
           textBn: 'বিশেষ বিজ্ঞপ্তি: প্রতি শুক্রবার ও সরকারি ছুটির দিন আমাদের সেন্টার বন্ধ থাকে...',
           isActive: true
         });
       }
     }
  };
  useEffect(() => { if (user) initializeNotice(); }, [user, notice]);

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 border border-slate-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <LayoutDashboard className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Portal</h1>
            <p className="text-sm text-slate-500 mt-2">Sign in to manage PhysioCare operations.</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-5">
            {authError && (
              <div className="p-3 bg-red-50 text-red-600 text-sm font-medium rounded-lg border border-red-100 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> {authError}
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold transition-colors shadow-md flex justify-center items-center h-12"
            >
              {isLoggingIn ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : 'Secure Login'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard Metrics
  const pendingCount = bookings.filter(b => b.status === 'Pending').length;
  const confirmedCount = bookings.filter(b => b.status === 'Confirmed').length;
  const completedCount = bookings.filter(b => b.status === 'Completed').length;

  const [activeTab, setActiveTab] = useState<'dashboard' | 'bookings' | 'content'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed inset-y-0 left-0 z-20">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold flex items-center gap-2 text-green-400">
            <LayoutDashboard className="w-6 h-6" />
            Admin Panel
          </h1>
          <p className="text-xs text-slate-400 mt-1">PhysioCare Gazipur</p>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-green-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'bookings' ? 'bg-green-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <CalendarCheck className="w-5 h-5" />
            Bookings
            {pendingCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'content' ? 'bg-green-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <Edit className="w-5 h-5" />
            Content Manager
          </button>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white px-4 py-3 rounded-xl font-medium transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 capitalize">
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'bookings' && 'Manage Bookings'}
              {activeTab === 'content' && 'Content Management'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">Real-time updates active</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <div className="relative">
              <Bell className="w-5 h-5 text-slate-400" />
              {pendingCount > 0 && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse border border-white"></span>}
            </div>
            <span className="text-sm font-bold text-slate-700">{pendingCount} Pending</span>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Pending</p>
                  <h3 className="text-3xl font-extrabold text-slate-900">{pendingCount}</h3>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <CalendarCheck className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Confirmed</p>
                  <h3 className="text-3xl font-extrabold text-slate-900">{confirmedCount}</h3>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Completed</p>
                  <h3 className="text-3xl font-extrabold text-slate-900">{completedCount}</h3>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden max-w-3xl">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
               <h2 className="text-lg font-bold text-slate-800">Dynamic Marquee Notice</h2>
               {!editingNotice && (
                 <button onClick={() => setEditingNotice(true)} className="text-green-700 font-medium text-sm flex items-center gap-1 hover:text-green-800 bg-green-50 px-3 py-1.5 rounded-lg transition-colors">
                   <Edit className="w-4 h-4" /> Edit Notice
                 </button>
               )}
            </div>
            <div className="p-6">
              {editingNotice ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">English Text</label>
                    <input type="text" value={noticeEn} onChange={e => setNoticeEn(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Bengali Text</label>
                    <input type="text" value={noticeBn} onChange={e => setNoticeBn(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button onClick={saveNotice} className="px-6 py-2 bg-green-700 hover:bg-green-800 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">Save Changes</button>
                    <button onClick={() => setEditingNotice(false)} className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-bold transition-colors">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 text-sm shadow-inner">
                    <strong className="block mb-1 text-red-800">EN Notice:</strong> {notice?.textEn || 'Loading...'}
                  </div>
                  <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 text-sm font-medium shadow-inner">
                    <strong className="block mb-1 text-red-800">BN Notice:</strong> {notice?.textBn || 'Loading...'}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {(activeTab === 'dashboard' || activeTab === 'bookings') && (
          <section className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ${activeTab === 'dashboard' ? 'mt-8' : ''}`}>
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
               <h2 className="text-lg font-bold text-slate-800">{activeTab === 'dashboard' ? 'Recent Bookings' : 'All Bookings'}</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4">Token / Patient</th>
                    <th className="px-6 py-4">Date & Service</th>
                    <th className="px-6 py-4">Financials</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium">No bookings found.</td>
                    </tr>
                  ) : (
                    bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-mono text-xs font-bold text-slate-400 mb-1">#{booking.token}</div>
                          <div className="font-bold text-slate-900 text-base">{booking.name}</div>
                          <div className="text-slate-500 text-xs font-medium mt-0.5">{booking.phone}</div>
                          {booking.isFemalePreferred && <div className="text-pink-600 text-[10px] font-bold uppercase mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> Female Auth</div>}
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-800 mb-1">{booking.date}</div>
                          <div className="text-slate-600 max-w-[200px] truncate font-medium text-xs" title={booking.service}>{booking.service}</div>
                          <div className="text-slate-500 text-xs mt-1 bg-slate-100 inline-block px-2 py-0.5 rounded-full">{booking.doctor}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-green-700 text-lg mb-1 tracking-tight">৳{booking.finalFee}</div>
                          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Via {booking.paymentMethod}</div>
                          {booking.paymentMethod === 'bKash' && (
                            <div className="text-slate-400 text-xs font-mono mt-1 bg-slate-50 px-2 py-1 rounded inline-block" title={booking.trxId}>Trx: {booking.trxId.substring(0,6)}...</div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id!, e.target.value)}
                            className={`text-[10px] font-bold uppercase tracking-widest rounded-full px-3 py-1.5 outline-none border-2 appearance-none cursor-pointer shadow-sm ${
                              booking.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100' :
                              booking.status === 'Confirmed' ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100' :
                              'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => deleteBookingRecord(booking.id!)}
                            className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-xl transition-all inline-flex border border-transparent hover:border-red-100"
                            title="Delete Booking"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
