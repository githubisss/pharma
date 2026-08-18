import React, { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  Plus,
  Trash2,
  RefreshCw,
  Info,
  Layers,
  Heart,
  Baby,
  Activity
} from 'lucide-react';
import { evaluateSafetyRules } from '../data/safetyRules';
import { PatientHistory, SafetyCheckResult, ConcernLevel } from '../types';

interface SafetyCheckScreenProps {
  patientHistory: Partial<PatientHistory>;
  onUpdateHistory: (history: Partial<PatientHistory>) => void;
  onOpenEmergency: () => void;
}

export const SafetyCheckScreen: React.FC<SafetyCheckScreenProps> = ({
  patientHistory,
  onUpdateHistory,
  onOpenEmergency
}) => {
  const [selectedMeds, setSelectedMeds] = useState<string[]>(
    patientHistory.currentMedications && patientHistory.currentMedications.length > 0
      ? patientHistory.currentMedications
      : ['Lisinopril', 'Ibuprofen']
  );
  const [newMedInput, setNewMedInput] = useState('');
  const [selectedConditions, setSelectedConditions] = useState<string[]>(
    patientHistory.conditions || ['Hypertension (High BP)']
  );
  const [newCondInput, setNewCondInput] = useState('');
  const [isPregnant, setIsPregnant] = useState(patientHistory.pregnancyStatus === 'pregnant');

  // Compute safety assessment
  const currentSafety: SafetyCheckResult = evaluateSafetyRules(
    '',
    {
      ...patientHistory,
      currentMedications: selectedMeds,
      conditions: selectedConditions,
      pregnancyStatus: isPregnant ? 'pregnant' : 'none'
    }
  );

  const handleAddMed = () => {
    if (newMedInput.trim() && !selectedMeds.includes(newMedInput.trim())) {
      const updated = [...selectedMeds, newMedInput.trim()];
      setSelectedMeds(updated);
      setNewMedInput('');
      onUpdateHistory({ ...patientHistory, currentMedications: updated });
    }
  };

  const handleRemoveMed = (med: string) => {
    const updated = selectedMeds.filter(m => m !== med);
    setSelectedMeds(updated);
    onUpdateHistory({ ...patientHistory, currentMedications: updated });
  };

  const handleAddCond = () => {
    if (newCondInput.trim() && !selectedConditions.includes(newCondInput.trim())) {
      const updated = [...selectedConditions, newCondInput.trim()];
      setSelectedConditions(updated);
      setNewCondInput('');
      onUpdateHistory({ ...patientHistory, conditions: updated });
    }
  };

  const handleRemoveCond = (cond: string) => {
    const updated = selectedConditions.filter(c => c !== cond);
    setSelectedConditions(updated);
    onUpdateHistory({ ...patientHistory, conditions: updated });
  };

  const getLevelBadge = (level: ConcernLevel) => {
    switch (level) {
      case 'URGENT':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-black px-3 py-1 rounded-full bg-red-600 text-white shadow-xs">
            <AlertOctagon size={13} />
            <span>URGENT</span>
          </span>
        );
      case 'NEEDS_ATTENTION':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1 rounded-full bg-amber-500 text-white shadow-xs">
            <AlertTriangle size={13} />
            <span>NEEDS ATTENTION</span>
          </span>
        );
      case 'LOW_CONCERN':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1 rounded-full bg-[#2E7D5B] text-white shadow-xs">
            <CheckCircle2 size={13} />
            <span>LOW CONCERN</span>
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2] pb-24 px-4 pt-4 max-w-md mx-auto space-y-5">
      {/* Top Banner Header */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2.5 rounded-2xl bg-[#E8F3ED] text-[#2E7D5B]">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#0B2545] tracking-tight">
                Medication Safety Check
              </h1>
              <p className="text-[11px] text-gray-500 font-medium">Rule-Based Clinical Safety Engine</p>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed pt-1">
          Automated clinical checks for drug interactions, condition contraindications, pregnancy warnings, duplicate therapy, and allergy cross-reactivity.
        </p>
      </div>

      {/* Overall Safety Status Card */}
      <div className={`rounded-3xl p-5 border shadow-sm space-y-3 transition-all ${
        currentSafety.overallLevel === 'URGENT'
          ? 'bg-red-50 border-red-200 text-red-950'
          : currentSafety.overallLevel === 'NEEDS_ATTENTION'
          ? 'bg-amber-50 border-amber-200 text-amber-950'
          : 'bg-[#E8F3ED] border-[#cde4d6] text-[#0B2545]'
      }`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
            Current Risk Classification:
          </span>
          {getLevelBadge(currentSafety.overallLevel)}
        </div>

        <p className="text-xs font-medium leading-relaxed">
          {currentSafety.guidance}
        </p>

        {currentSafety.overallLevel === 'URGENT' && (
          <button
            id="btn-safety-urgent-sos"
            onClick={onOpenEmergency}
            className="w-full py-2.5 px-4 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-transform"
          >
            <AlertOctagon size={15} />
            <span>View Immediate Clinical Red Flag Advice</span>
          </button>
        )}
      </div>

      {/* Interactive Current Medications Box */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
            <Layers size={15} className="text-[#2E7D5B]" />
            <span>Medications Being Evaluated</span>
          </h2>
          <span className="text-[11px] text-gray-400 font-semibold">{selectedMeds.length} items</span>
        </div>

        {/* Medication Tags */}
        <div className="flex flex-wrap gap-2">
          {selectedMeds.map((med) => (
            <span
              key={med}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EAF0F7] text-[#0B2545] text-xs font-semibold border border-[#D3E0EE]"
            >
              <span>{med}</span>
              <button
                type="button"
                onClick={() => handleRemoveMed(med)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={12} />
              </button>
            </span>
          ))}
          {selectedMeds.length === 0 && (
            <p className="text-xs text-gray-400 italic">No medications currently added.</p>
          )}
        </div>

        {/* Add medication input */}
        <div className="flex gap-2 pt-1">
          <input
            type="text"
            id="input-add-med-safety"
            value={newMedInput}
            onChange={(e) => setNewMedInput(e.target.value)}
            placeholder="Add medicine (e.g. Lisinopril, Warfarin, Metformin)..."
            className="flex-1 text-xs px-3 py-2 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[#0B2545] focus:outline-none focus:border-[#2E7D5B]"
            onKeyDown={(e) => e.key === 'Enter' && handleAddMed()}
          />
          <button
            type="button"
            id="btn-add-med-safety"
            onClick={handleAddMed}
            className="px-3 py-2 rounded-xl bg-[#2E7D5B] text-white text-xs font-bold hover:bg-[#236348] transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Health Conditions & Pregnancy Toggles */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
          <Activity size={15} className="text-[#2E7D5B]" />
          <span>Patient Conditions & Flags</span>
        </h2>

        <div className="flex flex-wrap gap-2">
          {selectedConditions.map((cond) => (
            <span
              key={cond}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8F3ED] text-[#2E7D5B] text-xs font-semibold border border-[#cde4d6]"
            >
              <span>{cond}</span>
              <button
                type="button"
                onClick={() => handleRemoveCond(cond)}
                className="text-[#2E7D5B]/70 hover:text-red-500 transition-colors"
              >
                <Trash2 size={12} />
              </button>
            </span>
          ))}
        </div>

        {/* Add condition input */}
        <div className="flex gap-2 pt-1">
          <input
            type="text"
            id="input-add-cond-safety"
            value={newCondInput}
            onChange={(e) => setNewCondInput(e.target.value)}
            placeholder="Add condition (e.g. Kidney disease, Asthma, Diabetes)..."
            className="flex-1 text-xs px-3 py-2 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[#0B2545] focus:outline-none focus:border-[#2E7D5B]"
            onKeyDown={(e) => e.key === 'Enter' && handleAddCond()}
          />
          <button
            type="button"
            id="btn-add-cond-safety"
            onClick={handleAddCond}
            className="px-3 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>

        {/* Pregnancy Toggle */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Baby size={16} className="text-[#2E7D5B]" />
            <span className="text-xs font-bold text-[#0B2545]">Pregnancy / Lactation check</span>
          </div>
          <button
            type="button"
            onClick={() => setIsPregnant(!isPregnant)}
            className={`text-xs font-bold px-3 py-1 rounded-full border transition-colors ${
              isPregnant ? 'bg-amber-600 text-white border-amber-600' : 'bg-gray-100 text-gray-600 border-gray-200'
            }`}
          >
            {isPregnant ? 'Active (Pregnant)' : 'Inactive'}
          </button>
        </div>
      </div>

      {/* Detailed Clinical Findings */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] px-1">
          Detailed Safety Checks
        </h3>

        {/* 1. Drug Interactions */}
        <div className="bg-white rounded-2xl p-4 border border-[#EAF0F7] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#0B2545]">Drug-Drug Interactions</span>
            {currentSafety.drugInteractions.length > 0 ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                {currentSafety.drugInteractions.length} Detected
              </span>
            ) : (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3ED] text-[#2E7D5B]">
                None Detected
              </span>
            )}
          </div>
          {currentSafety.drugInteractions.map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
              <p className="font-bold capitalize">{item.drugA} + {item.drugB} ({item.severity} severity)</p>
              <p className="text-[11px] text-gray-700 leading-relaxed">{item.explanation}</p>
            </div>
          ))}
        </div>

        {/* 2. Organ / Condition Precautions */}
        <div className="bg-white rounded-2xl p-4 border border-[#EAF0F7] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#0B2545]">Kidney / Liver & Organ Considerations</span>
            {currentSafety.organConsiderations.length > 0 ? (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                {currentSafety.organConsiderations.length} Flagged
              </span>
            ) : (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3ED] text-[#2E7D5B]">
                Clear
              </span>
            )}
          </div>
          {currentSafety.organConsiderations.map((item, idx) => (
            <p key={idx} className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-xl border border-amber-200 leading-snug">
              {item}
            </p>
          ))}
        </div>

        {/* 3. Pregnancy Alerts */}
        {isPregnant && (
          <div className="bg-white rounded-2xl p-4 border border-[#EAF0F7] shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0B2545]">Pregnancy Contraindications</span>
              {currentSafety.pregnancyConcerns.length > 0 ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800">
                  {currentSafety.pregnancyConcerns.length} Strict Contraindications
                </span>
              ) : (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3ED] text-[#2E7D5B]">
                  No Direct Flags
                </span>
              )}
            </div>
            {currentSafety.pregnancyConcerns.map((item, idx) => (
              <p key={idx} className="text-xs text-red-900 bg-red-50 p-2.5 rounded-xl border border-red-200 leading-snug font-medium">
                {item}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Safety Policy Disclaimer */}
      <div className="p-4 rounded-2xl bg-white border border-gray-200 text-[11px] text-gray-500 leading-relaxed text-center">
        This safety tool provides educational screening based on standard clinical rules. It does not independently prescribe or modify drug regimens. Consult your pharmacist or physician before making medication adjustments.
      </div>
    </div>
  );
};
