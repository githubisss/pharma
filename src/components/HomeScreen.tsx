import React, { useState } from 'react';
import {
  Stethoscope,
  User,
  ShieldCheck,
  FlaskConical,
  BookOpen,
  HelpCircle,
  ArrowRight,
  AlertTriangle,
  Smile,
  Meh,
  Frown,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';
import { FollowUpLog } from '../types';

interface HomeScreenProps {
  onStartConsultation: () => void;
  onOpenPatientHistory: () => void;
  onOpenSafetyCheck: () => void;
  onOpenTestingGuidance: () => void;
  onOpenMedicineEducation: () => void;
  onOpenWhyNotThisDrug: (prefillDrug?: string) => void;
  onOpenEmergency: () => void;
  onLogFollowUp: (status: 'improving' | 'no_change' | 'worse', note: string) => void;
  followUpLogs: FollowUpLog[];
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartConsultation,
  onOpenPatientHistory,
  onOpenSafetyCheck,
  onOpenTestingGuidance,
  onOpenMedicineEducation,
  onOpenWhyNotThisDrug,
  onOpenEmergency,
  onLogFollowUp,
  followUpLogs
}) => {
  const [followUpSelection, setFollowUpSelection] = useState<'improving' | 'no_change' | 'worse' | null>(null);
  const [followUpNote, setFollowUpNote] = useState('');
  const [followUpSubmitted, setFollowUpSubmitted] = useState(false);

  const handleFollowUpSubmit = (status: 'improving' | 'no_change' | 'worse') => {
    setFollowUpSelection(status);
    onLogFollowUp(status, followUpNote);
    setFollowUpSubmitted(true);
  };

  const featureCards = [
    {
      id: 'symptom-assessment',
      title: 'Symptom Assessment',
      subtitle: 'Tell us what you are experiencing with step-by-step guidance.',
      icon: Stethoscope,
      accent: 'bg-[#E8F3ED] text-[#2E7D5B]',
      action: onStartConsultation,
      badge: 'Step 1'
    },
    {
      id: 'patient-history',
      title: 'Patient History',
      subtitle: 'One-question-at-a-time guided pharmacist questionnaire.',
      icon: User,
      accent: 'bg-[#EAF0F7] text-[#0B2545]',
      action: onOpenPatientHistory,
      badge: 'Profile'
    },
    {
      id: 'safety-check',
      title: 'Medication Safety Check',
      subtitle: 'Check allergies, interactions, organ considerations & red flags.',
      icon: ShieldCheck,
      accent: 'bg-[#E8F3ED] text-[#2E7D5B]',
      action: onOpenSafetyCheck,
      badge: 'Safety Rules'
    },
    {
      id: 'testing-guidance',
      title: 'Testing & Guidance',
      subtitle: 'Explore possible causes & clinical pathway recommendations.',
      icon: FlaskConical,
      accent: 'bg-[#EAF0F7] text-[#0B2545]',
      action: onOpenTestingGuidance,
      badge: 'Pathways'
    },
    {
      id: 'medicine-education',
      title: 'Medicine Education',
      subtitle: 'Safe-use guides for professionally prescribed medicines.',
      icon: BookOpen,
      accent: 'bg-[#E8F3ED] text-[#2E7D5B]',
      action: onOpenMedicineEducation,
      badge: 'Directory'
    },
    {
      id: 'why-not-this-drug',
      title: 'Why Not This Drug?',
      subtitle: 'Understand why a requested drug might not be appropriate.',
      icon: HelpCircle,
      accent: 'bg-amber-50 text-amber-800 border-amber-200',
      action: () => onOpenWhyNotThisDrug('Augmentin'),
      badge: 'Stewardship'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F2] pb-24 px-4 pt-4 max-w-md mx-auto space-y-5">
      {/* 1. Header Greeting Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#0B2545] tracking-tight">
            Hello! 👋
          </h1>
          <p className="text-base font-semibold text-[#1E3A5F] mt-0.5">
            How can we help you today?
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-[#E8F3ED] flex items-center justify-center p-0.5">
          <img
            src={doctorImage}
            alt="Doctor Avatar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>

      {/* 2. Unique Feature Spotlight Card: "Why Not This Drug?" */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              💊
            </div>
            <div>
              <h3 className="font-extrabold text-[#0B2545] text-base">Why Not This Drug?</h3>
              <span className="text-[11px] text-amber-700 font-semibold">Medication Request Screening</span>
            </div>
          </div>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            Core Feature
          </span>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed">
          Already have a medicine in mind? Let's understand whether it is appropriate to ask a healthcare professional about it.
        </p>

        {/* Quick Drug Screening Suggestions */}
        <div className="space-y-2 pt-1">
          <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
            Quick Screening Questions:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Can I take Augmentin?', drug: 'Augmentin' },
              { label: 'Can I take Amoxicillin?', drug: 'Amoxicillin' },
              { label: 'Can I take Ozempic?', drug: 'Ozempic' },
              { label: 'Can I take Ibuprofen?', drug: 'Ibuprofen' }
            ].map((q, idx) => (
              <button
                key={idx}
                id={`btn-quick-drug-${idx}`}
                onClick={() => onOpenWhyNotThisDrug(q.drug)}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#EAF0F7] hover:bg-[#dce7f3] text-[#0B2545] border border-[#D3E0EE] transition-all flex items-center gap-1 active:scale-95"
              >
                <span>{q.label}</span>
                <ChevronRight size={12} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Clinical Assessment Modules Grid (6 Features) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B2545]">
            Clinical Assessment Modules
          </h3>
          <span className="text-xs text-gray-500 font-medium">6 Features</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                id={`feature-card-${card.id}`}
                onClick={card.action}
                className="text-left bg-white p-4 rounded-2xl border border-[#EAF0F7] shadow-xs hover:shadow-md hover:border-[#cde4d6] transition-all duration-200 flex flex-col justify-between group active:scale-[0.99]"
              >
                <div className="flex items-start justify-between w-full mb-2">
                  <div className={`p-2.5 rounded-xl ${card.accent}`}>
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F8F7F2] text-gray-600 border border-gray-200">
                    {card.badge}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-[#0B2545] text-sm group-hover:text-[#2E7D5B] transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-snug">
                    {card.subtitle}
                  </p>
                </div>
                <div className="mt-3 flex items-center text-xs font-semibold text-[#2E7D5B] gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore</span>
                  <ArrowRight size={13} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Main Large Consultation Card (Placed after relevant info & modules) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2545] to-[#163B66] text-white p-6 shadow-xl border border-[#0B2545]">
        {/* Subtle decorative circles */}
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute right-4 bottom-2 w-24 h-24 rounded-full bg-[#2E7D5B]/20 pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E7D5B]/30 border border-[#2E7D5B]/50 text-emerald-300 text-xs font-semibold">
            <Sparkles size={14} />
            <span>AI-Powered Pharmacist Navigation</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
            Start a Health Consultation
          </h2>

          <p className="text-sm text-slate-200 font-normal leading-relaxed">
            Ready to consult? Tell us what you're experiencing and we'll guide you through a structured health assessment.
          </p>

          <div className="pt-2">
            <button
              id="btn-start-main-consultation"
              onClick={onStartConsultation}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#2E7D5B] hover:bg-[#24664a] text-white font-bold text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <span>START CONSULTATION</span>
              <ArrowRight size={18} />
            </button>
          </div>

          <p className="text-[11px] text-slate-300/80 italic text-center pt-1">
            Designed to support healthcare decisions — not replace a doctor or pharmacist.
          </p>
        </div>
      </div>

      {/* 5. Follow-Up Feature Card */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-[#0B2545]">
            Follow-Up Check-in
          </h3>
          <span className="text-xs text-[#2E7D5B] font-semibold">Active Care Loop</span>
        </div>

        <p className="text-xs text-gray-600">
          How are you feeling since your last health consultation?
        </p>

        {followUpSubmitted ? (
          <div className="p-3.5 rounded-2xl bg-[#E8F3ED] border border-[#cde4d6] flex items-center gap-3">
            <CheckCircle2 size={22} className="text-[#2E7D5B] shrink-0" />
            <div>
              <p className="text-xs font-bold text-[#2E7D5B]">Follow-up recorded successfully</p>
              <p className="text-[11px] text-gray-600">
                Status: {followUpSelection === 'improving' ? 'Improving 😊' : followUpSelection === 'no_change' ? 'No Change 😐' : 'Getting Worse 😟'}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              <button
                id="btn-followup-improving"
                onClick={() => handleFollowUpSubmit('improving')}
                className="py-2.5 px-2 rounded-2xl bg-[#F8F7F2] hover:bg-[#E8F3ED] border border-gray-200 hover:border-[#cde4d6] text-xs font-bold text-[#0B2545] flex flex-col items-center gap-1 transition-all active:scale-95"
              >
                <span className="text-lg">😊</span>
                <span>Improving</span>
              </button>
              <button
                id="btn-followup-nochange"
                onClick={() => handleFollowUpSubmit('no_change')}
                className="py-2.5 px-2 rounded-2xl bg-[#F8F7F2] hover:bg-slate-100 border border-gray-200 text-xs font-bold text-[#0B2545] flex flex-col items-center gap-1 transition-all active:scale-95"
              >
                <span className="text-lg">😐</span>
                <span>No change</span>
              </button>
              <button
                id="btn-followup-worse"
                onClick={() => handleFollowUpSubmit('worse')}
                className="py-2.5 px-2 rounded-2xl bg-[#F8F7F2] hover:bg-red-50 border border-gray-200 hover:border-red-200 text-xs font-bold text-red-700 flex flex-col items-center gap-1 transition-all active:scale-95"
              >
                <span className="text-lg">😟</span>
                <span>Getting worse</span>
              </button>
            </div>
            <input
              type="text"
              id="input-followup-notes"
              value={followUpNote}
              onChange={(e) => setFollowUpNote(e.target.value)}
              placeholder="Optional: Any notes on symptoms or changes?"
              className="w-full text-xs px-3 py-2 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[#0B2545] placeholder-gray-400 focus:outline-none focus:border-[#2E7D5B]"
            />
          </div>
        )}
      </div>

      {/* 6. Prominent Emergency / Red-Flag Warning Banner */}
      <div className="bg-red-50 border border-red-200 rounded-3xl p-4.5 flex items-start gap-3 shadow-xs">
        <div className="p-2 rounded-xl bg-red-100 text-red-700 shrink-0">
          <AlertTriangle size={20} />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-extrabold text-red-800 uppercase tracking-wide">
            Emergency Warning Signals
          </h4>
          <p className="text-xs text-red-700 leading-relaxed">
            If you experience difficulty breathing, chest pain, bloody stool, severe dehydration, or high fever with stiff neck, please seek emergency medical attention.
          </p>
          <button
            id="btn-home-view-red-flags"
            onClick={onOpenEmergency}
            className="text-xs font-bold text-red-800 underline hover:text-red-900 pt-0.5 inline-block"
          >
            View Emergency Clinical Red-Flags →
          </button>
        </div>
      </div>
    </div>
  );
};
