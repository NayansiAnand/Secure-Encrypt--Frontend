import { useState } from 'react';
import { 
  CopyOutlined, 
  ClearOutlined, 
  SyncOutlined, 
  LockOutlined, 
  UnlockOutlined,
  CompassOutlined
} from '@ant-design/icons';
import { generateRSAKeyPair, encryptRSA, decryptRSA } from '../utils/crypto';

const RSAPage = ({ recordOperation, addLog }) => {
  const [keySize, setKeySize] = useState(1024); // 512, 1024, 2048 bits (512 is extremely fast, 2048 is secure but heavier)
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [generating, setGenerating] = useState(false);
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [activeStep, setActiveStep] = useState(null); // 'input', 'pubkey', 'cipher', 'privkey', 'plain'

  const handleGenerateKeys = async () => {
    setGenerating(true);
    setErrorMsg('');
    setSuccessMsg('');
    addLog(`RSA: Initiated ${keySize}-bit key generation. Processing primes...`);
    
    try {
      // Async generation prevents UI thread lock-up
      const pair = await generateRSAKeyPair(keySize);
      setPublicKey(pair.publicKey);
      setPrivateKey(pair.privateKey);
      setSuccessMsg(`Generated ${keySize}-bit RSA Public/Private Keypair successfully.`);
      recordOperation('RSA-' + keySize, 'KeyGen', 0);
      addLog(`RSA: Completed ${keySize}-bit key generation.`);
    } catch {
      setErrorMsg('Key generation failed.');
      addLog('RSA: Error - Key generation failed.');
    } finally {
      setGenerating(false);
    }
  };

  const handleEncrypt = () => {
    if (!inputText) {
      setErrorMsg('Error: Please enter plaintext to encrypt.');
      return;
    }
    if (!publicKey) {
      setErrorMsg('Error: Public Key is required for encryption.');
      return;
    }

    // Capacity limit safety check: (N / 8) - 11 bytes
    const capacityLimit = Math.floor(keySize / 8) - 11;
    const inputBytes = new Blob([inputText]).size;
    if (inputBytes > capacityLimit) {
      setErrorMsg(`Error: Payload of ${inputBytes} bytes exceeds maximum capacity of ${capacityLimit} bytes for a ${keySize}-bit RSA key (using PKCS#1 padding).`);
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep('pubkey');

    try {
      const result = encryptRSA(inputText, publicKey);
      setTimeout(() => {
        setActiveStep('cipher');
        setOutputText(result);
        setSuccessMsg('Asymmetric encryption completed successfully.');
        recordOperation('RSA-' + keySize, 'Encrypt', inputBytes);
        addLog(`RSA: Encrypted payload of size ${inputBytes} bytes.`);
        setTimeout(() => setActiveStep(null), 1500);
      }, 500);
    } catch (error) {
      setErrorMsg(error.message);
      recordOperation('RSA-' + keySize, 'Encrypt', 0, 'fail');
      setActiveStep(null);
    }
  };

  const handleDecrypt = () => {
    if (!inputText) {
      setErrorMsg('Error: Please enter ciphertext Base64 to decrypt.');
      return;
    }
    if (!privateKey) {
      setErrorMsg('Error: Private Key is required for decryption.');
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep('privkey');

    try {
      const result = decryptRSA(inputText, privateKey);
      setTimeout(() => {
        setActiveStep('plain');
        setOutputText(result);
        setSuccessMsg('Asymmetric decryption completed successfully.');
        recordOperation('RSA-' + keySize, 'Decrypt', new Blob([result]).size);
        addLog('RSA: Decrypted asymmetric ciphertext.');
        setTimeout(() => setActiveStep(null), 1500);
      }, 500);
    } catch (error) {
      setErrorMsg(error.message);
      recordOperation('RSA-' + keySize, 'Decrypt', 0, 'fail');
      setActiveStep(null);
    }
  };

  const handleCopyKey = (keyText, keyType) => {
    if (!keyText) return;
    navigator.clipboard.writeText(keyText);
    setSuccessMsg(`${keyType} Key copied to clipboard.`);
    addLog(`RSA: Copied ${keyType.toLowerCase()} key to clipboard.`);
  };

  const handleCopyResult = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setSuccessMsg('Result copied to clipboard.');
    addLog('RSA: Copied output result to clipboard.');
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setErrorMsg('');
    setSuccessMsg('');
    setActiveStep(null);
    addLog('RSA: Encryption panel inputs cleared.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="page-fade-in">
      
      {/* Title Header */}
      <div 
        className="glass-panel"
        style={{
          padding: '24px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}
      >
        <div>
          <h2 style={{ fontSize: '24px', marginBottom: '6px' }} className="cyber-title">
            RSA CRYPTOGRAPHIC MODULE (ASYMMETRIC CONTROL)
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
            Rivest-Shamir-Adleman (RSA) is an asymmetric algorithm that encrypts with a public key and decrypts with a private key.
          </p>
        </div>
      </div>

      {/* Main Core Layout: Keys & Operations Container */}
      <div className="encryption-container">
        
        {/* Left Side: Keys Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          {/* Key Generator Card */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '16px', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
              KEYPAIR GENERATION CORE
            </h3>

            {/* Key Size Selectors */}
            <div>
              <label className="cyber-label">Select Key Modulus Size</label>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                {[512, 1024, 2048].map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`cyber-button ${keySize === size ? 'cyber-button-primary' : ''}`}
                    style={{ flex: 1, padding: '8px 0', fontSize: '12px' }}
                    onClick={() => {
                      setKeySize(size);
                      addLog(`RSA: Configured target key size to ${size} bits.`);
                    }}
                  >
                    {size} Bit {size === 512 ? '(Fast Demo)' : size === 2048 ? '(Secure)' : ''}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="cyber-button cyber-button-secondary"
                style={{ width: '100%', padding: '12px 0' }}
                onClick={handleGenerateKeys}
                disabled={generating}
              >
                {generating ? (
                  <>
                    <SyncOutlined spin style={{ marginRight: '8px' }} />
                    Generating Key Modulus... (Do not close console)
                  </>
                ) : (
                  <>
                    <SyncOutlined style={{ marginRight: '8px' }} />
                    Generate RSA Keypair
                  </>
                )}
              </button>
            </div>

            {/* Public Key Display Area */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label className="cyber-label" style={{ margin: 0 }}>Public Encryption Key (PEM Format)</label>
                <button
                  onClick={() => handleCopyKey(publicKey, 'Public')}
                  style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '12px', fontFamily: 'var(--font-display)' }}
                  disabled={!publicKey}
                >
                  <CopyOutlined /> Copy
                </button>
              </div>
              <textarea
                className="cyber-input"
                rows="4"
                readOnly
                placeholder="Generate keypair or paste public key..."
                value={publicKey}
                style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}
                onChange={(e) => setPublicKey(e.target.value)}
              />
            </div>

            {/* Private Key Display Area */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label className="cyber-label" style={{ margin: 0 }}>Private Decryption Key (PEM Format)</label>
                <button
                  onClick={() => handleCopyKey(privateKey, 'Private')}
                  style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '12px', fontFamily: 'var(--font-display)' }}
                  disabled={!privateKey}
                >
                  <CopyOutlined /> Copy
                </button>
              </div>
              <textarea
                className="cyber-input"
                rows="4"
                readOnly
                placeholder="Generate keypair or paste private key..."
                value={privateKey}
                style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}
                onChange={(e) => setPrivateKey(e.target.value)}
              />
            </div>
          </div>

        </div>

        {/* Right Side: Payload Operations & Asymmetric Flow Diagram */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          {/* Operations Form Card */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '16px', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
              PAYLOAD CRYPTO PROCESSING
            </h3>

            {/* Messages */}
            {errorMsg && (
              <div style={{ padding: '12px', background: 'rgba(255, 94, 126, 0.1)', border: '1px solid rgba(255, 94, 126, 0.3)', color: 'var(--danger)', borderRadius: '6px', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div style={{ padding: '12px', background: 'rgba(57, 255, 20, 0.1)', border: '1px solid rgba(57, 255, 20, 0.3)', color: 'var(--success)', borderRadius: '6px', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
                {successMsg}
              </div>
            )}

            {/* Input Payload Textarea */}
            <div>
              <label className="cyber-label">Input Payload</label>
              <textarea
                className="cyber-input"
                rows="4"
                placeholder="Plaintext for public key encrypt, or Ciphertext Base64 for private key decrypt..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </div>

            {/* Encrypt / Decrypt actions */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleEncrypt}
                className="cyber-button cyber-button-primary"
                style={{ flex: 1, padding: '12px 0' }}
              >
                <LockOutlined /> Encrypt (Public Key)
              </button>
              <button
                onClick={handleDecrypt}
                className="cyber-button cyber-button-secondary"
                style={{ flex: 1, padding: '12px 0' }}
              >
                <UnlockOutlined /> Decrypt (Private Key)
              </button>
            </div>

            {/* Output Result Textarea */}
            <div>
              <label className="cyber-label">Output Result</label>
              <textarea
                className="cyber-input"
                rows="4"
                readOnly
                placeholder="Result will display here..."
                value={outputText}
                style={{ background: '#071224', color: 'var(--accent)', borderStyle: 'dashed' }}
              />
            </div>

            {/* Copy / Clear */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleCopyResult}
                className="cyber-button"
                style={{ flex: 1 }}
                disabled={!outputText}
              >
                <CopyOutlined /> Copy Result
              </button>
              <button
                onClick={handleClear}
                className="cyber-button cyber-button-danger"
                style={{ flex: 1 }}
              >
                <ClearOutlined /> Clear Form
              </button>
            </div>
          </div>

          {/* Asymmetric Visual flow chart */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '15px', color: 'var(--accent)', fontFamily: 'var(--font-display)', marginBottom: '15px' }}>
              ASYMMETRIC CRYPTOGRAPHIC MAP
            </h3>

            <div className="schematic-box" style={{ flexDirection: 'row', justifyContent: 'space-around', gap: '10px' }}>
              
              {/* Encrypt Cycle */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', flex: 1 }}>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-display)' }}>ENCRYPTION FLOW</span>
                <div className={`flow-step ${activeStep === 'pubkey' ? 'active cyber-pulse' : ''}`} style={{ fontSize: '11px' }}>
                  Plaintext + Public Key
                </div>
                <div style={{ fontSize: '14px', color: 'var(--accent)' }}>&darr;</div>
                <div className={`flow-step ${activeStep === 'cipher' ? 'active cyber-pulse' : ''}`} style={{ fontSize: '11px', borderColor: 'var(--accent)' }}>
                  Base64 Ciphertext
                </div>
              </div>

              {/* Middle divider */}
              <div style={{ borderLeft: '1px dashed var(--bg-tertiary)', alignSelf: 'stretch' }} />

              {/* Decrypt Cycle */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', flex: 1 }}>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-display)' }}>DECRYPTION FLOW</span>
                <div className={`flow-step ${activeStep === 'privkey' ? 'active cyber-pulse' : ''}`} style={{ fontSize: '11px' }}>
                  Ciphertext + Private Key
                </div>
                <div style={{ fontSize: '14px', color: 'var(--accent-secondary)' }}>&darr;</div>
                <div className={`flow-step ${activeStep === 'plain' ? 'active cyber-pulse' : ''}`} style={{ fontSize: '11px', borderColor: 'var(--accent-secondary)' }}>
                  Plaintext Result
                </div>
              </div>

            </div>

            <div 
              style={{ 
                background: 'rgba(17, 34, 64, 0.4)', 
                padding: '12px', 
                border: '1px solid var(--bg-tertiary)', 
                borderRadius: '8px',
                fontSize: '12px',
                lineHeight: '1.45',
                color: 'var(--text-secondary)',
                marginTop: '15px',
                display: 'flex',
                gap: '8px'
              }}
            >
              <CompassOutlined style={{ color: 'var(--accent)', fontSize: '14px', marginTop: '2px' }} />
              <div>
                <strong>Payload Size Rule:</strong> A {keySize}-bit key supports up to {Math.max(0, Math.floor(keySize/8) - 11)} characters. For larger data payloads, standard cybersecurity protocols encrypt data using AES, and then encrypt the AES key using RSA (Hybrid Encryption).
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default RSAPage;
