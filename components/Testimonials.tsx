
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Karyn C.",
      location: "Chula Vista, CA",
      quote: "I moved into my new home BEFORE I anticipated and it was everything I could have imagined.",
      verified: true
    },
    {
      name: "Carla S.",
      location: "Las Vegas, NV",
      quote: "Their 'everything's included' program simplified the buying process and our home was move-in ready.",
      verified: true
    },
    {
      name: "Joe G.",
      location: "Tomball, TX",
      quote: "From our first experience with the sales consultant to our closing day, we were cared for.",
      verified: true
    },
    {
      name: "Alicia S.",
      location: "Lakeville, MN",
      quote: "We are so pleased and grateful to be living in such an inviting community. Best decision ever!",
      verified: true
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-16">Why choose ArchiLux?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="text-blue-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14H17.017C15.3601 14 14.017 12.6569 14.017 11V8H20.017V14H22.017V21H14.017ZM2.01697 21V14H4.01697V8H10.017V11C10.017 12.6569 8.67382 14 7.01697 14H5.01697V16H8.01697C9.12154 16 10.017 16.8954 10.017 18V21H2.01697Z" /></svg>
                </div>
                <p className="text-slate-600 mb-6 italic">"{rev.quote}"</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{rev.name} | {rev.location}</h4>
                {rev.verified && (
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 uppercase font-bold tracking-tighter">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><polyline points="20 6 9 17 4 12"/></svg>
                    Verified Homeowner
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
