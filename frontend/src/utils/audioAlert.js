let audioContext = null;
let oscillator = null;
let gainNode = null;

export const playAnnoyingSound = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  if (oscillator) return;

  oscillator = audioContext.createOscillator();
  gainNode = audioContext.createGain();

  // Create an annoying high-pitched sound
  oscillator.type = 'sawtooth';
  oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
  
  // Modulation for annoyance
  oscillator.frequency.linearRampToValueAtTime(1200, audioContext.currentTime + 0.1);
  oscillator.frequency.linearRampToValueAtTime(800, audioContext.currentTime + 0.2);

  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();
};

export const stopAnnoyingSound = () => {
  if (oscillator) {
    try {
      oscillator.stop();
      oscillator.disconnect();
    } catch (e) {
      console.error(e);
    }
    oscillator = null;
  }
};
