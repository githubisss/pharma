import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  Pill,
  FlaskConical,
  HelpCircle,
  X,
  Building2,
  PhoneCall,
  QrCode
} from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';

interface QRLandingPageProps {
  onStartConsultation: () => void;
  campaignSource?: string;
  onOpenQRHub?: () => void;
}

export const QRLandingPage: React.FC<QRLandingPageProps> = ({
  onStartConsultation,
  campaignSource = 'qr_poster',
  onOpenQRHub
}) => {
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [scanLogged, setScanLogged] = useState(false);

  // Automatically record the non-sensitive QR scan event
  useEffect(() => {
    if (!scanLogged) {
      fetch('/api/qr/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: campaignSource,
          eventType: 'scan'
        })
      }).catch((err) => console.warn('QR scan telemetry error:', err));
      setScanLogged(true);
    }
  }, [campaignSource, scanLogged]);

  const handleStart = () => {
    // Log consultation start from QR
    fetch('/api/qr/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: campaignSource,
        eventType: 'consultation_start'
      })
    }).catch((err) => console.warn('QR start telemetry error:', err));

    onStartConsultation();
  };

  const steps = [
    {
      num: '1',
      title: 'Scan QR & Open App',
      description: 'Instant web access with zero app downloads or account logins required.',
      icon: QrCode
    },
    {
      num: '2',
      title: 'Share Symptoms Comfortably',
      description: 'Guided, one-question-at-a-time conversation with empathetic clinical AI.',
      icon: Stethoscope
    },
    {
      num: '3',
      title: 'Automatic Safety Checks',
      description: 'Checks for red flags, medication allergies, contraindications, and organ risks.',
      icon: ShieldCheck
    },
    {
      num: '4',
      title: 'Why Not This Drug? Screening',
      description: 'Evaluates unprescribed medicine requests and explains why tests are needed.',
      icon: Pill
    },
    {
      num: '5',
      title: 'Safest Clinical Next Step',
      description: 'Clear navigation toward pharmacist review, doctor consultation, or diagnostic testing.',
      icon: FlaskConical
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#0B2545] flex flex-col justify-between p-5 max-w-md mx-auto relative overflow-hidden select-none">
      {/* Top Bar / Trust Header */}
      <div className="pt-2 z-10 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3ED] border border-[#cde4d6]">
            <Sparkles size={13} className="text-[#2E7D5B]" />
            <span className="text-[11px] font-bold text-[#2E7D5B] tracking-wide uppercase">
              Instant Web Access
            </span>
          </div>

          {onOpenQRHub && (
            <button
              onClick={onOpenQRHub}
              className="text-xs font-semibold text-[#0B2545]/70 hover:text-[#2E7D5B] flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-[#EAF0F7] shadow-2xs"
            >
              <QrCode size={13} />
              <span>QR Poster Hub</span>
            </button>
          )}
        </div>

        {/* Dedicated QR Landing Top Headlines */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center pt-2"
        >
          <h2 className="text-xl sm:text-2xl font-black text-[#0B2545] tracking-tight">
            Your Health. One Scan Away.
          </h2>
          <p className="text-xs sm:text-sm font-bold text-[#2E7D5B] mt-0.5 tracking-wide uppercase">
            Scan. Consult. Get Guided.
          </p>
        </motion.div>
      </div>

      {/* Center Character Visual & Main Consultation Title */}
      <div className="my-auto flex flex-col items-center justify-center py-4 z-10 w-full">
        {/* Animated Doctor Mascot Container */}
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#E8F3ED] to-[#EAF0F7] blur-md opacity-80" />

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white p-1.5 flex items-center justify-center"
          >
            <img
              src={doctorImage}
              alt="Pharmacist Doctor"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full"
            />

            {/* Live Pharmacist Badge */}
            <div className="absolute bottom-2 bg-[#2E7D5B] text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full shadow-md flex items-center gap-1 border-2 border-white">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
              PharmNav AI
            </div>
          </motion.div>
        </motion.div>

        {/* Display Text Required in Specification */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-5 px-2"
        >
          <h1 className="text-2xl sm:text-[26px] font-black text-[#0B2545] tracking-tight leading-tight uppercase font-sans">
            GET YOUR COUNSULTIONS DONE
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#1E3A5F] font-semibold max-w-xs mx-auto leading-snug">
            AI-powered pharmacist-guided healthcare navigation
          </p>
        </motion.div>

        {/* Quick Highlights Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4">
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-[#EAF0F7] text-gray-700 shadow-2xs">
            ✓ No App Download
          </span>
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-[#EAF0F7] text-gray-700 shadow-2xs">
            ✓ Medication Safety
          </span>
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-[#EAF0F7] text-gray-700 shadow-2xs">
            ✓ 100% Free Access
          </span>
        </div>
      </div>

      {/* Bottom CTA Group */}
      <div className="w-full pb-4 z-10 space-y-2.5">
        <button
          id="btn-qr-start-consultation"
          onClick={handleStart}
          className="w-full py-4 px-6 rounded-2xl bg-[#2E7D5B] hover:bg-[#236348] text-white font-extrabold text-base tracking-wide shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group active:scale-[0.98]"
        >
          <span>START CONSULTATION</span>
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
        </button>

        <button
          id="btn-qr-how-it-works"
          onClick={() => setShowHowItWorks(true)}
          className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-gray-200 text-xs font-bold text-[#0B2545] transition-colors flex items-center justify-center gap-1.5 active:scale-98"
        >
          <HelpCircle size={14} className="text-[#2E7D5B]" />
          <span>Learn How It Works</span>
        </button>

        <p className="text-[11px] text-gray-500 text-center font-normal leading-tight pt-1">
          Designed for clinical navigation & medicine safety • Not a replacement for emergency care
        </p>
      </div>

      {/* "How It Works" Educational Modal */}
      <AnimatePresence>
        {showHowItWorks && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 max-h-[85vh] overflow-y-auto space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-[#E8F3ED] text-[#2E7D5B]">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#0B2545] text-base">How PharmNav Works</h3>
                    <p className="text-xs text-gray-500">Community to Digital Care Navigation</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowHowItWorks(false)}
                  className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Real-World Flow Banner */}
              <div className="p-3.5 rounded-2xl bg-[#0B2545] text-white text-xs space-y-2">
                <span className="font-bold text-emerald-400 text-[11px] uppercase tracking-wider">
                  The Real-World Healthcare Pathway:
                </span>
                <div className="font-medium text-slate-200 text-xs flex items-center flex-wrap gap-1">
                  <span className="bg-white/10 px-2 py-0.5 rounded">Physical Community</span>
                  <span>→</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded">QR Code</span>
                  <span>→</span>
                  <span className="bg-emerald-600/60 px-2 py-0.5 rounded">Digital Consultation</span>
                  <span>→</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded">Pharmacist Assessment</span>
                  <span>→</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded font-bold text-emerald-300">Safe Next Step</span>
                </div>
              </div>

              {/* 5 Steps Breakdown */}
              <div className="space-y-3">
                {steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.num}
                      className="flex items-start gap-3 p-3 rounded-2xl bg-[#F8F7F2] border border-gray-100"
                    >
                      <div className="w-7 h-7 rounded-xl bg-[#2E7D5B] text-white font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {step.num}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <Icon size={14} className="text-[#2E7D5B]" />
                          <h4 className="font-bold text-xs text-[#0B2545]">{step.title}</h4>
                        </div>
                        <p className="text-[11px] text-gray-600 leading-snug">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setShowHowItWorks(false);
                    handleStart();
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#2E7D5B] hover:bg-[#236348] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>READY — START CONSULTATION</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
