import { ArrowUpRight, Users } from 'lucide-react';
import type { Room } from '../types';

export default function RoomCard({ room, onJoin }: { room: Room; onJoin: () => void }) {
  return <article className="room-card">
    <div className={`room-symbol ${room.accent}`}><span>{room.name.slice(0, 1)}</span></div>
    <div className="room-meta"><span className="eyebrow">{room.category}</span><h3>{room.name}</h3><p>{room.description}</p></div>
    <div className="room-bottom"><span className="member-count"><Users size={15}/> কমিউনিটি রুম</span><button className="join-button" onClick={onJoin}>রুমে প্রবেশ <ArrowUpRight size={16}/></button></div>
  </article>;
}
