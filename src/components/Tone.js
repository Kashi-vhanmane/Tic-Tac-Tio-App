import * as Tone from "tone";

const synth = new Tone.Synth().toDestination();

const playClick = async () => {
  await Tone.start();
  synth.triggerAttackRelease("C5", "8n");
};

const playWin = async () => {
  await Tone.start();

  const polySynth = new Tone.PolySynth(
    Tone.Synth
  ).toDestination();

  polySynth.triggerAttackRelease(
    ["C4", "E4", "G4", "C5"],
    "2n"
  );
};