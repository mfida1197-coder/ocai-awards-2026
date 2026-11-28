const crypto = require('crypto');

const PREFIX = 'OCAI-2026-';
const CODE_LENGTH = 6;
// No 0/O or 1/I, so an ID read out over the phone cannot be misheard.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateNominationId() {
  let code = '';
  for (let i = 0; i < CODE_LENGTH; i += 1) {
    code += ALPHABET[crypto.randomInt(ALPHABET.length)];
  }
  return `${PREFIX}${code}`;
}

module.exports = generateNominationId;
