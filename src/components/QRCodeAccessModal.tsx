import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import {
  QrCode,
  Download,
  Share2,
  Copy,
  Check,
  Printer,
  Sparkles,
  ShieldCheck,
  Building2,
  ExternalLink,
  BarChart3,
  RefreshCw,
  Users,
  Activity,
  ChevronRight,
  X
} from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';
import { QRStats } from '../types';

interface QRCodeAccessModalProps {
  consultationUrl: string;
  onClose: () => void;
  onOpenPhysicalPoster: () => void;
  onSimulateQRScan: (campaign: string) => void;
}

export const QRCodeAccessModal: React.FC<QRCodeAccessModalProps> = ({
  consultationUrl,
  onClose,
  onOpenPhysicalPoster,
  onSimulateQRScan
}) => {
  const [activeTab, setActiveTab] = useState<'qr' | 'analytics'>('qr');
  const [selectedSource, setSelectedSource] = useState<string>('pharmacy_counter');
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [stats, setStats] = useState<QRStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Clean URL for QR code with source tag and view=qr
  const qrTargetUrl = `${consultationUrl}${consultationUrl.includes('?') ? '&' : '?'}source=${selectedSource}&view=qr`;

  // Fetch QR stats
  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const res = await fetch('/api/qr/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.warn('Could not fetch QR stats:', e);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(qrTargetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'PharmNav AI — Pharmacist Healthcare Consultation',
          text: 'Scan to get your healthcare consultation done with AI pharmacist guidance:',
          url: qrTargetUrl
        });
      } catch (err) {
        handleCopyLink();
      }
    } else {
      handleCopyLink();
    }
  };

  const handleDownloadQR = () => {
    const canvas = document.getElementById('qr-canvas-download') as HTMLCanvasElement;
    if (canvas) {
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `pharmnav-consultation-qr-${selectedSource}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 2500);
    }
  };

  const campaignOptions = [
    {
      id: 'pharmacy_counter',
      title: 'Pharmacy Counter Display',
      desc: 'For prescription & OTC checkout counters',
      badge: 'Retail Pharmacy'
    },
    {
      id: 'clinic_board',
      title: 'Clinic / Hospital Notice Board',
      desc: 'For outpatient waiting rooms & boards',
      badge: 'Clinical Setting'
    },
    {
      id: 'health_camp',
      title: 'Community Health Camp',
      desc: 'For free community health screenings & outreach',
      badge: 'Outreach Camp'
    },
    {
      id: 'safety_poster',
      title: 'Medicine Safety Campaign',
      desc: 'For antibiotic stewardship awareness',
      badge: 'Awareness'
    },
    {
      id: 'visiting_card',
      title: 'Visiting / Pocket Card',
      desc: 'Wallet-sized pharmacist referral cards',
      badge: 'Pocket Referral'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-[#F8F7F2] w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl border border-gray-200 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Top Header */}
        <div className="p-4 bg-white border-b border-[#EAF0F7] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#E8F3ED] text-[#2E7D5B]">
              <QrCode size={20} />
            </div>
            <div>
              <h2 className="font-black text-[#0B2545] text-base leading-tight">
                Invite Someone to Consult
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                Instant Healthcare Access via Phone Camera
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Switcher: QR Generator vs Live Analytics */}
        <div className="bg-white px-4 pt-2 border-b border-gray-100 flex gap-2">
          <button
            id="tab-qr-code-generator"
            onClick={() => setActiveTab('qr')}
            className={`pb-2.5 px-3 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
              activeTab === 'qr'
                ? 'border-[#2E7D5B] text-[#2E7D5B]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <QrCode size={14} />
            <span>QR Consultation Hub</span>
          </button>
          <button
            id="tab-qr-analytics"
            onClick={() => {
              setActiveTab('analytics');
              fetchStats();
            }}
            className={`pb-2.5 px-3 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 ${
              activeTab === 'analytics'
                ? 'border-[#2E7D5B] text-[#2E7D5B]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <BarChart3 size={14} />
            <span>Access Analytics</span>
            {stats && stats.totalScans > 0 && (
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#E8F3ED] text-[#2E7D5B]">
                {stats.totalScans}
              </span>
            )}
          </button>
        </div>

        {/* Tab 1: QR Code & Poster Generator */}
        {activeTab === 'qr' && (
          <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
            {/* Main QR Card Frame */}
            <div className="bg-white rounded-3xl p-5 border border-[#EAF0F7] shadow-sm flex flex-col items-center text-center space-y-3">
              {/* Doctor Avatar Header */}
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full overflow-hidden border border-[#2E7D5B] bg-[#E8F3ED] flex items-center justify-center">
                  <img
                    src={doctorImage}
                    alt="Doctor"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-extrabold text-[#0B2545]">PharmNav Consultation Access</span>
              </div>

              {/* Title & Instructions Required in Prompt */}
              <div className="space-y-1">
                <h3 className="text-lg font-black text-[#0B2545] uppercase tracking-tight">
                  NEED HEALTH GUIDANCE?
                </h3>
                <p className="text-xs font-bold text-[#2E7D5B]">
                  Scan this QR code to access your healthcare consultation.
                </p>
              </div>

              {/* High Contrast Scannable QR Container */}
              <div className="p-4 rounded-2xl bg-[#F8F7F2] border-2 border-[#0B2545] shadow-xs flex flex-col items-center relative">
                <div className="p-2.5 bg-white rounded-xl shadow-xs">
                  <QRCodeSVG
                    value={qrTargetUrl}
                    size={175}
                    level="H"
                    includeMargin={true}
                    fgColor="#0B2545"
                    bgColor="#FFFFFF"
                  />
                </div>

                {/* Hidden canvas for PNG download */}
                <div style={{ display: 'none' }}>
                  <QRCodeCanvas
                    id="qr-canvas-download"
                    value={qrTargetUrl}
                    size={512}
                    level="H"
                    includeMargin={true}
                    fgColor="#0B2545"
                    bgColor="#FFFFFF"
                  />
                </div>

                <div className="mt-2 text-[11px] font-black text-[#0B2545] uppercase tracking-wider">
                  SCAN TO GET YOUR CONSULTATION DONE
                </div>
                <div className="text-[10px] font-bold text-[#2E7D5B]">
                  AI-powered pharmacist-guided healthcare navigation
                </div>
              </div>

              {/* Action Buttons: DOWNLOAD QR, SHARE QR, COPY LINK */}
              <div className="w-full grid grid-cols-3 gap-2 pt-1">
                <button
                  id="btn-download-qr"
                  onClick={handleDownloadQR}
                  className="py-2.5 px-2 rounded-xl bg-[#2E7D5B] hover:bg-[#236348] text-white text-xs font-extrabold flex flex-col items-center justify-center gap-1 shadow-xs transition-all active:scale-95"
                >
                  <Download size={15} />
                  <span>{downloadSuccess ? 'Downloaded!' : 'DOWNLOAD QR'}</span>
                </button>

                <button
                  id="btn-share-qr"
                  onClick={handleShare}
                  className="py-2.5 px-2 rounded-xl bg-[#0B2545] hover:bg-[#163B66] text-white text-xs font-extrabold flex flex-col items-center justify-center gap-1 shadow-xs transition-all active:scale-95"
                >
                  <Share2 size={15} />
                  <span>SHARE QR</span>
                </button>

                <button
                  id="btn-copy-qr-link"
                  onClick={handleCopyLink}
                  className="py-2.5 px-2 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-[#0B2545] text-xs font-extrabold flex flex-col items-center justify-center gap-1 shadow-xs transition-all active:scale-95"
                >
                  {copied ? <Check size={15} className="text-[#2E7D5B]" /> : <Copy size={15} />}
                  <span>{copied ? 'COPIED!' : 'COPY LINK'}</span>
                </button>
              </div>

              {/* Physical Poster Generator & Test Scan CTA */}
              <div className="w-full grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
                <button
                  id="btn-open-physical-poster-modal"
                  onClick={onOpenPhysicalPoster}
                  className="py-2.5 px-3 rounded-xl bg-[#E8F3ED] hover:bg-[#d8ece0] border border-[#cde4d6] text-[#2E7D5B] text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Printer size={15} />
                  <span>Physical Posters</span>
                </button>

                <button
                  id="btn-simulate-qr-landing"
                  onClick={() => onSimulateQRScan(selectedSource)}
                  className="py-2.5 px-3 rounded-xl bg-[#EAF0F7] hover:bg-[#dce7f3] border border-[#D3E0EE] text-[#0B2545] text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                >
                  <ExternalLink size={15} />
                  <span>Test Scan Landing</span>
                </button>
              </div>
            </div>

            {/* Campaign Preset Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545]">
                  Select Placement / Source:
                </span>
                <span className="text-[10px] text-gray-500 font-medium">Appends ?source=</span>
              </div>

              <div className="space-y-1.5">
                {campaignOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedSource(opt.id)}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center justify-between ${
                      selectedSource === opt.id
                        ? 'bg-white border-[#2E7D5B] shadow-xs'
                        : 'bg-white/60 border-gray-200 hover:bg-white'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#0B2545]">{opt.title}</span>
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#E8F3ED] text-[#2E7D5B]">
                          {opt.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500">{opt.desc}</p>
                    </div>

                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selectedSource === opt.id
                          ? 'border-[#2E7D5B] bg-[#2E7D5B] text-white'
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedSource === opt.id && <Check size={10} strokeWidth={3} />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Smart QR Analytics */}
        {activeTab === 'analytics' && (
          <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-[#0B2545]">
                  Real-Time QR Consultation Analytics
                </h3>
                <p className="text-xs text-gray-500">
                  Privacy-first non-sensitive healthcare access telemetry
                </p>
              </div>
              <button
                onClick={fetchStats}
                className="p-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 flex items-center gap-1 text-xs"
              >
                <RefreshCw size={13} className={loadingStats ? 'animate-spin' : ''} />
                <span>Refresh</span>
              </button>
            </div>

            {/* Metric KPI Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-3.5 rounded-2xl bg-white border border-[#EAF0F7] shadow-2xs space-y-0.5">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Total QR Scans</span>
                <p className="text-xl font-black text-[#0B2545]">{stats?.totalScans ?? 0}</p>
                <span className="text-[10px] text-[#2E7D5B] font-semibold">Phone Camera Access</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#EAF0F7] shadow-2xs space-y-0.5">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Consultation Starts</span>
                <p className="text-xl font-black text-[#2E7D5B]">{stats?.totalStarts ?? 0}</p>
                <span className="text-[10px] text-gray-500 font-semibold">{stats?.conversionRate ?? 0}% Start Rate</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#EAF0F7] shadow-2xs space-y-0.5">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Assessments Done</span>
                <p className="text-xl font-black text-[#0B2545]">{stats?.totalCompleted ?? 0}</p>
                <span className="text-[10px] text-[#2E7D5B] font-semibold">{stats?.completionRate ?? 0}% Completed</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#EAF0F7] shadow-2xs space-y-0.5">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Campaign Presets</span>
                <p className="text-xl font-black text-amber-700">{Object.keys(stats?.sources || {}).length || 5}</p>
                <span className="text-[10px] text-amber-800 font-semibold">Active Channels</span>
              </div>
            </div>

            {/* Campaign Source Breakdown */}
            <div className="bg-white rounded-3xl p-4 border border-[#EAF0F7] shadow-2xs space-y-3">
              <h4 className="text-xs font-extrabold text-[#0B2545] uppercase tracking-wider">
                Scans by Campaign / Physical Placement:
              </h4>

              {stats && stats.sources && Object.keys(stats.sources).length > 0 ? (
                <div className="space-y-2">
                  {Object.entries(stats.sources).map(([src, countValue]) => {
                    const count = countValue as { scans: number; starts: number; completed: number };
                    const total = stats.totalScans || 1;
                    const pct = Math.round(((count?.scans || 0) / total) * 100);
                    return (
                      <div key={src} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-gray-800 capitalize">
                            {src.replace('_', ' ')}
                          </span>
                          <span className="text-gray-500 font-semibold">
                            {count?.scans || 0} scans ({count?.starts || 0} starts)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#2E7D5B]"
                            style={{ width: `${Math.max(pct, 8)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic">No campaign scans recorded yet.</p>
              )}
            </div>

            {/* Recent Access Activity Log */}
            <div className="bg-white rounded-3xl p-4 border border-[#EAF0F7] shadow-2xs space-y-2">
              <h4 className="text-xs font-extrabold text-[#0B2545] uppercase tracking-wider">
                Recent Non-Sensitive Access Log:
              </h4>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {stats && stats.recentActivity && stats.recentActivity.length > 0 ? (
                  stats.recentActivity.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-2.5 rounded-xl bg-[#F8F7F2] border border-gray-100 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            rec.eventType === 'consultation_completed'
                              ? 'bg-emerald-500'
                              : rec.eventType === 'consultation_start'
                              ? 'bg-blue-500'
                              : 'bg-amber-500'
                          }`}
                        />
                        <span className="font-bold text-[#0B2545] capitalize">
                          {rec.source.replace('_', ' ')}
                        </span>
                        <span className="text-[10px] text-gray-500 uppercase">
                          • {rec.eventType.replace('_', ' ')}
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-400">
                        {new Date(rec.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400">No recent activity.</p>
                )}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#E8F3ED] border border-[#cde4d6] text-[11px] text-[#2E7D5B] font-medium leading-snug">
              🔒 <strong>Privacy Assurance:</strong> PharmNav QR telemetry strictly records non-sensitive count indicators and placement channels. No personal health information is ever stored or transmitted via QR code.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
