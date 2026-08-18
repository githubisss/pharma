import React from 'react';
import { AlertOctagon, Phone, X, ShieldAlert } from 'lucide-react';
import { RED_FLAG_KEYWORDS } from '../data/safetyRules';

interface RedFlagModalProps {
  onClose: () => void;
}

export const RedFlagModal: React.FC<RedFlagModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-red-500 max-h-[90vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2 text-red-600">
            <AlertOctagon size={24} className="animate-pulse" />
            <div>
              <h3 className="font-black text-[#0B2545] text-base leading-tight">
                Clinical Emergency Red Flags
              </h3>
              <p className="text-[11px] text-red-700 font-bold">Urgent Medical Attention Required</p>
            </div>
          </div>
          <button
            id="btn-close-redflag-modal"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        {/* Emergency Notice */}
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-950 space-y-2 leading-relaxed">
          <p className="font-extrabold text-sm text-red-900">
            ⚠️ Immediate Medical Attention Needed
          </p>
          <p>
            If you or someone you are assisting is experiencing any of the critical symptoms below, do not rely on digital self-assessment. <strong>Call local emergency services (911 / 112 / 999) or visit the nearest emergency department immediately.</strong>
          </p>
        </div>

        {/* List of Red Flags */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
            Recognized Red-Flag Symptoms:
          </h4>
          <div className="space-y-2">
            {RED_FLAG_KEYWORDS.slice(0, 7).map((rf, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-red-900 capitalize">{rf.term}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800 uppercase">
                    {rf.category}
                  </span>
                </div>
                <p className="text-gray-700 leading-snug">{rf.advice}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Action Buttons */}
        <div className="space-y-2 pt-2 border-t border-gray-100">
          <a
            href="tel:911"
            className="w-full py-3.5 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-colors text-center"
          >
            <Phone size={18} />
            <span>Call Emergency Services (911 / 112)</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-colors"
          >
            I Understand, Close Window
          </button>
        </div>
      </div>
    </div>
  );
};

