
import React from 'react';
import Navbar from './components/Navbar';
import InteractiveQuiz from './components/InteractiveQuiz';
import FeatureGallery from './components/FeatureGallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import AIConsultant from './components/AIConsultant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative pt-40 pb-20 md:pt-60 md:pb-40 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -z-10 hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="max-w-xl animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] text-blue-600 uppercase border border-blue-200 rounded-full bg-blue-50">
              Defining Modern Living
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight">
              We make <span className="text-blue-600">homebuying</span> simple.
            </h1>
            <ul className="space-y-4 mb-10 text-slate-600 font-medium">
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                Smart home technology included
              </li>
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                Energy-conscious features
              </li>
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                Modern interiors & exteriors
              </li>
              <li className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                Hassle-free closing process
              </li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <button className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/20">
                BROWSE HOMES
              </button>
              <button className="border-2 border-slate-200 text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-slate-50 transition-all active:scale-95">
                VIEW GALLERIES
              </button>
            </div>
          </div>
          <div className="relative group animate-in fade-in slide-in-from-right duration-1000">
            <div className="absolute -inset-4 bg-blue-600/5 rounded-[2.5rem] group-hover:bg-blue-600/10 transition-colors"></div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" 
                alt="Luxury Modern Architecture" 
                className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            {/* Overlay badge for premium feel */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                </div>
                <div>
                  <p className="text-slate-900 font-bold">Award Winning</p>
                  <p className="text-slate-400 text-xs">Best Modern Design 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Quiz Section */}
      <InteractiveQuiz />

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Something for everyone</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">We build new homes designed to cater to all lifestyles and for all stages of life, focusing on sleek minimalism and functional beauty.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: "1", name: "Glass Pavilion Series", price: "720,000", img: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=800" },
              { id: "2", name: "Concrete Minimalist", price: "890,000", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" },
              { id: "3", name: "Urban Loft Collective", price: "540,000", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800" }
            ].map(item => (
              <div key={item.id} className="group cursor-pointer">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-6 shadow-lg relative">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={item.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity"></div>
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-900 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">New Release</span>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{item.name}</h4>
                <p className="text-slate-400 text-sm font-medium">Starting from ${item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Gallery */}
      <FeatureGallery />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-16 overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] -mr-64 -mt-64"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>
            
            <div className="relative z-10 max-w-lg text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight tracking-tight">Find a home you'll love</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">Whether your next home is across town or across country, we'll help you find a home that will make every day as exciting as the day you buy it.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-slate-100 transition-all active:scale-95 shadow-lg">
                  FIND YOURS
                </button>
                <button className="bg-slate-800 text-white border border-slate-700 px-10 py-4 rounded-full font-bold hover:bg-slate-700 transition-all active:scale-95">
                  TALK TO SALES
                </button>
              </div>
            </div>
            
            <div className="relative z-10 w-full lg:w-1/2 group">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Living Space" 
                className="relative rounded-[2rem] shadow-2xl w-full h-auto" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />

      {/* AI Assistant */}
      <AIConsultant />

      {/* Footer */}
      <footer className="bg-slate-50 py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-slate-900 flex items-center justify-center rounded-sm">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">ARCHILUX</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Building the future of modern living with elegance, sustainability, and technological innovation. Founded on the principles of minimalist beauty.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h5 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">About</h5>
                <ul className="space-y-4 text-slate-500 text-sm font-medium">
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Our History</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Investors</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Newsroom</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Resources</h5>
                <ul className="space-y-4 text-slate-500 text-sm font-medium">
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Mortgage Calculator</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Homebuying Guide</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Warranty</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Contact Us</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Connect</h5>
                <ul className="space-y-4 text-slate-500 text-sm font-medium">
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">YouTube</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <div className="flex items-center gap-6">
              <span>© 2025 ArchiLux Homes</span>
              <a href="#" className="hover:text-slate-600">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600">Terms of Use</a>
            </div>
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
              Equal Housing Opportunity
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
