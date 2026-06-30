import { useState } from 'react';
import CryptoJS from 'crypto-js';

export default function SecurityToolsPage() {
  const [activeTab, setActiveTab] = useState('password');

  // TAB 1: Password Analyzer State
  const [password, setPassword] = useState('');
  
  // TAB 2: Hash Generator State
  const [hashInput, setHashInput] = useState('');
  const [hashAlgorithm, setHashAlgorithm] = useState('SHA-256');
  const [hashOutput, setHashOutput] = useState('');

  // TAB 3: Base64 State
  const [base64Mode, setBase64Mode] = useState('encode');
  const [base64Input, setBase64Input] = useState('');
  const [base64Output, setBase64Output] = useState('');

  // === Password Strength Calculations ===
  const rules = {
    length8: password.length >= 8,
    length14: password.length >= 14,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const getPasswordScore = () => {
    let score = 0;
    if (rules.length8) score++;
    if (rules.length14) score++;
    if (rules.uppercase) score++;
    if (rules.number) score++;
    if (rules.special) score++;
    return score;
  };

  const score = getPasswordScore();

  const getStrengthMeta = () => {
    if (password.length === 0) return { label: 'Empty', color: 'bg-textDim', textColor: 'text-textDim' };
    if (score <= 1) return { label: 'Weak', color: 'bg-red-500', textColor: 'text-red-500' };
    if (score === 2) return { label: 'Fair', color: 'bg-amber', textColor: 'text-amber' };
    if (score === 3) return { label: 'Good', color: 'bg-yellow-500', textColor: 'text-yellow-500' };
    if (score === 4) return { label: 'Strong', color: 'bg-cyan', textColor: 'text-cyan' };
    return { label: 'Unbreakable', color: 'bg-green', textColor: 'text-green' };
  };

  const meta = getStrengthMeta();

  const getCrackTime = () => {
    if (password.length === 0) return 'Instantly';
    if (password.length < 8) return 'Instantly';
    if (score <= 2) return 'Minutes';
    if (score === 3) return 'Hours';
    if (score === 4) return 'Years';
    if (score === 5 && password.length >= 14) return 'Centuries';
    return 'Decades';
  };

  // === Hash Calculations ===
  const handleGenerateHash = () => {
    if (!hashInput) {
      setHashOutput('');
      return;
    }
    let output = '';
    try {
      if (hashAlgorithm === 'MD5') {
        output = CryptoJS.MD5(hashInput).toString();
      } else if (hashAlgorithm === 'SHA-1') {
        output = CryptoJS.SHA1(hashInput).toString();
      } else {
        output = CryptoJS.SHA256(hashInput).toString();
      }
    } catch (e) {
      output = 'Error generating hash.';
    }
    setHashOutput(output);
  };

  // === Base64 Calculations ===
  const handleBase64Convert = () => {
    if (!base64Input) {
      setBase64Output('');
      return;
    }
    try {
      if (base64Mode === 'encode') {
        const encoded = btoa(unescape(encodeURIComponent(base64Input)));
        setBase64Output(encoded);
      } else {
        const decoded = decodeURIComponent(escape(atob(base64Input)));
        setBase64Output(decoded);
      }
    } catch (e) {
      setBase64Output('ERROR: Invalid Base64 character sequence. Decoding failed.');
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-8 animate-fade-up">
      {/* Header */}
      <div className="mb-10 text-left">
        <span className="text-cyan font-bold text-[11px] tracking-[0.12em] uppercase block mb-2">
          SECURITY TOOLS
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-textPrimary font-syne tracking-tight">
          Cryptographic Utilities
        </h1>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-border mb-8">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('password')}
            className={`pb-4 px-2 text-[15px] font-semibold transition-all cursor-pointer relative ${
              activeTab === 'password' ? 'text-violet' : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            🔑 Password Analyzer
            {activeTab === 'password' && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-violet" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('hash')}
            className={`pb-4 px-2 text-[15px] font-semibold transition-all cursor-pointer relative ${
              activeTab === 'hash' ? 'text-violet' : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            #️⃣ Hash Generator
            {activeTab === 'hash' && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-violet" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('base64')}
            className={`pb-4 px-2 text-[15px] font-semibold transition-all cursor-pointer relative ${
              activeTab === 'base64' ? 'text-violet' : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            📦 Base64 Encoder
            {activeTab === 'base64' && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-violet" />
            )}
          </button>
        </div>
      </div>

      {/* TAB CONTENT */}
      <div className="bg-surface border border-border rounded-2xl p-6 md:p-8">
        
        {/* --- PASSWORD ANALYZER --- */}
        {activeTab === 'password' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div>
              <div className="mb-6">
                <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase block mb-2">
                  PASSWORD INPUT
                </label>
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Type a password to test..."
                  className="w-full bg-bg border border-border outline-none rounded-lg py-3.5 px-4 text-sm font-mono text-textPrimary placeholder:text-textDim transition-colors"
                />
              </div>

              {/* 5 segment strength bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase">
                    STRENGTH METER
                  </span>
                  <span className={`text-[11px] font-bold tracking-[0.1em] font-mono ${meta.textColor}`}>
                    {meta.label.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-5 gap-1.5 h-2 w-full bg-bg rounded-full overflow-hidden">
                  {[1, 2, 3, 4, 5].map((idx) => {
                    const isActive = idx <= score;
                    return (
                      <div
                        key={idx}
                        className={`h-full rounded-full transition-all duration-300 ${
                          isActive ? meta.color : 'bg-border/60'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Rules Checklist */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase block mb-1">
                  SECURITY REQUIREMENTS
                </span>

                <div className="flex items-center gap-2.5 text-[15px] font-inter">
                  <span className={rules.length8 ? 'text-green font-bold' : 'text-red-500 font-bold'}>
                    {rules.length8 ? '✓' : '✗'}
                  </span>
                  <span className={rules.length8 ? 'text-textPrimary' : 'text-textSecondary'}>
                    8+ Characters
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-[15px] font-inter">
                  <span className={rules.length14 ? 'text-green font-bold' : 'text-red-500 font-bold'}>
                    {rules.length14 ? '✓' : '✗'}
                  </span>
                  <span className={rules.length14 ? 'text-textPrimary' : 'text-textSecondary'}>
                    14+ Characters (High Entropy)
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-[15px] font-inter">
                  <span className={rules.uppercase ? 'text-green font-bold' : 'text-red-500 font-bold'}>
                    {rules.uppercase ? '✓' : '✗'}
                  </span>
                  <span className={rules.uppercase ? 'text-textPrimary' : 'text-textSecondary'}>
                    Contains Uppercase Letter
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-[15px] font-inter">
                  <span className={rules.number ? 'text-green font-bold' : 'text-red-500 font-bold'}>
                    {rules.number ? '✓' : '✗'}
                  </span>
                  <span className={rules.number ? 'text-textPrimary' : 'text-textSecondary'}>
                    Contains Number
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-[15px] font-inter">
                  <span className={rules.special ? 'text-green font-bold' : 'text-red-500 font-bold'}>
                    {rules.special ? '✓' : '✗'}
                  </span>
                  <span className={rules.special ? 'text-textPrimary' : 'text-textSecondary'}>
                    Contains Special Character (!@#...)
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column (Stat Cards) */}
            <div className="flex flex-col gap-4 justify-center">
              <div className="bg-[#07080F] border border-border rounded-xl p-5">
                <div className="text-[11px] text-textSecondary font-bold tracking-[0.12em] uppercase mb-1">
                  ESTIMATED CRACK TIME
                </div>
                <div className="text-2xl font-extrabold text-violet font-mono">
                  {getCrackTime()}
                </div>
              </div>

              <div className="bg-[#07080F] border border-border rounded-xl p-5">
                <div className="text-[11px] text-textSecondary font-bold tracking-[0.12em] uppercase mb-1">
                  PASSWORD LENGTH
                </div>
                <div className="text-2xl font-extrabold text-textPrimary font-mono">
                  {password.length} <span className="text-sm font-normal text-textSecondary font-inter">chars</span>
                </div>
              </div>

              <div className="bg-[#07080F] border border-border rounded-xl p-5">
                <div className="text-[11px] text-textSecondary font-bold tracking-[0.12em] uppercase mb-1">
                  ENTROPY (APPROX.)
                </div>
                <div className="text-2xl font-extrabold text-cyan font-mono">
                  {password.length > 0 ? (password.length * 4.7).toFixed(1) : 0} <span className="text-sm font-normal text-textSecondary font-inter">bits</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- HASH GENERATOR --- */}
        {activeTab === 'hash' && (
          <div className="space-y-6">
            <div>
              <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase block mb-2">
                INPUT TEXT
              </label>
              <textarea
                rows={4}
                value={hashInput}
                onChange={(e) => setHashInput(e.target.value)}
                placeholder="Enter string content to hash..."
                className="w-full bg-bg border border-border outline-none rounded-lg p-4 text-sm font-mono text-textPrimary placeholder:text-textDim transition-colors resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-end">
              <div className="flex-grow">
                <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase block mb-2">
                  HASH ALGORITHM
                </label>
                <select
                  value={hashAlgorithm}
                  onChange={(e) => setHashAlgorithm(e.target.value)}
                  className="w-full bg-bg border border-border outline-none rounded-lg py-3 px-4 text-sm font-mono text-textPrimary transition-colors cursor-pointer"
                >
                  <option value="MD5">MD5 (128-bit digest)</option>
                  <option value="SHA-1">SHA-1 (160-bit digest)</option>
                  <option value="SHA-256">SHA-256 (256-bit secure digest)</option>
                </select>
              </div>

              <button
                onClick={handleGenerateHash}
                className="px-8 py-3.5 bg-violet hover:bg-[#8B5CF6] text-textPrimary font-bold rounded-lg primary-btn-glow text-[15px] font-inter cursor-pointer shrink-0"
              >
                GENERATE HASH
              </button>
            </div>

            {/* Output box */}
            {hashOutput && (
              <div className="space-y-2 animate-fade-up">
                <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase block">
                  DIGEST OUTPUT ({hashAlgorithm})
                </label>
                <div className="bg-bg border border-border rounded-lg p-4 font-mono text-sm text-cyan break-all select-all">
                  {hashOutput}
                </div>
              </div>
            )}

            {/* Security Level Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border/40">
              <div className="bg-[#07080F] border border-red-500/20 p-4 rounded-xl flex items-start gap-3">
                <span className="text-red-500">❌</span>
                <div>
                  <h4 className="text-red-500 font-bold font-syne text-[15px] mb-0.5">MD5 — BROKEN</h4>
                  <p className="text-textSecondary text-[13px] font-inter leading-[1.6]">
                    Vulnerable to collision attacks. Completely insecure for cryptographic functions.
                  </p>
                </div>
              </div>

              <div className="bg-[#07080F] border border-amber/20 p-4 rounded-xl flex items-start gap-3">
                <span className="text-amber">⚠️</span>
                <div>
                  <h4 className="text-amber font-bold font-syne text-[15px] mb-0.5">SHA-1 — WEAK</h4>
                  <p className="text-textSecondary text-[13px] font-inter leading-[1.6]">
                    Theoretically compromised. Deprecated by major web browsers and security protocols.
                  </p>
                </div>
              </div>

              <div className="bg-[#07080F] border border-green/20 p-4 rounded-xl flex items-start gap-3">
                <span className="text-green font-bold">✅</span>
                <div>
                  <h4 className="text-green font-bold font-syne text-[15px] mb-0.5">SHA-256 — SECURE</h4>
                  <p className="text-textSecondary text-[13px] font-inter leading-[1.6]">
                    Current cryptographic industry standard. Highly secure, collision-resistant hashing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- BASE64 ENCODER --- */}
        {activeTab === 'base64' && (
          <div className="space-y-6">
            {/* Toggle Switch */}
            <div className="flex justify-center">
              <div className="bg-bg p-1.5 rounded-lg inline-flex border border-border">
                <button
                  onClick={() => { setBase64Mode('encode'); setBase64Input(''); setBase64Output(''); }}
                  className={`px-5 py-2 rounded-md font-semibold text-xs transition-all cursor-pointer ${
                    base64Mode === 'encode'
                      ? 'bg-surface text-textPrimary border border-[#2A3550]'
                      : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  Encode →
                </button>
                <button
                  onClick={() => { setBase64Mode('decode'); setBase64Input(''); setBase64Output(''); }}
                  className={`px-5 py-2 rounded-md font-semibold text-xs transition-all cursor-pointer ${
                    base64Mode === 'decode'
                      ? 'bg-surface text-textPrimary border border-[#2A3550]'
                      : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  ← Decode
                </button>
              </div>
            </div>

            {/* Split Panes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase block mb-2">
                  {base64Mode === 'encode' ? 'PLAINTEXT INPUT' : 'BASE64 INPUT'}
                </label>
                <textarea
                  rows={8}
                  value={base64Input}
                  onChange={(e) => setBase64Input(e.target.value)}
                  placeholder={base64Mode === 'encode' ? 'Enter text to encode to Base64 format...' : 'Paste Base64 code string to decode...'}
                  className="w-full bg-bg border border-border outline-none rounded-lg p-4 text-sm font-mono text-textPrimary placeholder:text-textDim transition-colors resize-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-textSecondary tracking-[0.12em] uppercase block mb-2">
                  {base64Mode === 'encode' ? 'BASE64 OUTPUT' : 'PLAINTEXT OUTPUT'}
                </label>
                <div className="w-full min-h-[178px] bg-bg border border-border rounded-lg p-4 font-mono text-sm text-cyan break-all select-all overflow-y-auto">
                  {base64Output ? base64Output : <span className="text-textDim italic">Awaiting action...</span>}
                </div>
              </div>
            </div>

            <button
              onClick={handleBase64Convert}
              className="w-full py-4 bg-violet hover:bg-[#8B5CF6] text-textPrimary font-bold rounded-xl primary-btn-glow text-[15px] font-inter cursor-pointer transition-all duration-300"
            >
              {base64Mode === 'encode' ? '📦 ENCODE TO BASE64' : '📦 DECODE FROM BASE64'}
            </button>

            {/* Info notice box */}
            <div className="bg-[#07080F] border border-border rounded-xl p-4 flex gap-3 items-center">
              <span className="text-lg">ℹ️</span>
              <p className="text-[13px] text-textSecondary font-inter leading-[1.6]">
                <span className="font-bold text-textPrimary">Security Notice:</span> Base64 is a binary-to-text encoding scheme. It is designed to represent binary data in an ASCII string format, <span className="text-amber font-bold">NOT to provide encryption</span>. Anyone who accesses a Base64 string can instantly decode it.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
