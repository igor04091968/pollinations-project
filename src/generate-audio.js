import pkg from 'pollinations';

const { generateAudio } = pkg;

// Example: Generate audio for ATS project
async function generateATSAudio() {
  try {
    const audio = await generateAudio('Welcome to ATS PBX system. Your call is being processed.', {
      voice: 'nova',
      model: 'tts-1'
    });
    
    await audio.saveToFile('output/welcome.mp3');
    console.log('Audio generated: output/welcome.mp3');
    
  } catch (error) {
    console.error('Audio generation failed:', error.message);
  }
}

generateATSAudio();
