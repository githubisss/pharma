import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Pill,
  AlertTriangle,
  Info,
  Clock,
  Apple,
  ShieldAlert,
  ChevronRight,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { MEDICINE_DATABASE } from '../data/medicineDb';
import { MedicineInfo } from '../types';

interface MedicineEducationProps {
  onSelectDrugForScreening?: (drugName: string) => void;
  preselectedDrugName?: string;
}

export const MedicineEducation: React.FC<MedicineEducationProps> = ({
  onSelectDrugForScreening,
  preselectedDrugName
}) => {
  const [searchQuery, setSearchQuery] = useState(preselectedDrugName || '');
  const [selectedMed, setSelectedMed] = useState<MedicineInfo | null>(
    preselectedDrugName
      ? MEDICINE_DATABASE.find(m => m.name.toLowerCase().includes(preselectedDrugName.toLowerCase())) || MEDICINE_DATABASE[0]
      : MEDICINE_DATABASE[0]
  );
  const [activeTab, setActiveTab] = useState<'overview' | 'usage' | 'safety' | 'storage'>('overview');

  const filteredMedicines = MEDICINE_DATABASE.filter(
    m =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.drugClass.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.indications.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#F8F7F2] pb-24 px-4 pt-4 max-w-md mx-auto space-y-5">
      {/* Top Banner Header */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-2xl bg-[#E8F3ED] text-[#2E7D5B] shrink-0">
            <BookOpen size={22} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#0B2545] tracking-tight">
              Medicine Education
            </h1>
            <p className="text-[11px] text-gray-500 font-medium">
              Controlled Pharmacist-Reviewed Database
            </p>
          </div>
        </div>

        {/* Mandatory Core Disclaimer */}
        <div className="p-3 rounded-2xl bg-[#E8F3ED] border border-[#cde4d6] text-xs text-[#2E7D5B] font-semibold leading-relaxed">
          This information is for medicine education and safe use. The app does not independently prescribe medicines.
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-3.5 text-gray-400" />
        <input
          type="text"
          id="input-search-medicines"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search prescribed medicine (e.g. Augmentin, Metformin, Lisinopril)..."
          className="w-full text-xs sm:text-sm pl-10 pr-4 py-3 rounded-2xl bg-white border border-[#EAF0F7] text-[#0B2545] placeholder-gray-400 shadow-xs focus:outline-none focus:border-[#2E7D5B]"
        />
      </div>

      {/* Quick Medicine Pill Carousel */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {filteredMedicines.map(med => (
          <button
            key={med.id}
            id={`btn-select-med-${med.id}`}
            onClick={() => setSelectedMed(med)}
            className={`text-xs font-bold px-3.5 py-2 rounded-2xl border shrink-0 transition-all ${
              selectedMed?.id === med.id
                ? 'bg-[#2E7D5B] text-white border-[#2E7D5B] shadow-xs'
                : 'bg-white text-[#0B2545] border-[#EAF0F7] hover:border-gray-300'
            }`}
          >
            {med.name.split('(')[0].trim()}
          </button>
        ))}
      </div>

      {/* Selected Medicine Details Card */}
      {selectedMed && (
        <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-4 animate-fadeIn">
          {/* Header */}
          <div className="pb-3 border-b border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-[#0B2545] leading-tight">
                  {selectedMed.name}
                </h2>
                <p className="text-xs font-semibold text-[#2E7D5B] mt-0.5">
                  {selectedMed.drugClass}
                </p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                selectedMed.requiresPrescription
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-[#E8F3ED] text-[#2E7D5B] border-[#cde4d6]'
              }`}>
                {selectedMed.requiresPrescription ? 'Rx Only' : 'OTC / Rx'}
              </span>
            </div>
          </div>

          {/* Tab Sub-navigation */}
          <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs font-bold">
            {[
              { id: 'overview', label: 'Indications' },
              { id: 'usage', label: 'How to Take' },
              { id: 'safety', label: 'Warnings' },
              { id: 'storage', label: 'Storage' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-1.5 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-[#0B2545] shadow-xs'
                    : 'text-gray-500 hover:text-[#0B2545]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Indications & Uses */}
          {activeTab === 'overview' && (
            <div className="space-y-3 animate-fadeIn text-xs text-gray-700">
              <h3 className="font-bold text-[#0B2545] uppercase tracking-wider text-[11px]">
                Common Indications (Professionally Prescribed):
              </h3>
              <ul className="space-y-1.5 pl-2">
                {selectedMed.indications.map((ind, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#2E7D5B] font-bold">•</span>
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                <h3 className="font-bold text-[#0B2545] uppercase tracking-wider text-[11px]">
                  Common Side Effects:
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMed.commonSideEffects.map((se, i) => (
                    <span key={i} className="text-[11px] px-2.5 py-1 rounded-xl bg-[#F8F7F2] border border-gray-200 text-gray-700">
                      {se}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Usage Directions & Missed Dose */}
          {activeTab === 'usage' && (
            <div className="space-y-3 animate-fadeIn text-xs text-gray-700">
              <div className="p-3 rounded-2xl bg-[#EAF0F7] border border-[#D3E0EE] space-y-1">
                <span className="font-bold text-[#0B2545] block">Prescription Usage Directions:</span>
                <p className="leading-relaxed">{selectedMed.usageDirections}</p>
              </div>

              <div className="space-y-1.5">
                <span className="font-bold text-[#0B2545] block flex items-center gap-1.5">
                  <Apple size={14} className="text-amber-600" />
                  <span>Food & Dietary Considerations:</span>
                </span>
                <ul className="pl-2 space-y-1">
                  {selectedMed.foodInteractions.map((food, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{food}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-2xl bg-[#F8F7F2] border border-gray-200 space-y-1">
                <span className="font-bold text-[#0B2545] block flex items-center gap-1.5">
                  <Clock size={14} className="text-[#2E7D5B]" />
                  <span>Missed Dose Instructions:</span>
                </span>
                <p className="leading-relaxed">{selectedMed.missedDoseGuidance}</p>
              </div>
            </div>
          )}

          {/* Tab 3: Safety Precautions & Drug Interactions */}
          {activeTab === 'safety' && (
            <div className="space-y-3 animate-fadeIn text-xs text-gray-700">
              <div className="space-y-1.5">
                <span className="font-bold text-red-800 block flex items-center gap-1.5">
                  <ShieldAlert size={14} className="text-red-600" />
                  <span>Precautions & Contraindications:</span>
                </span>
                <ul className="pl-2 space-y-1">
                  {selectedMed.precautions.map((prec, i) => (
                    <li key={i} className="text-red-900 bg-red-50 p-2 rounded-xl border border-red-100 leading-snug">
                      • {prec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-gray-100">
                <span className="font-bold text-[#0B2545] block">Known Drug Interactions:</span>
                <ul className="pl-2 space-y-1">
                  {selectedMed.drugInteractions.map((inter, i) => (
                    <li key={i} className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 leading-snug">
                      • {inter}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-2xl bg-red-100/60 border border-red-200 space-y-1">
                <span className="font-bold text-red-900 block flex items-center gap-1.5">
                  <AlertTriangle size={14} className="text-red-700" />
                  <span>When to Seek Immediate Medical Help:</span>
                </span>
                <ul className="pl-2 space-y-1">
                  {selectedMed.whenToSeekHelp.map((help, i) => (
                    <li key={i} className="text-red-950 font-medium">
                      ⚠️ {help}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Tab 4: Storage */}
          {activeTab === 'storage' && (
            <div className="space-y-3 animate-fadeIn text-xs text-gray-700">
              <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-gray-200 space-y-1.5">
                <span className="font-bold text-[#0B2545] block">Storage Conditions:</span>
                <p className="leading-relaxed">{selectedMed.storage}</p>
              </div>

              {selectedMed.isAntibiotic && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 space-y-1">
                  <span className="font-bold block">Antibiotic Stewardship Reminder:</span>
                  <p className="text-[11px] leading-relaxed">
                    Always complete the full course as prescribed by your doctor. Never save leftover antibiotics for future unconfirmed illnesses.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Action button to screen this medicine in "Why Not This Drug?" */}
          {onSelectDrugForScreening && (
            <div className="pt-2 border-t border-gray-100">
              <button
                id="btn-med-education-screen-drug"
                onClick={() => onSelectDrugForScreening(selectedMed.name)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#EAF0F7] hover:bg-[#dce7f3] text-[#0B2545] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-[#D3E0EE]"
              >
                <span>Screen "{selectedMed.name.split('(')[0].trim()}" in "Why Not This Drug?"</span>
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
