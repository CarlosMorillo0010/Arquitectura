
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "Where does ArchiLux build new homes?", a: "We build across 24 states and over 400 communities, focusing on high-growth areas with excellent infrastructure and amenities." },
    { q: "Does ArchiLux have any future communities planned for my area?", a: "We constantly scout new locations. Sign up for our newsletter to receive priority updates on upcoming developments in your zip code." },
    { q: "Do I need a real estate agent to purchase a new home?", a: "While not required, we welcome collaboration with agents. Our dedicated sales consultants are also available to guide you through every step of the process." },
    { q: "Do you have rental properties available?", a: "Yes, our ArchiLux Living division specializes in luxury rental communities in select metropolitan areas." }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-slate-700">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex justify-between items-center text-left hover:text-blue-400 transition-colors"
              >
                <span className="text-lg font-medium">{faq.q}</span>
                <span className="text-2xl">{openIndex === i ? '-' : '+'}</span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                <p className="text-slate-400 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
