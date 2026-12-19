import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, Flag, Send, ShieldCheck, Users } from 'lucide-react';
import { subscribeToMessages, sendMessage } from '../services/chat';
import type { ChatMessage, Room } from '../types';

export default function ChatPanel({ room, uid, nickname, onLeave }: {
  room: Room; uid: string; nickname: string; onLeave: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => subscribeToMessages(room.id, setMessages), [room.id]);
  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim() || sending) return;
    setSending(true); setError('');
    try { await sendMessage(room.id, uid, nickname, draft); setDraft(''); }
    catch (e) { setError(e instanceof Error ? e.message : 'মেসেজ পাঠানো যায়নি।'); }
    finally { setSending(false); }
  }

  return <section className="chat-panel">
    <header className="chat-header">
      <button className="icon-button" onClick={onLeave} aria-label="Back"><ArrowLeft/></button>
      <div className="chat-room-avatar">{room.name.slice(0,1)}</div>
      <div className="chat-title"><strong>{room.name}</strong><span><span className="online-dot"/> কমিউনিটি রুম</span></div>
      <button className="icon-button" title="নিরাপত্তা নির্দেশনা" onClick={() => alert('ব্যক্তিগত তথ্য শেয়ার করবেন না। সমস্যা হলে অ্যাডমিনকে জানান।')}><ShieldCheck/></button>
    </header>
    <div className="chat-notice"><ShieldCheck size={16}/> সম্মানজনকভাবে কথা বলুন। ফোন নম্বর, ঠিকানা বা ব্যক্তিগত তথ্য শেয়ার করবেন না।</div>
    <div className="messages">
      {messages.length === 0 && <div className="chat-empty"><div className="empty-icon"><Users/></div><h3>আড্ডা শুরু করুন</h3><p>এই রুমে এখনো কোনো বার্তা নেই। প্রথম বার্তাটি লিখুন।</p></div>}
      {messages.map(message => <div className={`message-row ${message.uid === uid ? 'mine' : ''}`} key={message.id}>
        <div className="message-avatar">{message.nickname.slice(0,1)}</div>
        <div className="message-content"><span className="message-name">{message.uid === uid ? 'আপনি' : message.nickname}</span><div className="message-bubble">{message.text}</div><time>{message.createdAt.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}</time></div>
      </div>)}
      <div ref={bottomRef}/>
    </div>
    {error && <div className="inline-error">{error}</div>}
    <form className="composer" onSubmit={submit}>
      <input value={draft} onChange={e => setDraft(e.target.value)} maxLength={500} placeholder="আপনার বার্তা লিখুন..." aria-label="Message" />
      <span className="char-count">{draft.length}/500</span>
      <button className="send-button" disabled={!draft.trim() || sending} aria-label="Send message"><Send size={18}/></button>
    </form>
    <div className="chat-footnote"><Flag size={13}/> অনুপযুক্ত আচরণ দেখলে রিপোর্ট করুন।</div>
  </section>;
}
