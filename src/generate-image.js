const Pollinations = require('pollinations');

// Example: Generate image for ATS project
async function generateATSIimage() {
  try {
    const instance = new Pollinations({ 
      apiKey: process.env.POLLINATIONS_API_KEY 
    });
    const image = await instance.images('Asterisk PBX server diagram, professional technical illustration', {
      model: 'flux',
      width: 1920,
      height: 1080,
      seed: 42,
      enhance: false,
      private: true
    });
    
    await image.saveToFile('output/ats-diagram.png');
    console.log('Image generated: output/ats-diagram.png');
    
    // Or get as data URL
    const dataUrl = image.toDataURL();
    console.log('Data URL available');
    
  } catch (error) {
    console.error('Image generation failed:', error.message);
  }
}

generateATSIimage();

