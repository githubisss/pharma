import React, { useState, useEffect, useRef } from 'react';
import jsQR from 'jsqr';
import {
  Camera,
  X,
  FlipHorizontal,
  Upload,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  QrCode,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface QRScannerModalProps {
  onClose: () => void;
  onScanSuccess: (decodedText: string, detectedSource?: string) => void;
  consultationUrl?: string;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({
  onClose,
  onScanSuccess,
  consultationUrl = window.location.origin
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const animationFrameId = useRef<number | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Start camera stream
  const startCamera = async () => {
    stopCamera();
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by your browser environment.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true'); // Required for iOS
        await videoRef.current.play();
        setHasCameraPermission(true);
        setIsScanning(true);
        requestAnimationFrame(tickScan);
      }
    } catch (err: any) {
      console.warn('Camera stream error:', err);
      setHasCameraPermission(false);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setCameraError('Camera permission was denied. You can still upload a QR code image or test below.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setCameraError('No video camera device was found on this system.');
      } else {
        setCameraError('Unable to access camera directly. Try uploading an image of the QR code.');
      }
    }
  };

  const stopCamera = () => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  // Continuous frame scanner loop
  const tickScan = () => {
    if (!isScanning) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && video.readyState === video.HAVE_ENOUGH_DATA && canvas) {
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        canvas.height = video.videoHeight;
        canvas.width = video.videoWidth;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'dontInvert'
        });

        if (code && code.data) {
          handleDetectedCode(code.data);
          return; // Stop scan loop on success
        }
      }
    }

    animationFrameId.current = requestAnimationFrame(tickScan);
  };

  // Process detected QR data
  const handleDetectedCode = (data: string) => {
    setIsScanning(false);
    setScannedResult(data);
    stopCamera();

    // Extract campaign source if present
    let detectedSource = 'qr_camera_scan';
    try {
      if (data.includes('source=')) {
        const urlObj = new URL(data.startsWith('http') ? data : `https://dummy.com/${data}`);
        const src = urlObj.searchParams.get('source');
        if (src) detectedSource = src;
      }
    } catch (e) {
      // ignore URL parsing fallback
    }

    // Fire tracking call
    fetch('/api/qr/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: detectedSource,
        eventType: 'scan'
      })
    }).catch(() => {});

    // Delay 700ms for visual success confirmation, then redirect to portal
    setTimeout(() => {
      onScanSuccess(data, detectedSource);
    }, 700);
  };

  // Process uploaded image file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessingImage(true);
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setIsProcessingImage(false);
          return;
        }

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        setIsProcessingImage(false);
        if (code && code.data) {
          handleDetectedCode(code.data);
        } else {
          alert('No QR code could be found in this image. Please try a clearer picture or scan using the camera.');
        }
      };
      img.src = event.target?.result as string;
    };

    reader.readAsDataURL(file);
  };

  // Toggle front/back camera
  const handleToggleCamera = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [facingMode]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#0B2545] text-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 bg-[#0B2545] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#2E7D5B] text-white flex items-center justify-center font-bold">
              <Camera size={18} />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base leading-tight">
                Scan QR Code
              </h3>
              <p className="text-[11px] text-slate-300">Point at any consultation QR code</p>
            </div>
          </div>
          <button
            id="btn-close-scanner"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Video Scanner Viewport */}
        <div className="relative w-full aspect-[4/3] bg-black overflow-hidden flex items-center justify-center">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            playsInline
            muted
          />
          <canvas ref={canvasRef} className="hidden" />

          {/* Viewfinder Target Overlays */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {/* Dimmed outside border */}
            <div className="relative w-56 h-56 border-2 border-white/40 rounded-2xl flex items-center justify-center">
              {/* Green Corner Markers */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#2E7D5B] rounded-tl-lg -mt-1 -ml-1" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#2E7D5B] rounded-tr-lg -mt-1 -mr-1" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#2E7D5B] rounded-bl-lg -mb-1 -ml-1" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#2E7D5B] rounded-br-lg -mb-1 -mr-1" />

              {/* Animated Laser Scanning Line */}
              {isScanning && !scannedResult && (
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#2E7D5B] to-transparent shadow-[0_0_8px_#2E7D5B] animate-bounce" />
              )}

              {/* Scanned Success Confirmation Badge */}
              {scannedResult && (
                <div className="bg-[#2E7D5B] text-white px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 animate-in zoom-in-90 duration-150">
                  <CheckCircle2 size={20} className="text-white" />
                  <span className="text-xs font-black tracking-wide">QR Code Verified!</span>
                </div>
              )}
            </div>
          </div>

          {/* Camera Error / Fallback message */}
          {cameraError && (
            <div className="absolute inset-0 bg-[#0B2545]/95 p-6 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                <AlertCircle size={28} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">Camera Access Required</h4>
                <p className="text-xs text-slate-300 max-w-xs leading-relaxed">
                  {cameraError}
                </p>
              </div>
              <button
                id="btn-retry-camera"
                onClick={startCamera}
                className="py-2 px-4 rounded-xl bg-[#2E7D5B] text-white text-xs font-bold shadow-md hover:bg-[#24664a] transition-all"
              >
                Retry Camera
              </button>
            </div>
          )}

          {/* Floating Controls over Video */}
          <div className="absolute bottom-3 left-0 right-0 px-4 flex items-center justify-between pointer-events-auto">
            <button
              id="btn-switch-camera"
              onClick={handleToggleCamera}
              className="py-1.5 px-3 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white text-xs font-semibold flex items-center gap-1.5 border border-white/20"
            >
              <FlipHorizontal size={14} />
              <span>Flip Camera</span>
            </button>

            <span className="text-[11px] font-medium text-white/80 bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-xs">
              Align QR inside frame
            </span>
          </div>
        </div>

        {/* Action Panel: Upload & Demo Triggers */}
        <div className="p-5 bg-[#0B2545] space-y-4 overflow-y-auto">
          {/* Upload Image Option */}
          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />
            <button
              id="btn-upload-qr-image"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessingImage}
              className="flex-1 py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <Upload size={16} />
              <span>{isProcessingImage ? 'Analyzing Image...' : 'Upload QR Image / Photo'}</span>
            </button>
          </div>

          {/* Quick Simulation Testing Presets */}
          <div className="space-y-2 pt-1 border-t border-white/10">
            <div className="flex items-center justify-between text-[11px] text-slate-300 font-semibold">
              <span className="flex items-center gap-1">
                <Zap size={12} className="text-amber-400" />
                <span>Instant Test Access (Simulate Real Scan):</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                id="btn-test-scan-pharmacy"
                onClick={() =>
                  handleDetectedCode(`${consultationUrl}?source=pharmacy_counter&view=qr`)
                }
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group"
              >
                <div className="text-[11px] font-bold text-emerald-300 group-hover:text-emerald-200 flex items-center justify-between">
                  <span>Pharmacy Counter</span>
                  <ArrowRight size={12} />
                </div>
                <div className="text-[10px] text-slate-400">Direct patient QR</div>
              </button>

              <button
                id="btn-test-scan-clinic"
                onClick={() =>
                  handleDetectedCode(`${consultationUrl}?source=clinic_poster&view=qr`)
                }
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group"
              >
                <div className="text-[11px] font-bold text-sky-300 group-hover:text-sky-200 flex items-center justify-between">
                  <span>Clinic Waiting Room</span>
                  <ArrowRight size={12} />
                </div>
                <div className="text-[10px] text-slate-400">Waiting area scan</div>
              </button>
            </div>
          </div>

          {/* Privacy & Safety Note */}
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-[11px]">
            <ShieldCheck size={16} className="text-[#2E7D5B] shrink-0" />
            <span>Scanning directly launches the AI Pharmacist portal with no app download required.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
