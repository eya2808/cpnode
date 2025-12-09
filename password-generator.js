// password-generator.js
const generator = require('generate-password');

function generatePassword(options = {}) {
  return generator.generate({
    length: options.length ?? 12,
    numbers: options.numbers ?? true,
    symbols: options.symbols ?? false,
    uppercase: options.uppercase ?? true,
    lowercase: options.lowercase ?? true,
    strict: options.strict ?? true
  });
}

const password = generatePassword({ length: 16, symbols: true });
console.log('Generated password:', password);

