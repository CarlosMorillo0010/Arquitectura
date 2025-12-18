
import React, { useState } from 'react';
import { generatePersonalizedHomeProfile } from '../services/geminiService';

const InteractiveQuiz: React.FC = () => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const questions = [
    {
      id: 1,
      text: "Is this your first journey into homeownership?",
      description: "We tailor our recommendations based on your experience level.",
      options: [
        { label: "Yes, it's my first", icon: "🌱" },
        { label: "No, I've bought before", icon: "🏠" }
      ]
    },
    {
      id: 2,
      text: "Which architectural philosophy resonates with you?",
      description: "Our collections are inspired by global design movements.",
      options: [
        { label: "Minimalist Modern", icon: "◻️" },
        { label: "Classic Traditional", icon: "🏛️" },
        { label: "Industrial Loft", icon: "🧱" },
        { label: "Sustainable Eco", icon: "🍃" }
      ]
    },
    {
      id: 3,
      text: "Which space defines your lifestyle?",
      description: "We prioritize the heart of your future home.",
      options: [
        { label: "Gourmet Kitchen", icon: "🍳" },
        { label: "Spacious Living Room", icon: "🛋️" },
        { label: "Home Office", icon: "💻" },
        { label: "Outdoor Oasis", icon: "☀️" }
      ]
    }
  ];

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      handleFinish(newAnswers);
    }
  };

  const handleFinish = async (finalAnswers: string[]) => {
    setLoading(true);
    const profile = await generatePersonalizedHomeProfile(finalAnswers);
    setResult(profile);
    setLoading(false);
    setStep(questions.length + 1);
  };

  const reset = () => {
    setStep(1);
    setAnswers([]);
    setResult(null);
  };

  const progress = (step / questions.length) * 100;

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="max-w-5xl mx-auto px-6 relative">
        <div className="bg-white rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden min-h-[600px] flex flex-col">
          
          {step <= questions.length && !loading && (
            <>
              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-slate-100">
                <div 
                  className="h-full bg-blue-600 transition-all duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <div className="p-8 md:p-16 flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full">
                <div className="mb-12">
                  <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em] mb-4 block">
                    Step {step} of {questions.length}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                    {questions[step - 1].text}
                  </h2>
                  <p className="text-slate-500 text-lg">
                    {questions[step - 1].description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {questions[step - 1].options.map((option) => (
                    <button
                      key={option.label}
                      onClick={() => handleAnswer(option.label)}
                      className="group p-6 text-left border-2 border-slate-100 rounded-2xl hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-300 flex items-center gap-4 active:scale-[0.98]"
                    >
                      <div className="w-12 h-12 bg-slate-50 group-hover:bg-white rounded-xl flex items-center justify-center text-2xl transition-colors shadow-sm">
                        {option.icon}
                      </div>
                      <span className="text-lg font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {loading && (
            <div className="flex-1 flex flex-col items-center justify-center p-16 animate-in fade-in duration-500">
              <div className="relative mb-10">
                <div className="w-20 h-20 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 bg-blue-600 rounded-full animate-pulse opacity-20"></div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Curating your experience</h3>
              <p className="text-slate-500 italic max-w-sm text-center">
                Our AI is matching your preferences with our signature architectural collections...
              </p>
            </div>
          )}

          {step > questions.length && result && !loading && (
            <div className="flex-1 flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="w-full md:w-5/12 bg-slate-900 p-12 md:p-16 flex flex-col justify-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                </div>
                
                <span className="text-blue-400 text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Personalized Result</span>
                <h2 className="text-4xl font-bold mb-6 leading-tight">The {result.style} Vision</h2>
                <p className="text-slate-400 text-lg leading-relaxed italic">
                  "{result.summary}"
                </p>
              </div>

              <div className="w-full md:w-7/12 p-12 md:p-16 flex flex-col justify-center">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-8 border-b border-slate-100 pb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Must-Have Signature Features
                </h3>
                
                <div className="space-y-6 mb-12">
                  {result.features.map((f: string, i: number) => (
                    <div key={i} className="flex items-start gap-4 group">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        0{i + 1}
                      </div>
                      <p className="text-slate-700 font-medium text-lg leading-tight pt-1">
                        {f}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-[0.98]">
                    Explore Collection
                  </button>
                  <button 
                    onClick={reset} 
                    className="flex-1 border-2 border-slate-100 text-slate-500 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all active:scale-[0.98]"
                  >
                    Start Over
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Floating background caption */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
            Powered by ArchiLux Design Intelligence
          </p>
        </div>
      </div>
    </section>
  );
};

export default InteractiveQuiz;
