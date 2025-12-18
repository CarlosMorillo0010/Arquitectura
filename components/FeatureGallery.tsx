
import React, { useState } from 'react';

const FeatureGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Kitchen');

  const tabs = [
    { id: 'Kitchen', title: 'Gourmet Kitchen', image: 'https://picsum.photos/id/42/1200/800', desc: 'Sleek appliances and decor for a superb dining experience.' },
    { id: 'Living', title: 'Modern Living', image: 'https://picsum.photos/id/20/1200/800', desc: 'Open-concept spaces designed for light and connection.' },
    { id: 'Outdoor', title: 'Outdoor Oasis', image: 'https://picsum.photos/id/10/1200/800', desc: 'Extended living areas that blend nature with comfort.' },
    { id: 'Master', title: 'Master Retreat', image: 'https://picsum.photos/id/50/1200/800', desc: 'Your private sanctuary of peace and modern luxury.' }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything you need in a home</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">See what we've included in our homes to make your homebuying experience as simple as it can be.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12 border-b border-slate-100">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-6 text-sm font-semibold tracking-wider uppercase transition-all relative ${
                activeTab === tab.id ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab.title}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900"></div>
              )}
            </button>
          ))}
        </div>

        <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl bg-slate-100">
          {tabs.map(tab => (
            <div
              key={tab.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                activeTab === tab.id ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img src={tab.image} alt={tab.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white max-w-lg">
                <h3 className="text-3xl font-bold mb-2">{tab.title}</h3>
                <p className="text-slate-200">{tab.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGallery;
