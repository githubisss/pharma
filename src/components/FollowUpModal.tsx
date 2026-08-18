import React, { useState } from 'react';
import { Smile, Meh, Frown, X, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { FollowUpLog } from '../types';

interface FollowUpModalProps {
  onSave: (status: 'improving' | 'no_change' | 'worse', note: string) => void;
  onClose: () => void;
  onOpenEmergency: () => void;
  pastLogs: FollowUpLog[];
}

export const FollowUpModal: React.FC<FollowUpModalProps> = ({
  onSave,
  onClose,
  onOpenEmergency,
  pastLogs
}) => {
  const [status, setStatus] = useState<'improving' | 'no_change' | 'worse'>('improving');
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(status, note);
    setIsSaved(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#EAF0F7] max-h-[90vh] overflow-y-auto space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div>
            <h3 className="font-extrabold text-[#0B2545] text-base leading-tight">
              Follow-Up Care Check-In
            </h3>
            <p className="text-[11px] text-gray-500 font-medium">Tracking Symptom Evolution</p>
          </div>
          <button
            id="btn-close-followup-modal"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        {isSaved ? (
          <div className="p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#E8F3ED] text-[#2E7D5B] mx-auto flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <h4 className="font-bold text-sm text-[#0B2545]">Follow-Up Recorded</h4>
            <p className="text-xs text-gray-500">
              Your recovery trend has been logged into your safety history.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-gray-600">
              How have your symptoms changed since your previous consultation?
            </p>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                id="btn-status-improving"
                onClick={() => setStatus('improving')}
                className={`py-3 px-2 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                  status === 'improving'
                    ? 'bg-[#E8F3ED] text-[#2E7D5B] border-[#2E7D5B] shadow-xs'
                    : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
                }`}
              >
                <Smile size={24} className="text-[#2E7D5B]" />
                <span>Improving</span>
              </button>

              <button
                type="button"
                id="btn-status-nochange"
                onClick={() => setStatus('no_change')}
                className={`py-3 px-2 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                  status === 'no_change'
                    ? 'bg-slate-200 text-[#0B2545] border-slate-400 shadow-xs'
                    : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
                }`}
              >
                <Meh size={24} className="text-slate-600" />
                <span>No change</span>
              </button>

              <button
                type="button"
                id="btn-status-worse"
                onClick={() => setStatus('worse')}
                className={`py-3 px-2 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                  status === 'worse'
                    ? 'bg-red-50 text-red-700 border-red-400 shadow-xs'
                    : 'bg-[#F8F7F2] text-red-700 border-gray-200'
                }`}
              >
                <Frown size={24} className="text-red-600" />
                <span>Getting worse</span>
              </button>
            </div>

            {status === 'worse' && (
              <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-900 flex items-start gap-2">
                <AlertTriangle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Worsening Symptoms:</span> If your condition is declining rapidly or you develop high fever, difficulty breathing, or severe pain, please consult a healthcare professional immediately.
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#0B2545] block">
                Additional Notes (Optional):
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Fever resolved, but mild dry cough persists in the morning."
                className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-[#F8F7F2] focus:border-[#2E7D5B] focus:outline-none"
              />
            </div>

            {/* Past Logs list */}
            {pastLogs.length > 0 && (
              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                  Previous Check-ins:
                </span>
                <div className="space-y-1 max-h-28 overflow-y-auto">
                  {pastLogs.map((log) => (
                    <div key={log.id} className="p-2 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[11px] flex items-center justify-between">
                      <span className="font-semibold capitalize text-[#0B2545]">{log.status.replace('_', ' ')}</span>
                      <span className="text-gray-400">{log.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              id="btn-submit-followup-entry"
              className="w-full py-3 px-4 rounded-2xl bg-[#2E7D5B] hover:bg-[#236348] text-white font-bold text-xs sm:text-sm tracking-wide shadow-md transition-colors"
            >
              Save Follow-Up Status
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
