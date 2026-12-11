export function speakMarathi(text: string, rate: number = 0.9, onEnd?: () => void): () => void {
  if (!('speechSynthesis' in window)) {
    alert('Speech synthesis is not supported by your browser.');
    if (onEnd) onEnd();
    return () => {};
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Clean text of punctuation that might break voice flow
  const cleaned = text.replace(/[\/\\#+$~%*<>{}=_]/g, '');
  const utterance = new SpeechSynthesisUtterance(cleaned);

  utterance.rate = rate;
  utterance.pitch = 1.0;

  // Find Marathi voice or fallback to Indian English / Hindi
  const voices = window.speechSynthesis.getVoices();
  const marathiVoice = voices.find(v => v.lang.startsWith('mr') || v.lang.includes('marathi'));
  const hindiVoice = voices.find(v => v.lang.startsWith('hi') || v.lang.includes('hindi') || v.lang.includes('India'));

  if (marathiVoice) {
    utterance.voice = marathiVoice;
    utterance.lang = marathiVoice.lang;
  } else if (hindiVoice) {
    utterance.voice = hindiVoice;
    utterance.lang = hindiVoice.lang;
  } else {
    utterance.lang = 'hi-IN';
  }

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    console.warn('Speech synthesis error:', e);
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);

  // Return cancel function
  return () => {
    window.speechSynthesis.cancel();
  };
}

export function stopSpeech(): void {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

