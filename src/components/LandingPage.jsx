import { useState, useEffect } from 'react';

const WORDS = ["AES-256", "RSA-2048", "DES", "ChaCha20"];

export default function LandingPage({ onStart, onViewTools }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeWord = WORDS[currentWordIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeWord.substring(0, currentText.length + 1));
      }, 80);
    }

    if (!isDeleting && currentText === activeWord) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % WORDS.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  const features = [
    {
      icon: "🔒",
      title: "AES-256 Encryption",
      badge: "RECOMMENDED",
      badgeClass: "text-cyan bg-cyan/10 border-cyan/20",
      desc: "Advanced Encryption Standard with a 256-bit key. Robust, secure, and widely adopted for protecting modern data."
    },
    {
      icon: "🔑",
      title: "RSA Key Exchange",
      badge: "ASYMMETRIC",
      badgeClass: "text-violet bg-violet/10 border-violet/20",
      desc: "Asymmetric public-private key cryptosystem. Ideal for secure identity exchange and signatures."
    },
    {
      icon: "🛡️",
      title: "DES (Legacy)",
      badge: "LEGACY",
      badgeClass: "text-amber bg-amber/10 border-amber/20",
      desc: "Data Encryption Standard. Standardized in 1977, now considered cryptographically broken and used for educational study only."
    },
    {
      icon: "🔍",
      title: "Password Analyzer",
      badge: "TOOL",
      badgeClass: "text-green bg-green/10 border-green/20",
      desc: "Instantly analyze password strength, estimate brute-force cracking times, and determine mathematical entropy."
    },
    {
      icon: "🖼️",
      title: "Image Encryption",
      badge: "BETA",
      badgeClass: "text-violet bg-violet/10 border-violet/20",
      desc: "Process image files directly in the browser, encrypting binary pixels into secure base64-encrypted text blocks."
    },
    {
      icon: "📊",
      title: "Hash Generator",
      badge: "TOOL",
      badgeClass: "text-cyan bg-cyan/10 border-cyan/20",
      desc: "Produce secure, unidirectional message digests using standard algorithms including MD5, SHA-1, and SHA-256."
    }
  ];

  return (
    <div className="w-full flex flex-col items-center animate-fade-up">
      {/* HERO SECTION */}
      <section className="min-h-[calc(100vh-60px)] flex flex-col justify-center items-center text-center px-6 max-w-5xl mx-auto py-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet/30 bg-violet/5 text-violet text-[11px] font-bold tracking-[0.12em] uppercase mb-8 select-none">
          ⚡ OPEN SOURCE · ZERO BACKEND · PRIVACY FIRST
        </div>

        <h1 
          className="font-extrabold text-textPrimary tracking-tight font-syne mb-6"
          style={{
            fontSize: 'clamp(38px, 7vw, 80px)',
            letterSpacing: '-0.04em',
            lineHeight: '1.05'
          }}
        >
          Encrypt anything with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet to-cyan typewriter-cursor">
            {currentText}
          </span>
        </h1>

        <p className="text-textSecondary text-[15px] leading-[1.7] font-inter max-w-2xl mb-10">
          SecureEncrypt is a client-side cryptographic engine. Protect your sensitive communications, credentials, and files. 100% local, 100% private.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
          <button 
            onClick={onStart}
            className="px-8 py-4 bg-violet hover:bg-[#8B5CF6] text-textPrimary font-semibold rounded-lg primary-btn-glow cursor-pointer text-[15px] font-inter"
          >
            Start Encrypting →
          </button>
          <button 
            onClick={onViewTools}
            className="px-8 py-4 border border-violet/50 hover:bg-violet/10 text-textPrimary font-semibold rounded-lg transition-all duration-200 cursor-pointer text-[15px] font-inter"
          >
            Explore Tools
          </button>
        </div>

        {/* Stats Row */}
        <div className="w-full max-w-4xl bg-surface border border-border rounded-xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 divide-y-2 md:divide-y-0 md:divide-x-2 divide-border/45 select-none">
          <div className="flex flex-col items-center justify-center p-2">
            <span className="text-2xl md:text-3xl font-extrabold text-cyan font-syne">256-bit</span>
            <span className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase mt-1">Max Key</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 pt-6 md:pt-2">
            <span className="text-2xl md:text-3xl font-extrabold text-violet font-syne">3</span>
            <span className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase mt-1">Algorithms</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 pt-6 md:pt-2">
            <span className="text-2xl md:text-3xl font-extrabold text-green font-syne">100%</span>
            <span className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase mt-1">Local</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 pt-6 md:pt-2">
            <span className="text-2xl md:text-3xl font-extrabold text-amber font-syne">0</span>
            <span className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase mt-1">Stored</span>
          </div>
        </div>
      </section>

      {/* CAPABILITIES SECTION */}
      <section className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <div className="text-center mb-16">
          <span className="text-cyan font-bold text-[11px] tracking-[0.12em] uppercase block mb-3">
            CAPABILITIES
          </span>
          <h2 
            className="font-extrabold text-textPrimary tracking-tight font-syne"
            style={{
              fontSize: 'clamp(26px, 4vw, 44px)',
              letterSpacing: '-0.03em'
            }}
          >
            Everything you need to learn cryptography
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <div 
              key={idx}
              className="bg-surface border border-border rounded-xl p-6 feature-card-redesign flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-3xl filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">{item.icon}</span>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono tracking-[0.1em] font-bold border ${item.badgeClass}`}>
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-[17px] font-bold text-textPrimary font-syne mb-2">
                  {item.title}
                </h3>
                <p className="text-textSecondary text-[15px] leading-[1.7] font-inter">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="w-full max-w-5xl mx-auto px-6 pb-24">
        <div className="relative p-[1px] rounded-2xl bg-gradient-to-r from-violet to-cyan shadow-2xl">
          <div className="bg-surface rounded-xl p-8 md:p-12 text-center flex flex-col items-center">
            <h2 
              className="font-extrabold text-textPrimary font-syne tracking-tight mb-4"
              style={{
                fontSize: 'clamp(26px, 4vw, 44px)',
                letterSpacing: '-0.03em'
              }}
            >
              Ready to encrypt your first message?
            </h2>
            <p className="text-textSecondary max-w-xl text-[15px] leading-[1.7] mb-8 font-inter">
              No account needed. No data leaves your browser. 100% local. Your privacy is protected by mathematics.
            </p>
            <button 
              onClick={onStart}
              className="px-8 py-4 bg-violet hover:bg-[#8B5CF6] text-textPrimary font-semibold rounded-lg primary-btn-glow cursor-pointer text-[15px] font-inter"
            >
              Start Encrypting
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
