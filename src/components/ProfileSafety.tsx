import React from 'react';
import {
  ShieldCheck,
  User,
  AlertTriangle,
  Lock,
  HeartHandshake,
  Trash2,
  FileCheck,
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';
import { PatientHistory } from '../types';

interface ProfileSafetyProps {
  patientHistory: Partial<PatientHistory>;
  onEditPatientHistory: () => void;
  onClearData: () => void;
  onOpenEmergency: () => void;
}

export const ProfileSafety: React.FC<ProfileSafetyProps> = ({
  patientHistory,
  onEditPatientHistory,
  onClearData,
  onOpenEmergency
}) => {
  return (
    <div className="min-h-screen bg-[#F8F7F2] pb-24 px-4 pt-4 max-w-md mx-auto space-y-5">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#2E7D5B] bg-[#E8F3ED] shrink-0 p-1">
          <img
            src={doctorImage}
            alt="Doctor Avatar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-extrabold text-[#0B2545]">
              Patient Profile
            </h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3ED] text-[#2E7D5B]">
              Active
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            {patientHistory.age || '32'} yrs • {patientHistory.sex || 'female'} • {patientHistory.weight || '68 kg'}
          </p>
          <button
            id="btn-profile-edit-history"
            onClick={onEditPatientHistory}
            className="text-xs font-bold text-[#2E7D5B] hover:underline mt-1.5 flex items-center gap-1"
          >
            <span>Edit Medical History & Allergies</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Core Philosophy Banner */}
      <div className="bg-gradient-to-br from-[#0B2545] to-[#163B66] rounded-3xl p-5 text-white shadow-md space-y-2">
        <div className="flex items-center gap-2 text-emerald-300">
          <Sparkles size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">
            Our Core Clinical Philosophy
          </span>
        </div>
        <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-200">
          "We don't simply tell you what medicine to take. We help you understand what information matters, identify medication-safety concerns, and find the safest next step."
        </p>
      </div>

      {/* Explicit Safety & Privacy Section */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
          <div className="p-2 rounded-xl bg-[#E8F3ED] text-[#2E7D5B]">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="font-extrabold text-[#0B2545] text-sm leading-tight">
              Safety, Privacy & Clinical Boundaries
            </h2>
            <p className="text-[11px] text-gray-500 font-medium">Standards & Governance</p>
          </div>
        </div>

        <div className="space-y-3">
          {/* Policy Item 1 */}
          <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs space-y-1">
            <span className="font-bold text-[#0B2545] flex items-center gap-1.5">
              <FileCheck size={14} className="text-[#2E7D5B]" />
              <span>Professional Practice Boundary</span>
            </span>
            <p className="text-gray-600 leading-relaxed">
              This AI does not replace a doctor, pharmacist, or other qualified healthcare professional. It serves as a clinical decision support and navigation companion.
            </p>
          </div>

          {/* Policy Item 2 */}
          <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs space-y-1">
            <span className="font-bold text-[#0B2545] flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#2E7D5B]" />
              <span>Independent Prescribing Policy</span>
            </span>
            <p className="text-gray-600 leading-relaxed">
              The application does not independently prescribe medicines or recommend prescription drug regimens without prior medical authorization.
            </p>
          </div>

          {/* Policy Item 3 */}
          <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs space-y-1">
            <span className="font-bold text-[#0B2545] flex items-center gap-1.5">
              <Lock size={14} className="text-[#2E7D5B]" />
              <span>Clinical Data Confidentiality</span>
            </span>
            <p className="text-gray-600 leading-relaxed">
              Health information is processed securely for safety calculations. All consultations should be shared with and reviewed by qualified professionals where appropriate.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Fast Trigger */}
      <div className="bg-red-50 rounded-3xl p-5 border border-red-200 space-y-2">
        <div className="flex items-center gap-2 text-red-700">
          <AlertTriangle size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">Emergency Protocols</span>
        </div>
        <p className="text-xs text-red-900 leading-relaxed">
          Need quick access to emergency red flags or hospital warning signs?
        </p>
        <button
          id="btn-profile-open-redflags"
          onClick={onOpenEmergency}
          className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors"
        >
          View Emergency Red-Flag Protocol
        </button>
      </div>

      {/* Clear Data / Reset */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
          Manage Local Data
        </h3>
        <p className="text-xs text-gray-500">
          Reset all active consultation chat messages, follow-up logs, and temporary patient inputs.
        </p>
        <button
          id="btn-profile-clear-data"
          onClick={onClearData}
          className="w-full py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-700 font-bold text-xs flex items-center justify-center gap-1.5 border border-gray-200 transition-colors"
        >
          <Trash2 size={14} />
          <span>Clear Local Consultation History</span>
        </button>
      </div>
    </div>
  );
};
