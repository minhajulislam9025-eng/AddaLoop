import { MessageCircle } from 'lucide-react';
export default function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="brand"><span className="brand-mark"><MessageCircle size={compact ? 18 : 21} strokeWidth={2.4} /></span><span>Adda<span className="brand-loop">Loop</span></span></div>;
}
