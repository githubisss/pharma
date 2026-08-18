import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Mic,
  MicOff,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Activity,
  FileText
} from 'lucide-react';
import doctorImage from '../assets/images/pharmacist_doctor_1787063625965.jpg';
import { ChatMessage, PatientHistory, AssessmentResult } from '../types';

interface ConsultationChatProps {
  onCompleteAssessment: (assessment: AssessmentResult) => void;
  onOpenEmergency: () => void;
  patientHistory: Partial<PatientHistory>;
}

const STEP_LABELS = [
  '1. Symptoms',
  '2. Duration',
  '3. Severity',
  '4. Profile',
  '5. Allergies & Meds',
  '6. Review'
];

export const ConsultationChat: React.FC<ConsultationChatProps> = ({
  onCompleteAssessment,
  onOpenEmergency,
  patientHistory
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: "Hi! I'm here to help you understand your symptoms and guide you toward the safest next step.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      stepIndex: 1,
      options: [
        'Fever & sore throat',
        'Cough & congestion',
        'Stomach pain & nausea',
        'Headache & body pain'
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeRedFlag, setActiveRedFlag] = useState<string | null>(null);

  // Collected structured data
  const [collectedSymptoms, setCollectedSymptoms] = useState<string[]>([]);
  const [collectedDuration, setCollectedDuration] = useState<string>('');
  const [collectedSeverity, setCollectedSeverity] = useState<string>('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Voice Input Setup via Web Speech API
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert("Voice speech recognition is not supported in this browser. Please type your answer.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error("Voice start error:", err);
      }
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    // Track user input in step state
    if (currentStep === 1) {
      setCollectedSymptoms(prev => [...prev, text]);
    } else if (currentStep === 2) {
      setCollectedDuration(text);
    } else if (currentStep === 3) {
      setCollectedSeverity(text);
    }

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      stepIndex: currentStep
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const nextStep = Math.min(currentStep + 1, 6);
      setCurrentStep(nextStep);

      const response = await fetch('/api/consultation/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          currentStep: nextStep,
          patientHistory,
          userMessage: text
        })
      });

      if (!response.ok) throw new Error("Failed to communicate with consultation API");
      const data = await response.json();

      if (data.isRedFlag) {
        setActiveRedFlag(data.redFlagDetails || "Urgent warning signs detected");
      }

      let nextOptions = data.options || [];
      if (nextStep === 2 && nextOptions.length === 0) {
        nextOptions = ['Started today', '2 to 3 days ago', 'About a week ago', 'Sudden onset'];
      } else if (nextStep === 3 && nextOptions.length === 0) {
        nextOptions = ['Mild, manageable', 'Moderate, affecting daily work', 'Severe discomfort', 'Getting progressively worse'];
      } else if (nextStep === 4 && nextOptions.length === 0) {
        nextOptions = ['No chronic conditions', 'Have hypertension', 'Have asthma', 'Have diabetes'];
      } else if (nextStep === 5 && nextOptions.length === 0) {
        nextOptions = ['No known drug allergies', 'Penicillin allergy', 'Taking daily vitamins only', 'Taking prescription blood pressure meds'];
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        stepIndex: nextStep,
        options: nextOptions,
        isRedFlag: data.isRedFlag,
        redFlagDetails: data.redFlagDetails,
        uncertaintyNote: "Symptoms may have several causes. Confirmatory testing may be needed before determining cause."
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      // Fallback
      setMessages(prev => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'assistant',
          text: "I understand what you are experiencing. To help determine the safest next step, are your symptoms getting better, worse, or staying the same?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          stepIndex: currentStep,
          options: ['Getting better', 'Staying the same', 'Getting worse']
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateFinalAssessment = async () => {
    setIsLoading(true);
    try {
      const summaryText = messages.map(m => `${m.sender}: ${m.text}`).join(' ');
      const res = await fetch('/api/consultation/assess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: collectedSymptoms.length > 0 ? collectedSymptoms : ['General malaise & discomfort'],
          duration: collectedDuration || '2-3 days',
          severity: collectedSeverity || 'Moderate',
          patientHistory,
          conversationSummary: summaryText
        })
      });

      if (!res.ok) throw new Error("Assessment generation failed");
      const assessment: AssessmentResult = await res.json();
      onCompleteAssessment(assessment);
    } catch (err) {
      console.error("Assessment error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F8F7F2] max-w-md mx-auto relative overflow-hidden">
      {/* Header with Doctor Mascot & Progress Step */}
      <div className="bg-white px-4 py-3 border-b border-[#EAF0F7] shadow-xs z-20 shrink-0">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#2E7D5B] bg-[#E8F3ED]">
              <img
                src={doctorImage}
                alt="Pharmacist Doctor Avatar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-extrabold text-[#0B2545] text-sm leading-tight flex items-center gap-1.5">
                <span>AI Pharmacist Assistant</span>
                <span className="w-2 h-2 rounded-full bg-[#2E7D5B]"></span>
              </h2>
              <p className="text-[11px] text-gray-500 font-medium">
                Structured Health & Safety Guidance
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-[#2E7D5B] bg-[#E8F3ED] px-2.5 py-1 rounded-full border border-[#cde4d6]">
              Assessment {currentStep} of 6
            </span>
          </div>
        </div>

        {/* Visual Progress Step Tracker */}
        <div className="w-full grid grid-cols-6 gap-1">
          {STEP_LABELS.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx + 1 <= currentStep ? 'bg-[#2E7D5B]' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Real-Time Red Flag Alert Banner if Triggered */}
      {activeRedFlag && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-2.5 flex items-start gap-2 text-red-800 text-xs shrink-0 animate-fadeIn">
          <AlertTriangle size={18} className="text-red-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-bold">Clinical Red Flag Detected:</span> {activeRedFlag}
          </div>
          <button
            id="btn-chat-emergency-view"
            onClick={onOpenEmergency}
            className="text-[11px] font-bold bg-red-600 text-white px-2 py-1 rounded-lg shrink-0"
          >
            Seek Care
          </button>
        </div>
      )}

      {/* Chat Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
            >
              <div className="flex items-end gap-2 max-w-[86%]">
                {!isUser && (
                  <div className="w-7 h-7 rounded-full overflow-hidden bg-[#E8F3ED] shrink-0 border border-[#cde4d6]">
                    <img
                      src={doctorImage}
                      alt="AI"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                    isUser
                      ? 'bg-[#2E7D5B] text-white rounded-br-xs'
                      : msg.isRedFlag
                      ? 'bg-red-50 border border-red-200 text-red-900 rounded-bl-xs'
                      : 'bg-white border border-[#EAF0F7] text-[#0B2545] rounded-bl-xs'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Non-Diagnostic Uncertainty Notice */}
                  {!isUser && msg.uncertaintyNote && (
                    <div className="mt-2 pt-2 border-t border-gray-100 text-[10px] text-gray-500 italic flex items-center gap-1">
                      <Sparkles size={11} className="text-[#2E7D5B]" />
                      <span>{msg.uncertaintyNote}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Timestamp */}
              <span className="text-[10px] text-gray-400 px-2">
                {msg.timestamp}
              </span>

              {/* Quick Interactive Response Chips */}
              {!isUser && msg.options && msg.options.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1 pl-9 max-w-[95%]">
                  {msg.options.map((opt, i) => (
                    <button
                      key={i}
                      id={`chat-option-${msg.id}-${i}`}
                      onClick={() => handleSendMessage(opt)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#EAF0F7] hover:bg-[#d8e6f5] text-[#0B2545] border border-[#D3E0EE] transition-all active:scale-95 text-left"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-gray-500 pl-2">
            <div className="w-6 h-6 rounded-full overflow-hidden bg-[#E8F3ED]">
              <img src={doctorImage} alt="AI typing" className="w-full h-full object-cover" />
            </div>
            <div className="p-3 bg-white rounded-2xl border border-gray-100 flex items-center gap-1.5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#2E7D5B] animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-[#2E7D5B] animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-[#2E7D5B] animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[11px] font-medium text-gray-500 ml-1">Analyzing safety & symptoms...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Transition to Results Button when Assessment reaches Review Step */}
      {currentStep >= 5 && (
        <div className="px-4 py-2 bg-[#E8F3ED] border-t border-[#cde4d6] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-[#2E7D5B] font-bold">
            <ShieldCheck size={16} />
            <span>Symptom assessment complete</span>
          </div>
          <button
            id="btn-view-full-assessment-results"
            onClick={handleGenerateFinalAssessment}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#2E7D5B] text-white flex items-center gap-1 hover:bg-[#24664a] shadow-sm transition-all active:scale-95"
          >
            <span>View Results & Guidance</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Input Bar with Text, Voice Input & Send */}
      <div className="bg-white p-3 border-t border-[#EAF0F7] shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          {/* Voice Input Button */}
          <button
            type="button"
            id="btn-chat-voice-input"
            onClick={toggleVoiceInput}
            className={`p-2.5 rounded-xl transition-colors ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-[#F8F7F2] text-gray-600 hover:text-[#2E7D5B] border border-gray-200'
            }`}
            title={isListening ? "Listening... click to stop" : "Voice input"}
          >
            {isListening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>

          {/* Text Input Field */}
          <input
            type="text"
            id="input-consultation-chat"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isListening ? "Listening to your voice..." : "Type your answer..."}
            className="flex-1 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-gray-200 text-[#0B2545] placeholder-gray-400 focus:outline-none focus:border-[#2E7D5B]"
          />

          {/* Send Button */}
          <button
            type="submit"
            id="btn-chat-send"
            disabled={!input.trim() || isLoading}
            className="p-2.5 rounded-xl bg-[#2E7D5B] text-white disabled:opacity-40 hover:bg-[#236348] transition-colors shadow-xs"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};
