export class AudioHandler extends AudioContext {
  constructor(inputs) {
    super();

    this.inputs = inputs;
  }

  init(audioElement) {
    this.audioElement = audioElement;
    this.audioSource = this.createMediaElementSource(audioElement);
    this._initAnalyser();

    this.audioSource.connect(this.audioAnalyser);
    this.audioAnalyser.connect(this.destination);

    this._addPlayEventListener();
  }

  readInputs() {
    this.fftSize = parseInt(this.inputs.fftSize.value);
    if (this.audioAnalyser) {
      this.audioAnalyser.fftSize = this.fftSize;
      this.bufferLength = this.audioAnalyser.frequencyBinCount;
      this.analysedAudioData = new Uint8Array(this.bufferLength);
    }
  }

  getTimeDomainData() {
    this.audioAnalyser.getByteTimeDomainData(this.analysedAudioData);
    return this.analysedAudioData;
  }

  getFrequencyData() {
    this.audioAnalyser.getByteFrequencyData(this.analysedAudioData);
    return this.analysedAudioData;
  }

  _initAnalyser() {
    this.audioAnalyser = this.createAnalyser();
    this.audioAnalyser.fftSize = this.fftSize;
    this.bufferLength = this.audioAnalyser.frequencyBinCount;
    this.analysedAudioData = new Uint8Array(this.bufferLength);
  }

  _addPlayEventListener() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "p") {
        this.resume();
        this.audioElement.play();
      }
    });
  }
}
