import { Check, Circle } from 'lucide-react';
import { statusLabel } from '../data.js';

export default function StatusBadge({ status, t }) {
  const styles = { New: 'bg-slate-100 text-slate-600', 'Under Review': 'bg-amber-50 text-amber-700', Approved: 'bg-blue-50 text-blue-700', Implemented: 'bg-emerald-50 text-emerald-700', Closed: 'bg-violet-50 text-violet-700', Rejected: 'bg-rose-50 text-rose-700' };
  const dots = { New: 'bg-slate-400', 'Under Review': 'bg-amber-500', Approved: 'bg-blue-500', Implemented: 'bg-emerald-500', Closed: 'bg-violet-500', Rejected: 'bg-rose-500' };
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10px] font-extrabold ${styles[status] || styles.New}`}><span className={`h-1.5 w-1.5 rounded-full ${dots[status] || dots.New}`}/>{statusLabel(status, t)}</span>;
}

export function WorkflowSteps({ status, t }) {
  const workflow = ['New', 'Under Review', 'Approved', 'Implemented', 'Closed']; const current = workflow.indexOf(status);
  return <div className="flex items-center">{workflow.map((step, index) => <div key={step} className="flex flex-1 items-center last:flex-none"><div className="flex flex-col items-center gap-1"><span className={`grid h-7 w-7 place-items-center rounded-full ${index < current ? 'bg-emerald-500 text-white' : index === current ? 'bg-brand text-white' : 'bg-slate-100 text-slate-400'}`}>{index < current ? <Check size={14}/> : <Circle size={12}/>}</span><span className={`max-w-16 text-center text-[9px] leading-3 ${index <= current ? 'font-bold text-slate-600' : 'text-slate-400'}`}>{statusLabel(step, t)}</span></div>{index < workflow.length - 1 && <div className={`mb-4 h-0.5 flex-1 ${index < current ? 'bg-emerald-300' : 'bg-slate-100'}`}/>}</div>)}</div>;
}
