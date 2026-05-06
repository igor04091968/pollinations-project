import pkg from 'pollinations';

const { generateText } = pkg;

// Example: Generate text for ATS project
async function generateATSText() {
  try {
    const text = await generateText('Explain how Asterisk dialplan processing works for call forwarding (*72 feature)', {
      model: 'openai',
      maxTokens: 500
    });
    
    console.log('Generated text:');
    console.log(text);
    
  } catch (error) {
    console.error('Text generation failed:', error.message);
  }
}

generateATSText();
