import React from 'react';
import { AlertCircle, ShieldCheck, QrCode, Camera } from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';

interface NavbarProps {
  onEmergencyClick: () => void;
  onSafetyClick: () => void;
  onQRCodeClick: () => void;
  onScanQRClick: () => void;
  activeTab: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onEmergencyClick,
  onSafetyClick,
  onQRCodeClick,
  onScanQRClick
}) => {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-[#EAF0F7] px-3.5 py-2.5 shadow-xs">
      <div className="max-w-md mx-auto flex items-center justify-between gap-1">
        {/* Brand Logo & Avatar */}
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#cde4d6] bg-[#E8F3ED] flex items-center justify-center shadow-xs shrink-0">
            <img
              src={doctorImage}
              alt="PharmNav Avatar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#2E7D5B] border-2 border-white"></span>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-[#0B2545] text-sm tracking-tight leading-none">PharmNav</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#E8F3ED] text-[#2E7D5B] border border-[#cde4d6]">
                AI
              </span>
            </div>
            <p className="text-[10px] text-gray-500 font-medium leading-none mt-0.5">Pharmacist</p>
          </div>
        </div>

        {/* Action Buttons: Scan QR (Camera), QR Code (Hub), Safety & SOS */}
        <div className="flex items-center gap-1.5">
          {/* Scan QR Button */}
          <button
            id="btn-nav-scan-qr"
            onClick={onScanQRClick}
            className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-full bg-[#2E7D5B] text-white hover:bg-[#236348] shadow-2xs transition-all active:scale-95"
            title="Scan a QR Code with Camera"
          >
            <Camera size={13} className="text-emerald-100" />
            <span>Scan QR</span>
          </button>

          {/* QR Code / Share Access Button */}
          <button
            id="btn-nav-qr-access"
            onClick={onQRCodeClick}
            className="flex items-center gap-1 text-xs font-bold px-2 py-1.5 rounded-full bg-[#EAF0F7] text-[#0B2545] hover:bg-[#d8e5f3] transition-colors border border-[#D3E0EE]"
            title="View QR Code & Physical Posters"
          >
            <QrCode size={13} className="text-[#0B2545]" />
            <span className="hidden sm:inline">QR Code</span>
          </button>

          {/* Emergency Red Flags */}
          <button
            id="btn-nav-emergency-sos"
            onClick={onEmergencyClick}
            className="flex items-center gap-1 text-xs font-bold px-2 py-1.5 rounded-full bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 transition-colors"
            title="Red Flag Urgent Emergency Evaluation"
          >
            <AlertCircle size={13} className="animate-pulse text-red-600 shrink-0" />
            <span className="hidden xs:inline">SOS</span>
          </button>
        </div>
      </div>
    </header>
  );
};

