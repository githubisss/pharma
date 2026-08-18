import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Printer,
  Download,
  X,
  Sparkles,
  ShieldCheck,
  Building2,
  Stethoscope,
  HeartPulse,
  Pill,
  Check,
  Share2,
  Copy
} from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';

interface PhysicalPosterModalProps {
  consultationUrl: string;
  onClose: () => void;
}

export const PhysicalPosterModal: React.FC<PhysicalPosterModalProps> = ({
  consultationUrl,
  onClose
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'counter' | 'poster' | 'pocket' | 'camp'>('poster');
  const [selectedCampaign, setSelectedCampaign] = useState<string>('pharmacy_poster');
  const [copied, setCopied] = useState(false);
  const posterRef = useRef<HTMLDivElement>(null);

  // Append campaign source to the QR URL
  const qrTargetUrl = `${consultationUrl}${consultationUrl.includes('?') ? '&' : '?'}source=${selectedCampaign}&view=qr`;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(qrTargetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const campaignOptions = [
    { id: 'pharmacy_poster', label: 'Pharmacy Counter Display', tag: 'Retail Pharmacy' },
    { id: 'clinic_board', label: 'Clinic / Hospital Notice Board', tag: 'Clinical Facility' },
    { id: 'community_camp', label: 'Community Health Camp', tag: 'Outreach & Camp' },
    { id: 'safety_poster', label: 'Medicine Safety Campaign', tag: 'Awareness Drive' },
    { id: 'visiting_card', label: 'Visiting / Pocket Referral Card', tag: 'Pocket Size' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="bg-[#F8F7F2] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] print:max-h-none print:shadow-none print:border-none print:w-full">
        {/* Modal Controls Header (Hidden in Print) */}
        <div className="p-4 bg-white border-b border-[#EAF0F7] flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#E8F3ED] text-[#2E7D5B]">
              <Printer size={20} />
            </div>
            <div>
              <h3 className="font-extrabold text-[#0B2545] text-base">
                Physical QR Poster & Flyer Generator
              </h3>
              <p className="text-xs text-gray-500">
                Ready for Pharmacy Displays, Clinics, Hospitals & Health Camps
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Format & Campaign Selectors (Hidden in Print) */}
        <div className="p-4 bg-white/70 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs print:hidden">
          <div className="space-y-1">
            <label className="font-bold text-gray-700">Display Template:</label>
            <div className="flex gap-1.5">
              {[
                { id: 'poster', label: 'Wall Poster (A4)' },
                { id: 'counter', label: 'Counter Stand' },
                { id: 'camp', label: 'Health Camp' },
                { id: 'pocket', label: 'Pocket Card' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setSelectedFormat(f.id as any)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    selectedFormat === f.id
                      ? 'bg-[#2E7D5B] text-white shadow-xs'
                      : 'bg-white text-[#0B2545] border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-gray-700">Campaign Source Tag:</label>
            <select
              value={selectedCampaign}
              onChange={(e) => setSelectedCampaign(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-800 font-semibold focus:outline-none focus:border-[#2E7D5B]"
            >
              {campaignOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Printable Poster Canvas */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto flex items-center justify-center print:p-0 print:m-0">
          <div
            ref={posterRef}
            id="printable-healthcare-poster"
            className={`w-full max-w-md bg-white border-4 border-[#0B2545] rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center shadow-md relative print:shadow-none print:border-4 print:border-[#0B2545] print:w-full print:max-w-none print:p-10 ${
              selectedFormat === 'pocket' ? 'max-w-sm p-4 border-2' : ''
            }`}
          >
            {/* Top Brand Header */}
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-[#2E7D5B] bg-[#E8F3ED] flex items-center justify-center">
                <img
                  src={doctorImage}
                  alt="Doctor"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <div className="font-black text-sm tracking-tight text-[#0B2545] leading-none">PharmNav AI</div>
                <div className="text-[10px] font-bold text-[#2E7D5B] leading-none mt-0.5">Clinical Guidance</div>
              </div>
            </div>

            {/* Poster Header Section: NEED HEALTH GUIDANCE? */}
            <div className="my-3 space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0B2545] uppercase leading-tight font-sans">
                {selectedFormat === 'camp' ? 'FREE COMMUNITY HEALTH CHECK' : 'NEED HEALTH GUIDANCE?'}
              </h2>
              <p className="text-xs font-extrabold text-[#2E7D5B] uppercase tracking-wider">
                Instant Pharmacist-Guided Assessment
              </p>
            </div>

            {/* High-Contrast Large QR Container */}
            <div className="my-4 p-4 sm:p-5 rounded-2xl bg-[#F8F7F2] border-2 border-[#0B2545] flex flex-col items-center justify-center relative shadow-xs">
              {/* Corner decorative anchors */}
              <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#2E7D5B]" />
              <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#2E7D5B]" />
              <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#2E7D5B]" />
              <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#2E7D5B]" />

              <div className="p-2 bg-white rounded-xl shadow-xs">
                <QRCodeSVG
                  value={qrTargetUrl}
                  size={selectedFormat === 'pocket' ? 140 : 200}
                  level="H"
                  includeMargin={true}
                  fgColor="#0B2545"
                  bgColor="#FFFFFF"
                />
              </div>

              <div className="mt-2 text-[10px] font-bold text-[#0B2545] uppercase tracking-wider">
                Point Phone Camera to Scan
              </div>
            </div>

            {/* Bottom Required Clinical Text */}
            <div className="space-y-1.5 my-2">
              <h3 className="text-lg sm:text-xl font-black text-[#0B2545] uppercase tracking-tight leading-tight">
                SCAN TO GET YOUR CONSULTATION DONE
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#2E7D5B] leading-snug">
                AI-powered pharmacist-guided healthcare navigation
              </p>
            </div>

            {/* Key Service Highlights */}
            <div className="w-full grid grid-cols-3 gap-1.5 my-3 pt-2 border-t border-gray-100 text-[10px] font-bold text-gray-700">
              <div className="p-1.5 rounded-lg bg-[#E8F3ED] text-[#2E7D5B]">
                ✓ No App Download
              </div>
              <div className="p-1.5 rounded-lg bg-[#EAF0F7] text-[#0B2545]">
                ✓ Medicine Safety
              </div>
              <div className="p-1.5 rounded-lg bg-amber-50 text-amber-900">
                ✓ Testing Guidance
              </div>
            </div>

            {/* Regulatory Clinical Notice */}
            <div className="text-[9px] text-gray-500 italic mt-1 leading-tight max-w-xs">
              This service supports healthcare decisions and medication safety. It does not replace emergency medical treatment or independent clinical prescription.
            </div>

            {/* Printable Campaign Tag Footer */}
            <div className="mt-3 pt-2 border-t border-gray-100 text-[8px] text-gray-400 w-full flex items-center justify-between">
              <span>PharmNav Access Network</span>
              <span className="capitalize">{selectedCampaign.replace('_', ' ')}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions (Hidden in Print) */}
        <div className="p-4 bg-white border-t border-[#EAF0F7] flex items-center justify-between gap-3 print:hidden">
          <button
            onClick={handleCopyLink}
            className="py-2.5 px-4 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-bold text-[#0B2545] flex items-center gap-1.5"
          >
            {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
            <span>{copied ? 'Link Copied!' : 'Copy Direct URL'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              id="btn-print-physical-poster"
              className="py-2.5 px-5 rounded-xl bg-[#2E7D5B] hover:bg-[#236348] text-white font-extrabold text-xs tracking-wide shadow-md transition-all flex items-center gap-2 active:scale-98"
            >
              <Printer size={16} />
              <span>PRINT POSTER (PDF / A4)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
