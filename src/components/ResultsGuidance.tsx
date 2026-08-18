import React from 'react';
import {
  FileText,
  AlertTriangle,
  FlaskConical,
  Stethoscope,
  Building2,
  AlertOctagon,
  CheckCircle2,
  Share2,
  Printer,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { AssessmentResult, NextStepType } from '../types';

interface ResultsGuidanceProps {
  assessment: AssessmentResult;
  onNewConsultation: () => void;
  onOpenWhyNotThisDrug: () => void;
  onOpenFollowUp: () => void;
}

export const ResultsGuidance: React.FC<ResultsGuidanceProps> = ({
  assessment,
  onNewConsultation,
  onOpenWhyNotThisDrug,
  onOpenFollowUp
}) => {
  const getPathwayIcon = (type: NextStepType) => {
    switch (type) {
      case 'urgent_care':
        return <AlertOctagon size={24} className="text-red-600" />;
      case 'diagnostic_testing':
        return <FlaskConical size={24} className="text-[#2E7D5B]" />;
      case 'doctor_consultation':
        return <Building2 size={24} className="text-[#0B2545]" />;
      case 'pharmacist_assessment':
      default:
        return <Stethoscope size={24} className="text-[#2E7D5B]" />;
    }
  };

  const getPathwayStyle = (type: NextStepType) => {
    switch (type) {
      case 'urgent_care':
        return 'bg-red-50 border-red-200 text-red-950';
      case 'diagnostic_testing':
        return 'bg-[#E8F3ED] border-[#cde4d6] text-[#0B2545]';
      case 'doctor_consultation':
        return 'bg-[#EAF0F7] border-[#D3E0EE] text-[#0B2545]';
      case 'pharmacist_assessment':
      default:
        return 'bg-[#E8F3ED] border-[#cde4d6] text-[#0B2545]';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2] pb-24 px-4 pt-4 max-w-md mx-auto space-y-5">
      {/* Top Banner Header */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2.5 rounded-2xl bg-[#E8F3ED] text-[#2E7D5B]">
              <FileText size={22} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#0B2545] tracking-tight">
                Your Assessment
              </h1>
              <p className="text-[11px] text-gray-500 font-medium">
                Structured Pharmacist Health Navigation
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#EAF0F7] text-[#0B2545] border border-[#D3E0EE]">
            Non-Diagnostic
          </span>
        </div>

        {/* Essential Clinical Notice */}
        <div className="mt-3 p-3 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs text-gray-600 leading-relaxed flex items-start gap-2">
          <Sparkles size={16} className="text-[#2E7D5B] shrink-0 mt-0.5" />
          <p>
            This assessment provides structured decision support and medication safety navigation. <strong>It avoids false diagnostic certainty and does not replace in-person medical evaluation.</strong>
          </p>
        </div>
      </div>

      {/* 1. What You Told Us */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
          <CheckCircle2 size={15} className="text-[#2E7D5B]" />
          <span>1. What You Told Us</span>
        </h2>

        <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs space-y-2">
          <p className="font-semibold text-[#0B2545]">
            {assessment.symptomsSummary}
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-gray-600 border-t border-gray-200">
            <div>
              <span className="font-bold text-gray-700">Duration:</span> {assessment.duration || '2-3 days'}
            </div>
            <div>
              <span className="font-bold text-gray-700">Severity:</span> {assessment.severity || 'Moderate'}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Possible Causes (Uncertainty Communicated) */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
            <FlaskConical size={15} className="text-[#2E7D5B]" />
            <span>2. Possible Causes</span>
          </h2>
          <span className="text-[10px] font-semibold text-gray-400">Multiple possibilities</span>
        </div>

        <p className="text-xs text-gray-500">
          Your symptoms may have several possible causes. More information or testing is needed before determining the cause:
        </p>

        <div className="space-y-2.5">
          {assessment.possibleCauses.map((cause, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-gray-200 text-xs space-y-1.5"
            >
              <h3 className="font-bold text-[#0B2545] text-xs sm:text-sm">
                • {cause.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {cause.explanation}
              </p>
              {cause.uncertaintyContext && (
                <div className="text-[11px] text-[#2E7D5B] bg-[#E8F3ED] p-2 rounded-xl border border-[#cde4d6] leading-snug">
                  <strong>Clinical note:</strong> {cause.uncertaintyContext}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Safety Considerations */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
          <AlertTriangle size={15} className="text-amber-600" />
          <span>3. Safety Considerations</span>
        </h2>

        <div className="space-y-2">
          {assessment.safetyConsiderations.map((item, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-2xl border text-xs leading-relaxed space-y-1 ${
                item.level === 'URGENT'
                  ? 'bg-red-50 border-red-200 text-red-950'
                  : item.level === 'NEEDS_ATTENTION'
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : 'bg-[#E8F3ED] border-[#cde4d6] text-[#0B2545]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold">{item.title}</span>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80">
                  {item.level.replace('_', ' ')}
                </span>
              </div>
              <p className="text-[11px] font-medium">{item.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Information Still Needed */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
          <Clock size={15} className="text-[#2E7D5B]" />
          <span>4. Information Still Needed</span>
        </h2>

        <p className="text-xs text-gray-500">
          What is currently missing that a clinical professional would evaluate:
        </p>

        <ul className="space-y-2">
          {assessment.informationStillNeeded.map((info, idx) => (
            <li key={idx} className="text-xs text-gray-700 flex items-start gap-2 bg-[#F8F7F2] p-2.5 rounded-xl border border-gray-200">
              <span className="text-[#2E7D5B] font-bold">🔍</span>
              <span>{info}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 5. Recommended Next Step Pathway */}
      <div className={`rounded-3xl p-5 border-2 shadow-md space-y-3 ${getPathwayStyle(assessment.recommendedNextStep.type)}`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider">
            5. Recommended Next Step
          </span>
          {getPathwayIcon(assessment.recommendedNextStep.type)}
        </div>

        <h3 className="text-lg font-black tracking-tight leading-tight">
          {assessment.recommendedNextStep.title}
        </h3>

        <p className="text-xs font-medium leading-relaxed">
          {assessment.recommendedNextStep.description}
        </p>

        {/* Suggested Diagnostic Tests */}
        {assessment.recommendedNextStep.suggestedTests && (
          <div className="space-y-1.5 pt-1">
            <h4 className="text-xs font-bold uppercase tracking-wider">
              Relevant Diagnostic Tests:
            </h4>
            <div className="space-y-1">
              {assessment.recommendedNextStep.suggestedTests.map((test, i) => (
                <div key={i} className="text-xs bg-white/80 p-2 rounded-xl font-semibold border border-black/5 flex items-center gap-1.5">
                  <span className="text-[#2E7D5B]">🧪</span>
                  <span>{test}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Points */}
        <div className="space-y-1.5 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider">
            Recommended Actions:
          </h4>
          <ul className="space-y-1">
            {assessment.recommendedNextStep.actionPoints.map((act, i) => (
              <li key={i} className="text-xs flex items-start gap-1.5">
                <span className="font-bold">•</span>
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Follow-Up Prompt */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase tracking-wider text-[#0B2545]">
            Track Recovery & Follow-Up
          </h3>
          <span className="text-[11px] text-[#2E7D5B] font-semibold">Active Care Loop</span>
        </div>
        <p className="text-xs text-gray-600">
          Check in on how your symptoms progress over the next 48 to 72 hours.
        </p>
        <button
          id="btn-results-open-followup"
          onClick={onOpenFollowUp}
          className="w-full py-2.5 px-4 rounded-xl bg-[#E8F3ED] hover:bg-[#d8ece0] text-[#2E7D5B] font-bold text-xs flex items-center justify-center gap-1.5 border border-[#cde4d6] transition-colors"
        >
          <span>Log Follow-Up Status</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Action Footer Buttons */}
      <div className="space-y-2 pt-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            id="btn-print-assessment"
            onClick={handlePrint}
            className="py-3 px-3 rounded-2xl bg-white border border-gray-200 text-[#0B2545] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-gray-50 shadow-xs"
          >
            <Printer size={15} />
            <span>Print Summary</span>
          </button>
          <button
            id="btn-results-why-not-drug"
            onClick={onOpenWhyNotThisDrug}
            className="py-3 px-3 rounded-2xl bg-[#EAF0F7] border border-[#D3E0EE] text-[#0B2545] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#dce7f3] shadow-xs"
          >
            <HelpCircle size={15} />
            <span>Screen a Drug</span>
          </button>
        </div>

        <button
          id="btn-results-new-consultation"
          onClick={onNewConsultation}
          className="w-full py-3.5 px-4 rounded-2xl bg-[#2E7D5B] hover:bg-[#236348] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
        >
          <RotateCcw size={16} />
          <span>Start New Consultation</span>
        </button>
      </div>
    </div>
  );
};
