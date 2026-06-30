import CryptoJS from 'crypto-js';
import JSEncrypt from 'jsencrypt';

/**
 * Generates a random alphanumeric key of a specified character length.
 * @param {number} length - Number of characters
 * @returns {string} Random key
 */
export const generateRandomKey = (length) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * AES Encryption
 * @param {string} text - Plain text
 * @param {string} key - Secret key
 * @returns {string} Ciphertext (Base64)
 */
export const encryptAES = (text, key) => {
  if (!text || !key) return '';
  try {
    return CryptoJS.AES.encrypt(text, key).toString();
  } catch (error) {
    console.error('AES Encryption Error:', error);
    throw new Error('Failed to encrypt. Ensure input and key are valid.', { cause: error });
  }
};

/**
 * AES Decryption
 * @param {string} ciphertext - Encrypted text (Base64)
 * @param {string} key - Secret key
 * @returns {string} Plain text
 */
export const decryptAES = (ciphertext, key) => {
  if (!ciphertext || !key) return '';
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    if (!decrypted) throw new Error('Incorrect key or corrupted data.');
    return decrypted;
  } catch (error) {
    console.error('AES Decryption Error:', error);
    throw new Error('Failed to decrypt. Verify your key and ciphertext.', { cause: error });
  }
};

/**
 * DES Encryption (using standard single DES)
 * @param {string} text - Plain text
 * @param {string} key - Secret key (should be 8 chars/bytes for standard DES)
 * @returns {string} Ciphertext (Base64)
 */
export const encryptDES = (text, key) => {
  if (!text || !key) return '';
  try {
    return CryptoJS.DES.encrypt(text, key).toString();
  } catch (error) {
    console.error('DES Encryption Error:', error);
    throw new Error('Failed to encrypt. Ensure input and key are valid.', { cause: error });
  }
};

/**
 * DES Decryption
 * @param {string} ciphertext - Encrypted text (Base64)
 * @param {string} key - Secret key
 * @returns {string} Plain text
 */
export const decryptDES = (ciphertext, key) => {
  if (!ciphertext || !key) return '';
  try {
    const bytes = CryptoJS.DES.decrypt(ciphertext, key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    if (!decrypted) throw new Error('Incorrect key or corrupted data.');
    return decrypted;
  } catch (error) {
    console.error('DES Decryption Error:', error);
    throw new Error('Failed to decrypt. Verify your key and ciphertext.', { cause: error });
  }
};

/**
 * Generates an RSA Public/Private Keypair asynchronously to prevent UI freeze
 * @param {number} keySize - Key size in bits (512, 1024, 2048)
 * @returns {Promise<{publicKey: string, privateKey: string}>} Resolves with PEM-formatted keys
 */
export const generateRSAKeyPair = (keySize = 1024) => {
  return new Promise((resolve) => {
    // Wrap in setTimeout to let React render any loading states before heavy CPU work
    setTimeout(() => {
      const crypt = new JSEncrypt({ default_key_size: keySize });
      const privateKey = crypt.getPrivateKey();
      const publicKey = crypt.getPublicKey();
      resolve({ publicKey, privateKey });
    }, 100);
  });
};

/**
 * RSA Encryption
 * @param {string} text - Plain text
 * @param {string} publicKey - PEM public key
 * @returns {string} Ciphertext (Base64)
 */
export const encryptRSA = (text, publicKey) => {
  if (!text || !publicKey) return '';
  try {
    const encryptor = new JSEncrypt();
    encryptor.setPublicKey(publicKey);
    const result = encryptor.encrypt(text);
    if (!result) throw new Error('Encryption failed. Payloaded size may exceed key capacity.');
    return result;
  } catch (error) {
    console.error('RSA Encryption Error:', error);
    throw new Error(error.message || 'RSA encryption failed.', { cause: error });
  }
};

/**
 * RSA Decryption
 * @param {string} ciphertext - Encrypted text (Base64)
 * @param {string} privateKey - PEM private key
 * @returns {string} Plain text
 */
export const decryptRSA = (ciphertext, privateKey) => {
  if (!ciphertext || !privateKey) return '';
  try {
    const decryptor = new JSEncrypt();
    decryptor.setPrivateKey(privateKey);
    const result = decryptor.decrypt(ciphertext);
    if (!result) throw new Error('Decryption failed. Ensure key matches ciphertext.');
    return result;
  } catch (error) {
    console.error('RSA Decryption Error:', error);
    throw new Error(error.message || 'RSA decryption failed.', { cause: error });
  }
};
