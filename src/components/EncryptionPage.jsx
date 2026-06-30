import { useState, useEffect } from 'react';

const ALGORITHMS = [
  {
    id: 'aes',
    name: 'AES-256',
    keySize: '256-bit',
    desc: 'Advanced Encryption Standard. High speed, military-grade security. Recommended for symmetric encryption.',
    badge: 'RECOMMENDED',
    colorClass: 'text-cyan',
    borderClass: 'border-cyan/30',
    bgClass: 'bg-cyan/5',
    accentColor: '#06B6D4',
    bgGlow: 'shadow-[0_0_15px_rgba(6,182,212,0.1)]',
    topBar: 'bg-cyan',
    gradient: 'from-cyan-500 to-blue-600',
    keyLabel: 'SECRET SYMMETRIC KEY'
  },
  {
    id: 'des',
    name: 'DES',
    keySize: '56-bit',
    desc: 'Data Encryption Standard. Deprecated legacy block cipher. Susceptible to brute-force attacks.',
    badge: 'LEGACY',
    colorClass: 'text-amber',
    borderClass: 'border-amber/30',
    bgClass: 'bg-amber/5',
    accentColor: '#F59E0B',
    bgGlow: 'shadow-[0_0_15px_rgba(245,158,11,0.1)]',
    topBar: 'bg-amber',
    gradient: 'from-amber-500 to-orange-600',
    keyLabel: 'SECRET KEY (8 CHARS)'
  },
  {
    id: 'rsa',
    name: 'RSA-2048',
    keySize: '2048-bit',
    desc: 'Rivest-Shamir-Adleman asymmetric cryptosystem. Standard for secure key distribution and identity verification.',
    badge: 'ASYMMETRIC',
    colorClass: 'text-violet',
    borderClass: 'border-violet/30',
    bgClass: 'bg-violet/5',
    accentColor: '#7C3AED',
    bgGlow: 'shadow-[0_0_15px_rgba(124,58,237,0.1)]',
    topBar: 'bg-violet',
    gradient: 'from-violet-600 to-purple-800',
    keyLabel: 'RSA KEY'
  }
];

const MOCK_RSA_PUBLIC = `-----BEGIN RSA PUBLIC KEY-----
MIIBCgKCAQEAv62n1lQO3H2B4bOqO8gL/aYJkMhP3U/H1CsdL/5c
pWzS+4Rk2f9Jz/kY6D8X1r5eC4J5n+9Xm8yM1QpM8Z0q8zPz4C1r
U2P2H9D1m2Q8u1zQ5yH2mP1s6qYtU9X2eL3c6Z2D1qU2yC8x6D8e
R2P9M2K8tU1s6qZ9K2Q8v1zQ5yH2mP1s6qYtU9X2eL3c6Z2D1qU2
-----END RSA PUBLIC KEY-----`;

const MOCK_RSA_PRIVATE = `-----BEGIN RSA PRIVATE KEY-----
MIIEowIBAAKCAQEAv62n1lQO3H2B4bOqO8gL/aYJkMhP3U/H1Csd
k8yM1QpM8Z0q8zPz4C1rU2P2H9D1m2Q8u1zQ5yH2mP1s6qYtU9X2
MIIBCgKCAQEAv62n1lQO3H2B4bOqO8gL/aYJkMhP3U/H1CsdL/5c
pWzS+4Rk2f9Jz/kY6D8X1r5eC4J5n+9Xm8yM1QpM8Z0q8zPz4C1r
-----END RSA PRIVATE KEY-----`;

export default function EncryptionPage({ onAlgorithmChange }) {
  const [selectedAlgo, setSelectedAlgo] = useState(ALGORITHMS[0]);
  const [mode, setMode] = useState('encrypt');
  const [keyText, setKeyText] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (onAlgorithmChange) {
      onAlgorithmChange(selectedAlgo.id);
    }
  }, [selectedAlgo, onAlgorithmChange]);

  const handleAlgoSelect = (algo) => {
    setSelectedAlgo(algo);
    setKeyText('');
    setInputText('');
    setOutputText('');
  };

  const handleModeSelect = (newMode) => {
    setMode(newMode);
    setKeyText('');
    setInputText('');
    setOutputText('');
  };

  const handleGenerateKey = () => {
    if (selectedAlgo.id === 'aes') {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
      let result = '';
      for (let i = 0; i < 32; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setKeyText(result);
    } else if (selectedAlgo.id === 'des') {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let result = '';
      for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setKeyText(result);
    } else {
      setKeyText(mode === 'encrypt' ? MOCK_RSA_PUBLIC : MOCK_RSA_PRIVATE);
    }
  };

  const getStrengthData = () => {
    if (!keyText) return { score: 0, label: "None", color: "bg-textDim" };
    if (selectedAlgo.id === 'rsa') {
      return { score: 4, label: "Strong", color: "bg-green" };
    }
    
    let score = 0;
    if (keyText.length >= 8) score++;
    if (keyText.length >= 16) score++;
    if (/[A-Z]/.test(keyText) && /[a-z]/.test(keyText)) score++;
    if (/[0-9]/.test(keyText) && /[^A-Za-z0-9]/.test(keyText)) score++;

    if (score <= 1) return { score: 1, label: "Weak", color: "bg-red-500" };
    if (score === 2) return { score: 2, label: "Fair", color: "bg-amber" };
    if (score === 3) return { score: 3, label: "Good", color: "bg-cyan" };
    return { score: 4, label: "Strong", color: "bg-green" };
  };

  const strength = getStrengthData();

  const handleExecute = () => {
    if (!inputText || !keyText) return;
    setIsProcessing(true);
    setOutputText('');

    setTimeout(() => {
      setIsProcessing(false);
      const cleanAlgo = selectedAlgo.name;
      
      if (mode === 'encrypt') {
        try {
          const rawData = `SECURECRYPT|||${inputText}|||${keyText.substring(0, 20)}|||${Date.now()}`;
          const base64 = btoa(unescape(encodeURIComponent(rawData)));
          const chunks = [];
          for (let i = 0; i < base64.length; i += 48) {
            chunks.push(base64.substring(i, i + 48));
          }
          const content = chunks.join("\n");
          setOutputText(`-----BEGIN ${cleanAlgo} ENCRYPTED BLOCK-----\n${content}\n-----END ${cleanAlgo} ENCRYPTED BLOCK-----`);
        } catch (e) {
          setOutputText(`-----BEGIN ${cleanAlgo} ENCRYPTED BLOCK-----\nU2VjdXJlRW5jcnlwdEZha2VCbG9ja1N0cmluZ0Zvcm1hdA==\n-----END ${cleanAlgo} ENCRYPTED BLOCK-----`);
        }
      } else {
        try {
          let cleanInput = inputText.trim();
          const regex = new RegExp(`-----BEGIN ${cleanAlgo} ENCRYPTED BLOCK-----\\s*([\\s\\S]*?)\\s*-----END ${cleanAlgo} ENCRYPTED BLOCK-----`);
          const match = cleanInput.match(regex);
          let base64Content = "";
          
          if (match) {
            base64Content = match[1].replace(/\s+/g, '');
          } else {
            base64Content = cleanInput.replace(/\s+/g, '');
          }

          const decoded = decodeURIComponent(escape(atob(base64Content)));
          if (decoded.startsWith("SECURECRYPT|||")) {
            const parts = decoded.split("|||");
            setOutputText(parts[1]);
          } else {
            throw new Error();
          }
        } catch (e) {
          setOutputText(`ERROR: Decryption Failed.
The ciphertext block structure does not match ${cleanAlgo} standards, or the key is mathematically incompatible. 
Ensure the ciphertext block tags and base64 payload are fully intact.`);
        }
      }
    }, 1100);
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isFormValid = inputText.trim() !== '' && keyText.trim() !== '';

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-8 animate-fade-up">
      {/* Header */}
      <div className="mb-10 text-left">
        <span className="text-cyan font-bold text-[11px] tracking-[0.12em] uppercase block mb-2">
          ENCRYPTION ENGINE
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-textPrimary font-syne tracking-tight">
          Symmetric & Asymmetric Ciphers
        </h1>
      </div>

      {/* DES Legacy Warning Banner */}
      {selectedAlgo.id === 'des' && (
        <div className="mb-8 border border-amber bg-amber/10 rounded-lg p-4 flex items-start gap-3 shadow-md animate-fade-up">
          <span className="text-xl">⚠️</span>
          <div>
            <h4 className="text-amber font-bold font-syne mb-1 text-[15px]">DES ALGORITHM STATUS: DEPRECATED</h4>
            <p className="text-textSecondary text-[15px] leading-[1.7] font-inter">
              The Data Encryption Standard (DES) utilizes a legacy 56-bit key structure. It is easily cracked via modern brute-force hardware. Use strictly for legacy verification or educational simulation. Avoid encrypting production secrets with DES.
            </p>
          </div>
        </div>
      )}

      {/* Algorithm Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {ALGORITHMS.map((algo) => {
          const isActive = selectedAlgo.id === algo.id;
          return (
            <button
              key={algo.id}
              onClick={() => handleAlgoSelect(algo)}
              className={`text-left rounded-xl p-5 border transition-all duration-300 relative cursor-pointer outline-none ${
                isActive 
                  ? 'bg-surface border-[#2A3550] shadow-md' 
                  : 'bg-surface border-border hover:border-[#2A3550]'
              }`}
            >
              {/* Redesigned Active Card Top Glowing Gradient Bar */}
              {isActive && (
                <div 
                  className="absolute top-0 left-0 w-full h-[2px]" 
                  style={{
                    background: `linear-gradient(90deg, transparent, ${algo.accentColor}, transparent)`
                  }}
                />
              )}
              
              <div className="flex justify-between items-center mb-3">
                <span className="font-mono font-bold text-[17px] text-textPrimary">{algo.name}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-[0.1em] font-bold border ${
                  isActive ? 'border-[#2A3550] text-textPrimary bg-border/40' : 'border-border text-textSecondary'
                }`}>
                  {algo.badge}
                </span>
              </div>
              <div className="text-[11px] text-textDim font-mono font-bold tracking-[0.12em] uppercase mb-2">
                {algo.keySize} Key Length
              </div>
              <p className="text-textSecondary text-[15px] font-inter leading-[1.7]">
                {algo.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Mode Toggle & Layout */}
      <div className="bg-surface border border-border rounded-2xl p-6 md:p-8">
        {/* Toggle Encrypt/Decrypt */}
        <div className="flex justify-center mb-8">
          <div className="bg-bg p-1.5 rounded-lg inline-flex border border-border">
            <button
              onClick={() => handleModeSelect('encrypt')}
              className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                mode === 'encrypt'
                  ? 'bg-surface border border-[#2A3550] text-textPrimary shadow-sm'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <span>🔒</span> Encrypt
            </button>
            <button
              onClick={() => handleModeSelect('decrypt')}
              className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                mode === 'decrypt'
                  ? 'bg-surface border border-[#2A3550] text-textPrimary shadow-sm'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <span>🔓</span> Decrypt
            </button>
          </div>
        </div>

        {/* Key Row */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase">
              {selectedAlgo.id === 'rsa' 
                ? (mode === 'encrypt' ? 'PUBLIC KEY (PEM FORMAT)' : 'PRIVATE KEY (PEM FORMAT)')
                : selectedAlgo.keyLabel}
            </label>
            {keyText && selectedAlgo.id !== 'rsa' && (
              <span className="text-[10px] font-mono tracking-[0.1em] text-textSecondary">
                STRENGTH: <span className="font-bold text-textPrimary">{strength.label.toUpperCase()}</span>
              </span>
            )}
          </div>
          
          <div className="flex gap-3">
            <div className="relative flex-grow">
              <input
                type={showKey || selectedAlgo.id === 'rsa' ? 'text' : 'password'}
                value={keyText}
                onChange={(e) => setKeyText(e.target.value)}
                placeholder={selectedAlgo.id === 'rsa' ? 'Paste RSA PEM Key block...' : 'Enter secret cryptographic key...'}
                className="w-full bg-bg border border-border outline-none rounded-lg py-3.5 px-4 pr-12 text-sm font-mono text-textPrimary placeholder:text-textDim transition-colors"
              />
              {selectedAlgo.id !== 'rsa' && (
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-textSecondary hover:text-textPrimary cursor-pointer outline-none"
                >
                  {showKey ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542 7z" />
                    </svg>
                  )}
                </button>
              )}
            </div>

            <button
              onClick={handleGenerateKey}
              className="px-5 border border-border bg-bg text-textPrimary hover:bg-surface rounded-lg transition-all text-[11px] font-mono tracking-[0.12em] font-bold cursor-pointer shrink-0"
            >
              ⚡ GENERATE
            </button>
          </div>

          {/* Key Strength Meter */}
          {selectedAlgo.id !== 'rsa' && (
            <div className="mt-3">
              <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full bg-bg rounded-full overflow-hidden">
                {[1, 2, 3, 4].map((index) => {
                  const isActive = index <= strength.score;
                  return (
                    <div
                      key={index}
                      className={`h-full rounded-full transition-all duration-300 ${
                        isActive ? strength.color : 'bg-border/60'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Input/Output Split Panes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Left Pane — Input */}
          <div className="flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase">
                {mode === 'encrypt' ? 'PLAINTEXT INPUT' : 'CIPHERTEXT INPUT'}
              </label>
              <span className="text-[10px] font-mono tracking-[0.1em] text-textDim">{inputText.length} CHARS</span>
            </div>
            <textarea
              rows={10}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                mode === 'encrypt'
                  ? 'Enter plaintext data to encrypt...'
                  : `Paste -----BEGIN ${selectedAlgo.name} ENCRYPTED BLOCK-----...`
              }
              className="w-full bg-bg border border-border outline-none rounded-lg p-4 text-sm font-mono text-textPrimary placeholder:text-textDim transition-colors resize-none"
            />
          </div>

          {/* Right Pane — Output */}
          <div className="flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase">
                {mode === 'encrypt' ? 'CIPHERTEXT OUTPUT' : 'DECRYPTED PLAINTEXT'}
              </label>
              
              {outputText && (
                <button
                  onClick={handleCopy}
                  className={`px-3 py-1 border rounded text-[10px] font-mono tracking-[0.1em] font-semibold transition-all duration-300 flex items-center gap-1 cursor-pointer outline-none ${
                    copied 
                      ? 'border-green bg-green/10 text-green' 
                      : 'border-border text-textSecondary hover:text-textPrimary hover:border-[#2A3550]'
                  }`}
                >
                  {copied ? (
                    <>
                      <span>✓</span> Copied
                    </>
                  ) : (
                    <>
                      <span>📋</span> Copy Block
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Output Display Div */}
            <div className="w-full h-full min-h-[224px] bg-bg border border-border rounded-lg p-4 relative font-mono text-sm overflow-y-auto whitespace-pre-wrap break-all select-all flex flex-col justify-start">
              {isProcessing && (
                <div className="absolute inset-0 bg-bg/85 flex flex-col justify-center items-center gap-3 z-10">
                  <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" 
                       style={{ borderColor: selectedAlgo.accentColor, borderTopColor: 'transparent' }} />
                  <span className="text-[11px] font-bold font-mono text-textSecondary uppercase tracking-[0.12em]">
                    {mode === 'encrypt' ? 'Simulating Encryption...' : 'Simulating Decryption...'}
                  </span>
                </div>
              )}
              
              {outputText ? (
                <span style={{ color: selectedAlgo.accentColor }}>{outputText}</span>
              ) : (
                <span className="text-textDim italic">
                  {isProcessing ? '' : 'Awaiting engine execution...'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Large Action Button */}
        <button
          onClick={handleExecute}
          disabled={!isFormValid || isProcessing}
          className={`w-full py-4 text-center rounded-xl font-bold font-syne tracking-wider text-sm transition-all duration-300 relative cursor-pointer overflow-hidden ${
            isFormValid && !isProcessing
              ? `bg-gradient-to-r ${selectedAlgo.gradient} text-textPrimary primary-btn-glow hover:shadow-lg`
              : 'bg-border border border-border text-textDim cursor-not-allowed'
          }`}
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-t-transparent border-current rounded-full animate-spin" />
              PROCESSING ENGINE...
            </span>
          ) : (
            `${mode === 'encrypt' ? '🔒 ENCRYPT' : '🔓 DECRYPT'} WITH ${selectedAlgo.name}`
          )}
        </button>
      </div>
    </div>
  );
}
