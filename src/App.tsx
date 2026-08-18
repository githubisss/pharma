import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { ConsultationChat } from './components/ConsultationChat';
import { ResultsGuidance } from './components/ResultsGuidance';
import { WhyNotThisDrug } from './components/WhyNotThisDrug';
import { SafetyCheckScreen } from './components/SafetyCheckScreen';
import { MedicineEducation } from './components/MedicineEducation';
import { ProfileSafety } from './components/ProfileSafety';
import { PatientHistoryModal } from './components/PatientHistoryModal';
import { RedFlagModal } from './components/RedFlagModal';
import { FollowUpModal } from './components/FollowUpModal';
import { QRLandingPage } from './components/QRLandingPage';
import { QRCodeAccessModal } from './components/QRCodeAccessModal';
import { PhysicalPosterModal } from './components/PhysicalPosterModal';
import { QRScannerModal } from './components/QRScannerModal';
import { PatientHistory, AssessmentResult, FollowUpLog } from './types';

export function App() {
  // Check if opened via QR scan link with URL query params
  const [isQRArrival, setIsQRArrival] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('view') === 'qr' || params.has('source');
  });

  const [campaignSource, setCampaignSource] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('source') || 'direct_share';
  });

  const [showSplash, setShowSplash] = useState(!isQRArrival);
  const [activeTab, setActiveTab] = useState('home');
  const [activeView, setActiveView] = useState<'home' | 'qr_landing' | 'consultation' | 'results' | 'why_not_drug' | 'safety' | 'medicines' | 'profile'>(
    isQRArrival ? 'qr_landing' : 'home'
  );

  // Modals
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showRedFlagModal, setShowRedFlagModal] = useState(false);
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [showQRCodeModal, setShowQRCodeModal] = useState(false);
  const [showPhysicalPosterModal, setShowPhysicalPosterModal] = useState(false);
  const [showQRScannerModal, setShowQRScannerModal] = useState(false);

  // App State
  const [patientHistory, setPatientHistory] = useState<Partial<PatientHistory>>({
    age: '32',
    sex: 'female',
    pregnancyStatus: 'none',
    weight: '68 kg',
    conditions: ['Hypertension (High BP)'],
    allergies: ['Penicillin / Amoxicillin'],
    currentMedications: ['Lisinopril'],
    previousTreatments: '',
    previousReactions: 'Rash with Amoxicillin as a child',
    durationOfIllness: '2 days',
    previousAntibioticUse: 'none'
  });

  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [selectedDrugForScreening, setSelectedDrugForScreening] = useState<string>('Augmentin');
  const [followUpLogs, setFollowUpLogs] = useState<FollowUpLog[]>([
    {
      id: 'log-1',
      timestamp: 'Yesterday at 3:15 PM',
      status: 'improving',
      notes: 'Hydration and rest helping with throat discomfort.'
    }
  ]);

  // Derived web URL for QR codes (prefer origin or fallback to shared cloud run domain)
  const deployedAppUrl = typeof window !== 'undefined' && window.location.origin
    ? window.location.origin
    : 'https://ais-pre-ino2gpu6pj4j2arzjrmqlm-721833077474.asia-southeast1.run.app';

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setActiveView('home');
    else if (tab === 'consultation') {
      if (assessmentResult) setActiveView('results');
      else setActiveView('consultation');
    } else if (tab === 'medicines') setActiveView('medicines');
    else if (tab === 'safety') setActiveView('safety');
    else if (tab === 'profile') setActiveView('profile');
  };

  const handleStartConsultation = () => {
    setActiveTab('consultation');
    setActiveView('consultation');
  };

  const handleOpenWhyNotThisDrug = (prefillDrug = 'Augmentin') => {
    setSelectedDrugForScreening(prefillDrug);
    setActiveTab('medicines');
    setActiveView('why_not_drug');
  };

  const handleCompleteAssessment = (assessment: AssessmentResult) => {
    setAssessmentResult(assessment);
    setActiveTab('consultation');
    setActiveView('results');

    // Telemetry for completed consultation
    fetch('/api/qr/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: campaignSource,
        eventType: 'consultation_completed'
      })
    }).catch((e) => console.warn('Telemetry error:', e));
  };

  const handleNewConsultation = () => {
    setAssessmentResult(null);
    setActiveTab('consultation');
    setActiveView('consultation');
  };

  const handleLogFollowUp = async (status: 'improving' | 'no_change' | 'worse', note: string) => {
    const newLog: FollowUpLog = {
      id: `log-${Date.now()}`,
      timestamp: 'Just now',
      status,
      notes: note
    };
    setFollowUpLogs(prev => [newLog, ...prev]);

    try {
      await fetch('/api/follow-up', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          notes: note,
          timestamp: new Date().toISOString()
        })
      });
    } catch (err) {
      console.error("Failed to save follow-up to backend:", err);
    }
  };

  const handleClearData = () => {
    if (window.confirm("Are you sure you want to clear your local consultation session?")) {
      setAssessmentResult(null);
      setFollowUpLogs([]);
      setActiveTab('home');
      setActiveView('home');
    }
  };

  // Handler when QR code is scanned via camera or image upload
  const handleScanSuccess = (decodedText: string, detectedSource?: string) => {
    setShowQRScannerModal(false);
    setCampaignSource(detectedSource || 'qr_camera_scan');
    // Take user directly to the consultation portal
    setActiveTab('home');
    setActiveView('qr_landing');
  };

  // Simulating QR scan from within app
  const handleSimulateQRScan = (campaign: string) => {
    setCampaignSource(campaign);
    setShowQRCodeModal(false);
    setActiveView('qr_landing');
  };

  if (showSplash && !isQRArrival) {
    return <SplashScreen onGetStarted={() => setShowSplash(false)} />;
  }

  // If user arrives directly via QR Scan or scans a QR code
  if (activeView === 'qr_landing') {
    return (
      <QRLandingPage
        campaignSource={campaignSource}
        onStartConsultation={handleStartConsultation}
        onOpenQRHub={() => setShowQRCodeModal(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F2] font-sans antialiased text-[#0B2545] selection:bg-[#E8F3ED] selection:text-[#2E7D5B]">
      {/* Top Fixed Header with QR Code & Scan QR buttons */}
      <Navbar
        onEmergencyClick={() => setShowRedFlagModal(true)}
        onSafetyClick={() => {
          setActiveTab('safety');
          setActiveView('safety');
        }}
        onQRCodeClick={() => setShowQRCodeModal(true)}
        onScanQRClick={() => setShowQRScannerModal(true)}
        activeTab={activeTab}
      />

      {/* Main Content Area */}
      <main className="w-full">
        {activeView === 'home' && (
          <HomeScreen
            onStartConsultation={handleStartConsultation}
            onOpenPatientHistory={() => setShowHistoryModal(true)}
            onOpenSafetyCheck={() => {
              setActiveTab('safety');
              setActiveView('safety');
            }}
            onOpenTestingGuidance={() => {
              if (assessmentResult) {
                setActiveTab('consultation');
                setActiveView('results');
              } else {
                handleStartConsultation();
              }
            }}
            onOpenMedicineEducation={() => {
              setActiveTab('medicines');
              setActiveView('medicines');
            }}
            onOpenWhyNotThisDrug={handleOpenWhyNotThisDrug}
            onOpenEmergency={() => setShowRedFlagModal(true)}
            onLogFollowUp={handleLogFollowUp}
            followUpLogs={followUpLogs}
          />
        )}

        {activeView === 'consultation' && (
          <ConsultationChat
            onCompleteAssessment={handleCompleteAssessment}
            onOpenEmergency={() => setShowRedFlagModal(true)}
            patientHistory={patientHistory}
          />
        )}

        {activeView === 'results' && assessmentResult && (
          <ResultsGuidance
            assessment={assessmentResult}
            onNewConsultation={handleNewConsultation}
            onOpenWhyNotThisDrug={() => handleOpenWhyNotThisDrug('Augmentin')}
            onOpenFollowUp={() => setShowFollowUpModal(true)}
          />
        )}

        {activeView === 'why_not_drug' && (
          <WhyNotThisDrug
            initialDrug={selectedDrugForScreening}
            onClose={() => {
              setActiveTab('home');
              setActiveView('home');
            }}
            onExploreMedicineGuide={(drug) => {
              setSelectedDrugForScreening(drug);
              setActiveTab('medicines');
              setActiveView('medicines');
            }}
          />
        )}

        {activeView === 'safety' && (
          <SafetyCheckScreen
            patientHistory={patientHistory}
            onUpdateHistory={(hist) => setPatientHistory(hist)}
            onOpenEmergency={() => setShowRedFlagModal(true)}
          />
        )}

        {activeView === 'medicines' && (
          <MedicineEducation
            preselectedDrugName={selectedDrugForScreening}
            onSelectDrugForScreening={(drug) => handleOpenWhyNotThisDrug(drug)}
          />
        )}

        {activeView === 'profile' && (
          <ProfileSafety
            patientHistory={patientHistory}
            onEditPatientHistory={() => setShowHistoryModal(true)}
            onClearData={handleClearData}
            onOpenEmergency={() => setShowRedFlagModal(true)}
          />
        )}
      </main>

      {/* Fixed Bottom Navigation */}
      <BottomNav currentTab={activeTab} onTabChange={handleTabChange} />

      {/* Patient History Modal */}
      {showHistoryModal && (
        <PatientHistoryModal
          initialHistory={patientHistory}
          onSave={(updated) => setPatientHistory(updated)}
          onClose={() => setShowHistoryModal(false)}
        />
      )}

      {/* Emergency Red-Flag Protocol Modal */}
      {showRedFlagModal && (
        <RedFlagModal onClose={() => setShowRedFlagModal(false)} />
      )}

      {/* Follow-Up Care Modal */}
      {showFollowUpModal && (
        <FollowUpModal
          onSave={handleLogFollowUp}
          onClose={() => setShowFollowUpModal(false)}
          onOpenEmergency={() => {
            setShowFollowUpModal(false);
            setShowRedFlagModal(true);
          }}
          pastLogs={followUpLogs}
        />
      )}

      {/* QR Code Access / Invite Modal */}
      {showQRCodeModal && (
        <QRCodeAccessModal
          consultationUrl={deployedAppUrl}
          onClose={() => setShowQRCodeModal(false)}
          onOpenPhysicalPoster={() => {
            setShowQRCodeModal(false);
            setShowPhysicalPosterModal(true);
          }}
          onSimulateQRScan={handleSimulateQRScan}
        />
      )}

      {/* Physical Poster Print Modal */}
      {showPhysicalPosterModal && (
        <PhysicalPosterModal
          consultationUrl={deployedAppUrl}
          onClose={() => setShowPhysicalPosterModal(false)}
        />
      )}

      {/* QR Code Camera / Image Scanner Modal */}
      {showQRScannerModal && (
        <QRScannerModal
          consultationUrl={deployedAppUrl}
          onClose={() => setShowQRScannerModal(false)}
          onScanSuccess={handleScanSuccess}
        />
      )}
    </div>
  );
}

export default App;


