import React, { useState } from 'react';
import {
  HelpCircle,
  ShieldAlert,
  FlaskConical,
  MessageSquare,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  FileQuestion,
  BookOpen
} from 'lucide-react';
import { DrugScreeningResult } from '../types';

interface WhyNotThisDrugProps {
  initialDrug?: string;
  onClose?: () => void;
  onExploreMedicineGuide?: (drugName: string) => void;
}

export const WhyNotThisDrug: React.FC<WhyNotThisDrugProps> = ({
  initialDrug = 'Augmentin',
  onClose,
  onExploreMedicineGuide
}) => {
  const [drugName, setDrugName] = useState(initialDrug);
  const [userReason, setUserReason] = useState('Fever, sore throat, and feeling unwell for 2 days');
  const [whoRecommended, setWhoRecommended] = useState('Self-decision / Found in medicine cabinet');
  const [wasPrescribed, setWasPrescribed] = useState(false);
  const [priorExperience, setPriorExperience] = useState('Took it once for an ear infection last year');
  const [hasAllergies, setHasAllergies] = useState(false);
  const [hasTestResult, setHasTestResult] = useState(false);
  const [targetPerson, setTargetPerson] = useState('Myself');

  const [isLoading, setIsLoading] = useState(false);
  const [screeningResult, setScreeningResult] = useState<DrugScreeningResult | null>(null);

  const handleRunScreening = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/drug-screening', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          drugName,
          userReason,
          whoRecommended,
          wasPrescribed,
          priorExperience,
          hasAllergies,
          hasTestResult,
          targetPerson
        })
      });

      if (!response.ok) throw new Error('Screening evaluation failed');
      const data: DrugScreeningResult = await response.json();
      setScreeningResult(data);
    } catch (err) {
      console.error('Drug screening error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2] pb-24 px-4 pt-4 max-w-md mx-auto space-y-5">
      {/* Header */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-800 shrink-0 font-bold">
            💊
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#0B2545] tracking-tight">
              Why Not This Drug?
            </h1>
            <p className="text-xs text-amber-800 font-semibold">
              Medication Request Screening & Safety
            </p>
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-3 leading-relaxed">
          <strong>Already have a medicine in mind?</strong> Let's understand whether it is appropriate to ask a healthcare professional about it.
        </p>

        <div className="mt-3 p-3 rounded-2xl bg-[#E8F3ED] border border-[#cde4d6] text-[11px] text-[#2E7D5B] font-medium flex items-center gap-2">
          <Sparkles size={16} className="shrink-0" />
          <span>The app does not simply say "Yes" or "No" — we explore the clinical reasons and safety context.</span>
        </div>
      </div>

      {/* Interactive Screening Form */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
          <FileQuestion size={15} className="text-[#2E7D5B]" />
          <span>Screening Questionnaire</span>
        </h2>

        {/* 1. Drug Name Selection */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#0B2545] block">
            1. What medicine are you inquiring about?
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              id="input-screening-drug"
              value={drugName}
              onChange={(e) => setDrugName(e.target.value)}
              placeholder="e.g. Augmentin, Amoxicillin, Ozempic, Ibuprofen..."
              className="flex-1 text-xs px-3 py-2.5 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[#0B2545] font-semibold focus:outline-none focus:border-[#2E7D5B]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {['Augmentin', 'Amoxicillin', 'Ozempic', 'Ibuprofen', 'Azithromycin'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDrugName(d)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-colors ${
                  drugName.toLowerCase() === d.toLowerCase()
                    ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                    : 'bg-[#F8F7F2] text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Why do you want to take it? */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#0B2545] block">
            2. Why do you want to take it? (Symptoms / Reason)
          </label>
          <input
            type="text"
            id="input-screening-reason"
            value={userReason}
            onChange={(e) => setUserReason(e.target.value)}
            placeholder="e.g. Fever, sore throat, cough..."
            className="w-full text-xs px-3 py-2.5 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[#0B2545] focus:outline-none focus:border-[#2E7D5B]"
          />
        </div>

        {/* 3. Who recommended it? */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#0B2545] block">
            3. Who recommended it to you?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              'Doctor / Clinic',
              'Friend / Family',
              'Self / Leftover at home',
              'Online article / Social media'
            ].map((who) => (
              <button
                key={who}
                type="button"
                onClick={() => setWhoRecommended(who)}
                className={`text-[11px] font-medium p-2 rounded-xl border text-left transition-all ${
                  whoRecommended === who
                    ? 'bg-[#E8F3ED] text-[#2E7D5B] border-[#2E7D5B] font-bold'
                    : 'bg-[#F8F7F2] text-gray-700 border-gray-200'
                }`}
              >
                {who}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Was it prescribed? */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#0B2545] block">
            4. Was it prescribed specifically for this current illness?
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setWasPrescribed(true)}
              className={`text-xs font-bold py-2 rounded-xl border transition-all ${
                wasPrescribed
                  ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                  : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
              }`}
            >
              Yes, Prescribed
            </button>
            <button
              type="button"
              onClick={() => setWasPrescribed(false)}
              className={`text-xs font-bold py-2 rounded-xl border transition-all ${
                !wasPrescribed
                  ? 'bg-amber-100 text-amber-900 border-amber-300 font-extrabold'
                  : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
              }`}
            >
              No, Not Prescribed
            </button>
          </div>
        </div>

        {/* 5. Do you have a diagnosis or test result? */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#0B2545] block">
            5. Do you have a confirmatory medical test result?
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setHasTestResult(true)}
              className={`text-xs font-bold py-2 rounded-xl border transition-all ${
                hasTestResult
                  ? 'bg-[#2E7D5B] text-white border-[#2E7D5B]'
                  : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
              }`}
            >
              Yes (Swab/Culture/Lab)
            </button>
            <button
              type="button"
              onClick={() => setHasTestResult(false)}
              className={`text-xs font-bold py-2 rounded-xl border transition-all ${
                !hasTestResult
                  ? 'bg-[#EAF0F7] text-[#0B2545] border-[#D3E0EE]'
                  : 'bg-[#F8F7F2] text-[#0B2545] border-gray-200'
              }`}
            >
              No Diagnostic Test Done
            </button>
          </div>
        </div>

        {/* 6. Target person & Allergies */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div>
            <label className="text-[11px] font-bold text-[#0B2545] block mb-1">
              6. Who is it for?
            </label>
            <select
              value={targetPerson}
              onChange={(e) => setTargetPerson(e.target.value)}
              className="w-full text-xs p-2 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[#0B2545] font-medium"
            >
              <option value="Myself">Myself</option>
              <option value="A Child">A Child</option>
              <option value="A Friend / Relative">A Friend / Relative</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-[#0B2545] block mb-1">
              7. Known Allergies?
            </label>
            <button
              type="button"
              onClick={() => setHasAllergies(!hasAllergies)}
              className={`w-full text-xs font-bold py-2 rounded-xl border transition-all ${
                hasAllergies
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-[#F8F7F2] text-gray-700 border-gray-200'
              }`}
            >
              {hasAllergies ? 'Yes (Allergies)' : 'No Allergies'}
            </button>
          </div>
        </div>

        {/* Submit Screening Button */}
        <button
          id="btn-evaluate-why-not-this-drug"
          onClick={handleRunScreening}
          disabled={isLoading}
          className="w-full py-3.5 px-4 rounded-2xl bg-[#2E7D5B] hover:bg-[#236348] text-white font-bold text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          {isLoading ? (
            <span>Analyzing Pharmacist Safety Context...</span>
          ) : (
            <>
              <span>Screen "{drugName}" & Safety Rationale</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>

      {/* Screening Result Output Card */}
      {screeningResult && (
        <div className="bg-white rounded-3xl p-5 border-2 border-[#2E7D5B] shadow-md space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-xl">🩺</span>
              <div>
                <h3 className="font-extrabold text-[#0B2545] text-sm leading-tight">
                  Pharmacist Safety Rationale
                </h3>
                <p className="text-[11px] text-gray-500 font-medium">Evaluation for "{screeningResult.drugName}"</p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#E8F3ED] text-[#2E7D5B]">
              Educational Review
            </span>
          </div>

          {/* Pharmacist Explanation */}
          <div className="p-4 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs sm:text-sm text-[#0B2545] leading-relaxed space-y-2">
            <p className="font-medium">{screeningResult.pharmacistExplanation}</p>
          </div>

          {/* Antimicrobial Stewardship / Mechanism Warning */}
          {screeningResult.stewardshipWarning && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-800">
                <AlertTriangle size={15} />
                <span>Antimicrobial Stewardship & Clinical Safety</span>
              </div>
              <p className="leading-relaxed">{screeningResult.stewardshipWarning}</p>
            </div>
          )}

          {/* Diagnostic Testing Recommendation */}
          {screeningResult.diagnosticTestingNeeded && (
            <div className="p-3.5 rounded-2xl bg-[#EAF0F7] border border-[#D3E0EE] text-xs text-[#0B2545] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#1E3A5F]">
                <FlaskConical size={15} />
                <span>Diagnostic Test Needed First</span>
              </div>
              <p className="leading-relaxed">{screeningResult.diagnosticTestingNeeded}</p>
            </div>
          )}

          {/* Questions to Ask Doctor or Pharmacist */}
          {screeningResult.questionsForDoctor && screeningResult.questionsForDoctor.length > 0 && (
            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-extrabold text-[#0B2545] flex items-center gap-1.5">
                <MessageSquare size={14} className="text-[#2E7D5B]" />
                <span>Questions to ask your doctor or pharmacist:</span>
              </h4>
              <ul className="space-y-1.5 pl-2">
                {screeningResult.questionsForDoctor.map((q, i) => (
                  <li key={i} className="text-xs text-gray-700 flex items-start gap-1.5">
                    <span className="text-[#2E7D5B] font-bold">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action guidance */}
          <div className="pt-2">
            <button
              id="btn-screening-view-medicine-guide"
              onClick={() => onExploreMedicineGuide && onExploreMedicineGuide(screeningResult.drugName)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#E8F3ED] hover:bg-[#d8ece0] text-[#2E7D5B] font-bold text-xs flex items-center justify-center gap-1.5 border border-[#cde4d6] transition-colors"
            >
              <BookOpen size={14} />
              <span>View Full Prescribed Safe-Use Guide for {screeningResult.drugName}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
