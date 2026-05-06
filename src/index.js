const Pollinations = require('pollinations');

// Configure with your registered API key
const instance = new Pollinations({ 
  apiKey: process.env.POLLINATIONS_API_KEY,
  baseUrl: 'https://gen.pollinations.ai'
});

console.log('ATS Pollinations Project initialized');
console.log('User: igor04091968');
console.log('API Key loaded from .env');
console.log('Ready for AI generation tasks');

