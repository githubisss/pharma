import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield, HeartPulse, Pill, Stethoscope, Activity, ArrowRight } from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';

interface SplashScreenProps {
  onGetStarted: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onGetStarted }) => {
  return (
    <div className="relative min-h-screen w-full bg-[#F8F7F2] flex flex-col items-center justify-between p-6 overflow-hidden select-none">
      {/* Background Floating Medical Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35">
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, 10, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 left-8 text-[#2E7D5B]"
        >
          <Stethoscope size={36} strokeWidth={1.5} />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -12, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-24 right-10 text-[#0B2545]"
        >
          <Pill size={32} strokeWidth={1.5} />
        </motion.div>
        <motion.div
          animate={{ y: [0, -18, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-40 left-12 text-[#2E7D5B]"
        >
          <HeartPulse size={34} strokeWidth={1.5} />
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-52 right-8 text-[#0B2545]"
        >
          <Activity size={32} strokeWidth={1.5} />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-4 text-[#2E7D5B]"
        >
          <Shield size={28} strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* Top Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="pt-6 z-10 flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8F3ED] border border-[#cde4d6]"
      >
        <Sparkles size={16} className="text-[#2E7D5B]" />
        <span className="text-xs font-semibold tracking-wide text-[#2E7D5B] uppercase">
          Clinical Guidance & Medication Safety
        </span>
      </motion.div>

      {/* Center Character Animation */}
      <div className="flex-1 flex flex-col items-center justify-center my-auto z-10 max-w-sm w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center"
        >
          {/* Subtle Glow Ring */}
          <motion.div
            animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#E8F3ED] to-[#EAF0F7] blur-lg"
          />

          {/* Doctor Character Container with Floating & Breathing Gesture */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white p-2 flex items-center justify-center"
          >
            <motion.img
              src={doctorImage}
              alt="Pharmacist Doctor"
              referrerPolicy="no-referrer"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1 }}
              className="w-full h-full object-cover rounded-full"
            />
            {/* Friendly Welcoming Badge */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5, type: "spring" }}
              className="absolute bottom-2 bg-[#2E7D5B] text-white text-[11px] font-bold px-3 py-0.5 rounded-full shadow-md flex items-center gap-1 border-2 border-white"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
              PharmNav AI
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Headings & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center mt-8 px-4"
        >
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight leading-tight uppercase font-sans">
            GET YOUR COUNSULTIONS DONE
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#1E3A5F] font-medium max-w-xs mx-auto">
            AI-powered pharmacist-guided healthcare navigation
          </p>
        </motion.div>
      </div>

      {/* Bottom Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="w-full max-w-sm pb-6 z-10 flex flex-col items-center gap-3"
      >
        <button
          id="btn-splash-get-started"
          onClick={onGetStarted}
          className="w-full py-4 px-6 rounded-full bg-[#2E7D5B] hover:bg-[#236348] text-white font-bold text-base tracking-wide shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group active:scale-[0.98]"
        >
          <span>GET STARTED</span>
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </button>

        <p className="text-[11px] text-gray-500 text-center font-normal">
          Designed for medication safety & clinical navigation • Not a doctor replacement
        </p>
      </motion.div>
    </div>
  );
};
