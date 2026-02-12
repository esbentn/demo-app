'use client';

import { useState, useEffect } from 'react';

const quotes = [
  { text: "The cosmos is within us. We are made of star-stuff.", author: "Carl Sagan" },
  { text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan" },
  { text: "The universe is under no obligation to make sense to you.", author: "Neil deGrasse Tyson" },
  { text: "We are all connected; To each other, biologically. To the earth, chemically. To the rest of the universe atomically.", author: "Neil deGrasse Tyson" },
  { text: "The important thing is not to stop questioning.", author: "Albert Einstein" },
  { text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein" },
  { text: "For small creatures such as we the vastness is bearable only through love.", author: "Carl Sagan" },
  { text: "Look up at the stars and not down at your feet.", author: "Stephen Hawking" },
  { text: "We are just an advanced breed of monkeys on a minor planet of a very average star.", author: "Stephen Hawking" },
  { text: "The nitrogen in our DNA, the calcium in our teeth, the iron in our blood, were made in the interiors of collapsing stars.", author: "Carl Sagan" },
];

function Star({ style }: { style: React.CSSProperties }) {
  return (
    <div 
      className="absolute rounded-full bg-white animate-twinkle"
      style={style}
    />
  );
}

function ShootingStar() {
  const [style, setStyle] = useState<React.CSSProperties>({});
  
  useEffect(() => {
    const animate = () => {
      setStyle({
        top: `${Math.random() * 50}%`,
        left: `${Math.random() * 100}%`,
        animation: 'shooting 1s linear forwards',
      });
      setTimeout(() => setStyle({}), 1000);
    };
    
    const interval = setInterval(animate, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, []);
  
  if (!style.top) return null;
  
  return (
    <div 
      className="absolute w-1 h-1 bg-white rounded-full"
      style={{
        ...style,
        boxShadow: '0 0 6px 2px rgba(255, 255, 255, 0.8), -30px 0 20px 2px rgba(255, 255, 255, 0.4)',
      }}
    />
  );
}

export default function Home() {
  const [quote, setQuote] = useState(quotes[0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [stars, setStars] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    // Generate stars on client side only
    const newStars = Array.from({ length: 100 }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 3 + 1}px`,
      height: `${Math.random() * 3 + 1}px`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${Math.random() * 2 + 1}s`,
    }));
    setStars(newStars);
  }, []);

  const getNewQuote = () => {
    setIsAnimating(true);
    setTimeout(() => {
      let newQuote;
      do {
        newQuote = quotes[Math.floor(Math.random() * quotes.length)];
      } while (newQuote === quote);
      setQuote(newQuote);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 overflow-hidden flex items-center justify-center p-4">
      {/* Stars */}
      {stars.map((style, i) => (
        <Star key={i} style={style} />
      ))}
      
      {/* Shooting stars */}
      <ShootingStar />
      <ShootingStar />
      
      {/* Nebula effect */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent" 
           style={{ backgroundPosition: '30% 40%', backgroundSize: '50% 50%' }} />
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-transparent to-transparent" 
           style={{ backgroundPosition: '70% 60%', backgroundSize: '60% 60%' }} />
      
      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            ✨ Cosmic Quotes ✨
          </h1>
          <p className="text-slate-400 text-sm">Wisdom from the stars</p>
        </div>
        
        <div 
          className={`bg-slate-900/50 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-slate-700/50 shadow-2xl transition-all duration-300 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
        >
          <blockquote className="text-xl md:text-2xl text-slate-100 leading-relaxed mb-6 font-light">
            "{quote.text}"
          </blockquote>
          <cite className="text-purple-400 text-lg block text-right">
            — {quote.author}
          </cite>
        </div>
        
        <div className="flex justify-center mt-8">
          <button
            onClick={getNewQuote}
            className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>🚀</span>
              <span>New Quote</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
        
        <p className="text-center text-slate-500 text-sm mt-8">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </main>
  );
}
