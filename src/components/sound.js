export const playClickSound = () => {
  const audioContext = new (window.AudioContext ||
    window.webkitAudioContext)();

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(
    500,
    audioContext.currentTime
  );

  gainNode.gain.setValueAtTime(
    0.1,
    audioContext.currentTime
  );

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();

  oscillator.stop(audioContext.currentTime + 0.1);
};

export const playWinSound = () => {
  const audioContext = new (window.AudioContext ||
    window.webkitAudioContext)();

  const notes = [523, 659, 784, 1047];

  notes.forEach((freq, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.frequency.value = freq;
    osc.type = "triangle";

    osc.connect(gain);
    gain.connect(audioContext.destination);

    gain.gain.setValueAtTime(0.15, audioContext.currentTime);

    osc.start(audioContext.currentTime + index * 0.15);
    osc.stop(audioContext.currentTime + index * 0.15 + 0.2);
  });
};

export const playDrawSound = () => {
  const audioContext = new (window.AudioContext ||
    window.webkitAudioContext)();

  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();

  osc.type = "sawtooth";

  osc.frequency.setValueAtTime(
    400,
    audioContext.currentTime
  );

  osc.frequency.exponentialRampToValueAtTime(
    150,
    audioContext.currentTime + 0.5
  );

  gain.gain.setValueAtTime(
    0.15,
    audioContext.currentTime
  );

  osc.connect(gain);
  gain.connect(audioContext.destination);

  osc.start();
  osc.stop(audioContext.currentTime + 0.5);
};