import React, { useState } from 'react';
import { User, Check, ArrowRight, ArrowLeft, X, ShieldAlert, Sparkles } from 'lucide-react';
import { PatientHistory } from '../types';

interface PatientHistoryModalProps {
  initialHistory: Partial<PatientHistory>;
  onSave: (history: Partial<PatientHistory>) => void;
  onClose: () => void;
}

export const PatientHistoryModal: React.FC<PatientHistoryModalProps> = ({
  initialHistory,
  onSave,
  onClose
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 8;

  const [history, setHistory] = useState<Partial<PatientHistory>>({
    age: initialHistory.age || '32',
    sex: initialHistory.sex || 'female',
    pregnancyStatus: initialHistory.pregnancyStatus || 'none',
    weight: initialHistory.weight || '68 kg',
    conditions: initialHistory.conditions || [],
    allergies: initialHistory.allergies || [],
    currentMedications: initialHistory.currentMedications || [],
    previousTreatments: initialHistory.previousTreatments || '',
    previousReactions: initialHistory.previousReactions || '',
    durationOfIllness: initialHistory.durationOfIllness || '2 days',
    previousAntibioticUse: initialHistory.previousAntibioticUse || 'none'
  });

  const toggleCondition = (cond: string) => {
    setHistory(prev => {
      const current = prev.conditions || [];
      if (current.includes(cond)) {
        return { ...prev, conditions: current.filter(c => c !== cond) };
      } else {
        return { ...prev, conditions: [...current, cond] };
      }
    });
  };

  const toggleAllergy = (allergy: string) => {
    setHistory(prev => {
      const current = prev.allergies || [];
      if (current.includes(allergy)) {
        return { ...prev, allergies: current.filter(a => a !== allergy) };
      } else {
        return { ...prev, allergies: [...current, allergy] };
      }
    });
  };

  const toggleMedication = (med: string) => {
    setHistory(prev => {
      const current = prev.currentMedications || [];
      if (current.includes(med)) {
        return { ...prev, currentMedications: current.filter(m => m !== med) };
      } else {
        return { ...prev, currentMedications: [...current, med] };
      }
    });
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      onSave(history);
      onClose();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#EAF0F7] flex flex-col justify-between max-h-[90vh] overflow-y-auto">
        {/* Header with Progress */}
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[#E8F3ED] text-[#2E7D5B]">
                <User size={18} />
              </div>
              <div>
                <h3 className="font-extrabold text-[#0B2545] text-sm leading-tight">Patient Safety History</h3>
                <p className="text-[11px] text-gray-500 font-medium">Pharmacist Guided Questionnaire</p>
              </div>
            </div>
            <button
              id="btn-close-history-modal"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Step Indicator */}
          <div className="py-3 flex items-center justify-between">
            <span className="text-xs font-bold text-[#2E7D5B]">
              Question {currentStep} of {totalSteps}
            </span>
            <span className="text-[11px] text-gray-400 font-medium">
              1 question per screen
            </span>
          </div>

          <div className="w-full bg-gray-100 h-1.5 rounded-full mb-5 overflow-hidden">
            <div
              className="bg-[#2E7D5B] h-full rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>

          {/* Question Content Per Step */}
          <div className="space-y-4 min-h-[220px]">
            {/* Step 1: Age & Sex */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  What is your age and biological sex?
                </h4>
                <p className="text-xs text-gray-500">
                  Dosing parameters, organ clearances, and physiological risks vary by age and sex.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-[#0B2545] block mb-1">Age</label>
                    <input
                      type="number"
                      value={history.age}
                      onChange={e => setHistory({ ...history, age: e.target.value })}
                      placeholder="e.g. 32"
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-[#2E7D5B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#0B2545] block mb-1">Biological Sex</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['female', 'male', 'other'] as const).map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setHistory({ ...history, sex: s })}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold capitalize transition-all ${
                            history.sex === s
                              ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                              : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Pregnancy & Lactation */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  Are you currently pregnant or breastfeeding?
                </h4>
                <p className="text-xs text-gray-500">
                  Certain medications pose teratogenic risks or cross into breast milk.
                </p>

                <div className="space-y-2">
                  {[
                    { id: 'none', label: 'Not pregnant or breastfeeding' },
                    { id: 'pregnant', label: 'Currently pregnant' },
                    { id: 'breastfeeding', label: 'Currently breastfeeding' },
                    { id: 'n/a', label: 'Not applicable' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setHistory({ ...history, pregnancyStatus: item.id as any })}
                      className={`w-full p-3 rounded-xl border text-xs font-bold text-left flex items-center justify-between transition-all ${
                        history.pregnancyStatus === item.id
                          ? 'bg-[#E8F3ED] text-[#2E7D5B] border-[#2E7D5B]'
                          : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
                      }`}
                    >
                      <span>{item.label}</span>
                      {history.pregnancyStatus === item.id && <Check size={16} className="text-[#2E7D5B]" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Existing Medical Conditions */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  Do you have any existing medical conditions?
                </h4>
                <p className="text-xs text-gray-500">
                  Select all that apply to check for disease-drug contraindications:
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    'Hypertension (High BP)',
                    'Diabetes Mellitus',
                    'Asthma / COPD',
                    'Kidney / Renal Disease',
                    'Liver / Hepatic Disease',
                    'Gastric Ulcer / GERD',
                    'Heart Disease / Arrhythmia',
                    'None / Healthy'
                  ].map(c => {
                    const isSelected = history.conditions?.includes(c);
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => toggleCondition(c)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                            : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Known Drug Allergies */}
            {currentStep === 4 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  Do you have any known drug allergies?
                </h4>
                <p className="text-xs text-gray-500">
                  Critical for ruling out dangerous cross-reactions (e.g. Penicillin, Sulfa, NSAIDs):
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    'Penicillin / Amoxicillin',
                    'Sulfa / Sulfonamides',
                    'NSAIDs / Ibuprofen / Aspirin',
                    'Cephalosporins',
                    'Macrolides (Azithromycin)',
                    'Codeine / Opioids',
                    'No Known Drug Allergies (NKDA)'
                  ].map(a => {
                    const isSelected = history.allergies?.includes(a);
                    return (
                      <button
                        key={a}
                        type="button"
                        onClick={() => toggleAllergy(a)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {a}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 5: Current Medications */}
            {currentStep === 5 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  What medicines or supplements are you currently taking?
                </h4>
                <p className="text-xs text-gray-500">
                  Select common medications or type below to run interaction safety checks:
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    'Lisinopril',
                    'Metformin',
                    'Atorvastatin',
                    'Omeprazole',
                    'Ibuprofen',
                    'Paracetamol / Tylenol',
                    'Blood Thinners (Warfarin)',
                    'None / No daily medicines'
                  ].map(m => {
                    const isSelected = history.currentMedications?.includes(m);
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => toggleMedication(m)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                            : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {m}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 6: Previous Treatments & Reactions */}
            {currentStep === 6 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  Have you experienced adverse reactions or past treatment failures?
                </h4>
                <p className="text-xs text-gray-500">
                  Tell us about any past rashes, stomach bleeding, swelling, or ineffective therapies.
                </p>

                <textarea
                  rows={3}
                  value={history.previousReactions}
                  onChange={e => setHistory({ ...history, previousReactions: e.target.value })}
                  placeholder="e.g. Mild hives when taking Penicillin as a child; upset stomach with Erythromycin."
                  className="w-full text-xs sm:text-sm p-3 rounded-xl border border-gray-200 focus:border-[#2E7D5B] focus:outline-none"
                />
              </div>
            )}

            {/* Step 7: Duration of Illness */}
            {currentStep === 7 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  How long have you had your current symptoms?
                </h4>
                <p className="text-xs text-gray-500">
                  Illness duration helps distinguish acute viral syndromes from persistent bacterial issues.
                </p>

                <div className="space-y-2">
                  {[
                    'Started within 24 hours',
                    '2 to 3 days',
                    '4 to 7 days',
                    'More than 1 week',
                    'Chronic (> 2 weeks)'
                  ].map(dur => (
                    <button
                      key={dur}
                      type="button"
                      onClick={() => setHistory({ ...history, durationOfIllness: dur })}
                      className={`w-full p-3 rounded-xl border text-xs font-bold text-left flex items-center justify-between transition-all ${
                        history.durationOfIllness === dur
                          ? 'bg-[#E8F3ED] text-[#2E7D5B] border-[#2E7D5B]'
                          : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
                      }`}
                    >
                      <span>{dur}</span>
                      {history.durationOfIllness === dur && <Check size={16} className="text-[#2E7D5B]" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 8: Previous Antibiotic Use */}
            {currentStep === 8 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-extrabold text-[#0B2545]">
                  Have you taken any antibiotics in the past 6 months?
                </h4>
                <p className="text-xs text-gray-500">
                  Recent antibiotic usage increases likelihood of antimicrobial resistance and alters gut flora.
                </p>

                <div className="space-y-2">
                  {[
                    { id: 'none', label: 'No antibiotics in past 6 months' },
                    { id: 'last_month', label: 'Within the last 30 days' },
                    { id: 'last_3_months', label: 'Within the last 1 to 3 months' },
                    { id: 'last_6_months', label: 'Within the last 3 to 6 months' },
                    { id: 'unknown', label: 'Not sure / can not recall' }
                  ].map(abx => (
                    <button
                      key={abx.id}
                      type="button"
                      onClick={() => setHistory({ ...history, previousAntibioticUse: abx.id as any })}
                      className={`w-full p-3 rounded-xl border text-xs font-bold text-left flex items-center justify-between transition-all ${
                        history.previousAntibioticUse === abx.id
                          ? 'bg-[#E8F3ED] text-[#2E7D5B] border-[#2E7D5B]'
                          : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
                      }`}
                    >
                      <span>{abx.label}</span>
                      {history.previousAntibioticUse === abx.id && <Check size={16} className="text-[#2E7D5B]" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-4">
          <button
            id="btn-history-back"
            type="button"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-[#0B2545] disabled:opacity-30 hover:bg-gray-50 transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>

          <button
            id="btn-history-next"
            type="button"
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-[#2E7D5B] text-white text-xs font-bold hover:bg-[#236348] transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <span>{currentStep === totalSteps ? 'Save Profile' : 'Next Question'}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
