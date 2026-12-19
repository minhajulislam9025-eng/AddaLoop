import { useEffect, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight, Menu, ShieldCheck, Sparkles, X } from 'lucide-react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase';
import { createGuest } from './services/auth';
import { rooms } from './data';
import Logo from './components/Logo';
import RoomCard from './components/RoomCard';
import ChatPanel from './components/ChatPanel';

function Header({ user }: { user: User | null }) {
  return <header className="site-header"><Link to="/" className="logo-link"><Logo/></Link><nav><a href="#rooms">চ্যাট রুম</a><a href="#safety">নিরাপত্তা</a><a href="#about">আমাদের সম্পর্কে</a></nav><div className="header-right">{user ? <span className="guest-pill">Guest সক্রিয়</span> : <a className="header-cta" href="#rooms">শুরু করুন <ArrowRight size={16}/></a>}<button className="mobile-menu" aria-label="Menu"><Menu/></button></div></header>;
}

function Home({ user, onStart }: { user: User | null; onStart: () => void }) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  async function start(roomId = 'general') {
    setBusy(true);
    try {
      if (!user) { await onStart(); return; }
      navigate(`/room/${roomId}`);
    } catch (e) { alert(e instanceof Error ? e.message : 'শুরু করা যায়নি।'); }
    finally { setBusy(false); }
  }
  return <><section className="hero">
    <div className="hero-copy"><div className="hero-label"><span className="pulse"/> নতুন আলাপের নতুন ঠিকানা</div>
      <h1>কথা হোক,<br/><span>পরিচয় হোক।</span></h1>
      <p className="hero-description">নতুন মানুষের সঙ্গে যুক্ত হোন, নিজের আগ্রহের বিষয়ে কথা বলুন। কোনো জটিলতা নয়—একটি নাম বেছে নিন, পছন্দের রুমে যোগ দিন, শুরু হোক আড্ডা।</p>
      <div className="hero-actions"><button className="primary-button" onClick={() => start()} disabled={busy}>{busy ? 'প্রস্তুত হচ্ছে...' : 'আড্ডা শুরু করুন'} <ArrowRight size={18}/></button><a className="secondary-link" href="#how">কীভাবে কাজ করে <ChevronRight size={17}/></a></div>
      <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={17}/></div><span>নিরাপদ ও নিয়ন্ত্রিত কমিউনিটি</span><span className="proof-divider"/> <span>অ্যাকাউন্ট খোলার প্রয়োজন নেই</span></div>
    </div>
    <div className="hero-visual"><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="chat-preview">
      <div className="preview-top"><div className="preview-dots"><i/><i/><i/></div><span>ADDALOOP COMMUNITY</span><span className="preview-live"><b/> LIVE</span></div>
      <div className="preview-room"><div className="preview-room-icon">আ</div><div><strong>সাধারণ আড্ডা</strong><small>কমিউনিটি রুম</small></div><span className="preview-online">●</span></div>
      <div className="preview-message"><span className="mini-avatar av-blue">ন</span><div><small>নীল আকাশ</small><p>সবাই কেমন আছেন?</p></div></div>
      <div className="preview-message preview-reply"><span className="mini-avatar av-orange">স</span><div><small>সাদা মেঘ</small><p>ভালো আছি। আপনার দিন কেমন গেল?</p></div></div>
      <div className="preview-message"><span className="mini-avatar av-green">প</span><div><small>পথিক</small><p>নতুনদের স্বাগতম।</p></div></div>
      <div className="preview-input"><span>বার্তা লিখুন...</span><span className="preview-send"><ArrowRight size={15}/></span></div>
    </div><div className="floating-note note-top"><Sparkles size={16}/><span>নতুন কথোপকথন</span></div><div className="floating-note note-bottom"><ShieldCheck size={17}/><span>সেফ কমিউনিটি</span></div></div>
  </section>
  <section className="stats-strip"><div><strong>০১</strong><span>নাম বেছে নিন</span></div><div><strong>০২</strong><span>রুম নির্বাচন করুন</span></div><div><strong>০৩</strong><span>কথা শুরু করুন</span></div></section>
  <section className="section rooms-section" id="rooms"><div className="section-heading"><div><span className="eyebrow">EXPLORE COMMUNITIES</span><h2>আপনার পছন্দের আড্ডা</h2><p>আগ্রহ অনুযায়ী একটি কমিউনিটি রুম বেছে নিন।</p></div><span className="room-count">০৬টি ক্যাটাগরি</span></div><div className="room-grid">{rooms.map(room => <RoomCard key={room.id} room={room} onJoin={() => start(room.id)}/>)}</div></section>
  <section className="how-section" id="how"><div className="section-heading centered"><span className="eyebrow">SIMPLE BY DESIGN</span><h2>শুরু করা খুব সহজ</h2><p>মাত্র তিনটি ধাপে যুক্ত হয়ে যান আপনার পছন্দের আড্ডায়।</p></div><div className="steps-grid"><div className="step-card"><span>01</span><h3>অতিথি হিসেবে প্রবেশ</h3><p>ইমেইল বা পাসওয়ার্ড ছাড়াই একটি ডাকনাম বেছে নিন।</p></div><div className="step-card"><span>02</span><h3>রুম বেছে নিন</h3><p>আপনার আগ্রহের সঙ্গে মেলে এমন কমিউনিটিতে যোগ দিন।</p></div><div className="step-card"><span>03</span><h3>আলাপ শুরু করুন</h3><p>নিয়ম মেনে অন্য সদস্যদের সঙ্গে টেক্সটে কথা বলুন।</p></div></div></section>
  <section className="safety-section" id="safety"><div className="safety-icon"><ShieldCheck size={27}/></div><div><span className="eyebrow">YOUR SAFETY MATTERS</span><h2>সম্মানজনক আড্ডা, সবার দায়িত্ব</h2><p>নিজের ব্যক্তিগত তথ্য গোপন রাখুন, অন্যের প্রতি শ্রদ্ধাশীল থাকুন এবং অনুপযুক্ত আচরণ দেখলে রিপোর্ট করুন। AddaLoop একটি নিয়ন্ত্রিত কমিউনিটি পরিবেশ তৈরিতে কাজ করে।</p></div><a href="#guidelines">নিয়মাবলি পড়ুন <ArrowRight size={16}/></a></section>
  <footer className="site-footer" id="about"><Logo/><p>নতুন আলাপের জন্য একটি নিরাপদ কমিউনিটি স্পেস।</p><span>© {new Date().getFullYear()} AddaLoop. All rights reserved.</span></footer></>;
}

function GuestModal({ onClose, onContinue }: { onClose: () => void; onContinue: (name: string) => Promise<void> }) {
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [accepted, setAccepted] = useState(false);
  async function submit() { if (!accepted) return; setBusy(true); try { await onContinue(name); onClose(); } catch (e) { alert(e instanceof Error ? e.message : 'প্রবেশ করা যায়নি।'); } finally { setBusy(false); } }
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="guest-modal" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={onClose}><X/></button><div className="modal-mark"><Logo compact/></div><span className="eyebrow">GUEST ACCESS</span><h2>আপনার পরিচয় কী হবে?</h2><p>একটি ডাকনাম লিখুন। ব্যক্তিগত বা যোগাযোগের তথ্য ব্যবহার করবেন না।</p><input value={name} onChange={e => setName(e.target.value)} maxLength={24} placeholder="যেমন: নীল আকাশ"/><label className="terms-check"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)}/><span>আমি কমিউনিটি নির্দেশিকা মেনে চলতে সম্মত।</span></label><button className="primary-button modal-submit" onClick={submit} disabled={!accepted || busy}>{busy ? 'প্রবেশ হচ্ছে...' : 'Guest হিসেবে প্রবেশ করুন'} <ArrowRight size={17}/></button><small>আপনার জন্য একটি অস্থায়ী Guest ID তৈরি হবে।</small></div></div>;
}

function RoomPage({ user }: { user: User | null }) {
  const { roomId = 'general' } = useParams();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(!user);
  const room = rooms.find(item => item.id === roomId);
  if (!room) return <div className="not-found"><h2>রুমটি পাওয়া যায়নি</h2><Link to="/">হোমে ফিরে যান</Link></div>;
  return <div className="room-page"><div className="room-page-top"><Link to="/" className="logo-link"><Logo/></Link><span className="room-page-label">COMMUNITY CHAT</span></div>{user ? <ChatPanel room={room} uid={user.uid} nickname={user.displayName || 'Guest'} onLeave={() => navigate('/')}/> : <div className="room-loading">Guest প্রবেশের জন্য প্রস্তুত হচ্ছে...</div>}{showModal && <GuestModal onClose={() => navigate('/')} onContinue={async name => { if (!user) await createGuest(name); setShowModal(false); }}/>}</div>;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [showGuest, setShowGuest] = useState(false);
  useEffect(() => onAuthStateChanged(auth, current => { setUser(current); setAuthReady(true); }), []);
  async function startGuest() { setShowGuest(true); }
  async function create(name: string) { const current = await createGuest(name); setUser(current); }
  if (!authReady) return <div className="app-loading"><Logo/><span>প্রস্তুত হচ্ছে...</span></div>;
  return <><Header user={user}/><Routes><Route path="/" element={<Home user={user} onStart={startGuest}/>} /><Route path="/room/:roomId" element={<RoomPage user={user}/>} /><Route path="*" element={<div className="not-found"><h2>পৃষ্ঠা পাওয়া যায়নি</h2><Link to="/">হোমে ফিরে যান</Link></div>}/></Routes>{showGuest && <GuestModal onClose={() => setShowGuest(false)} onContinue={create}/>}</>;
}
