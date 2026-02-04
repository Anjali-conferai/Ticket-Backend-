const crypto = require('crypto');

console.log('\n🔐 Strapi Secret Keys Generator\n');
console.log('Copy these values to your Railway environment variables:\n');

const generateKey = () => crypto.randomBytes(32).toString('base64');

console.log('APP_KEYS=' + generateKey() + ',' + generateKey());
console.log('API_TOKEN_SALT=' + generateKey());
console.log('ADMIN_JWT_SECRET=' + generateKey());
console.log('TRANSFER_TOKEN_SALT=' + generateKey());
console.log('JWT_SECRET=' + generateKey());

console.log('\n✅ Keys generated successfully!\n');
