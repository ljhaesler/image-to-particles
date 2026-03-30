export class MovementHandler {
  constructor(inputs) {
    this.inputs = inputs;
  }

  readInputs() {
    this.audioType = this[this.inputs.audioType.value].bind(this);
    this.xFn = this[this.inputs.xFn.value].bind(this);
    this.yFn = this[this.inputs.yFn.value].bind(this);
    this.xSpd = parseFloat(this.inputs.xSpd.value);
    this.ySpd = parseFloat(this.inputs.ySpd.value);

    this.piMulti = parseFloat(this.inputs.piMulti.value);
  }

  setApp(app) {
    this.app = app;
    this.w = app.screen.width;
    this.h = app.screen.height;
  }

  setAudioHandler(audioHandler) {
    this.audioHandler = audioHandler;
  }

  cos(ratio) {
    return Math.cos(ratio * Math.PI * this.piMulti);
  }

  sin(ratio) {
    return Math.sin(ratio * Math.PI * this.piMulti);
  }

  tan(ratio) {
    return Math.tan(ratio * Math.PI * this.piMulti);
  }

  simplemodulation(ratio) {
    return (
      this.audioData[Math.floor(this.audioHandler.bufferLength * ratio)] - 128
    );
  }

  diffmodulation(ratio) {
    let i = Math.floor(this.audioHandler.bufferLength * ratio);
    return this.audioData[i] - this.audioData[i - 1] || 0;
  }

  respawn(particle) {
    if (particle.x > this.w || particle.x < 0 || isNaN(particle.x))
      particle.x = Math.random() * this.w;

    if (particle.y > this.h || particle.y < 0 || isNaN(particle.y))
      particle.y = Math.random() * this.h;
  }

  wrap(particle) {
    if (particle.x > this.w) particle.x = 20;
    if (particle.x < 0) particle.x = this.w - 20;
    if (particle.y > this.h) particle.y = 20;
    if (particle.y < 0) particle.x = this.h - 20;
  }

  none() {
    return 0;
  }

  frequencydata() {
    this.audioData = this.audioHandler.getFrequencyData();
    // an array of 0 values becomes an array of 128 values
    // a + symbol would be more clear
    this.audioData = this.audioData.map((el) => el - 128);
  }

  timedomaindata() {
    this.audioData = this.audioHandler.getTimeDomainData();
  }

  moveParticles(particles) {
    this.audioType();

    for (const p of particles) {
      let yRatio = p.y / this.h;
      let xRatio = p.x / this.w;

      const vector = [
        this.xFn(yRatio) * this.xSpd,
        this.yFn(xRatio) * this.ySpd,
      ];

      p.x += vector[0];
      p.y += vector[1];

      this.wrap(p);
    }
  }
}
