import { ParticleContainer, Particle, Graphics, Sprite } from "pixi.js";

export class ParticleHandler {
  constructor(inputs) {
    this.inputs = inputs;
  }

  setApp(app) {
    this.app = app;
    this.rendering = false;

    this.w = app.screen.width;
    this.h = app.screen.height;
  }

  setImage(image) {
    this.image = image;
    this._loadImage();
  }

  readInputs() {
    this.size = this.inputs.size.value;
    this.alpha = this.inputs.alpha.value;

    this.red = this.inputs.redValue.value;
    this.green = this.inputs.greenValue.value;
    this.blue = this.inputs.blueValue.value;

    if (this.rendering) this.initParticles();
  }

  initParticles() {
    this._createParticles();
    this._createContainerFromParticles();

    if (this.rendering) {
      this.app.renderer.render({
        container: this.clearSprite,
        target: this.particleTex,
      });
    } else {
      this._renderOntoTexture();
    }
  }
  _renderOntoTexture() {
    this.particleTex = this.app.renderer.generateTexture(
      new Graphics()
        .rect(0, 0, this.app.screen.width, this.app.screen.height)
        .fill({ color: "ffffff", alpha: 1 }),
    );

    const particleSprite = Sprite.from(this.particleTex);

    const clearTex = this.app.renderer.generateTexture(
      new Graphics()
        .rect(0, 0, this.app.screen.width, this.app.screen.height)
        .fill({ color: "ffffff", alpha: 1 }),
    );
    this.clearSprite = Sprite.from(clearTex);

    this.app.stage.addChild(particleSprite);

    this.app.ticker.add(() => {
      this.app.renderer.render({
        container: this.particleContainer,
        target: this.particleTex,
        clear: false,
      });
    });

    this.rendering = true;
  }

  _createContainerFromParticles() {
    if (this.particleContainer) {
      this.particleContainer.destroy();
      this.particleContainer = null;
    }

    const particleContainer = new ParticleContainer({
      dynamicProperties: { position: true, color: true },
    });

    const particleGraphics = new Graphics();
    particleGraphics
      .rect(0, 0, this.size, this.size)
      .fill({ color: "ffffff", alpha: 1 });
    const texture = this.app.renderer.generateTexture(particleGraphics);

    for (let i = 0; i < this.particles.length; i++) {
      const singleParticle = this.particles[i];
      const location = singleParticle.location;
      const tint = singleParticle.tint;
      const particle = new Particle({
        texture,
        x: location[0],
        y: location[1],
        tint,
        alpha: this.alpha,
      });
      particleContainer.addParticle(particle);
    }

    this.particleContainer = particleContainer;
  }

  _createParticles() {
    if (this.particles) this.particles = null;
    const pixelLocation = (i) => {
      // 4 bytes per pixel => actual pixel index = i / 4 floored
      i = Math.floor(i / 4);
      return [i % this.w, Math.floor(i / this.w)];
    };

    this.particles = [];

    for (let i = 0; i < this._imageData.data.length; i += 4) {
      const red = this._imageData.data[i];
      const green = this._imageData.data[i + 1];
      const blue = this._imageData.data[i + 2];
      if (red + green + blue >= 715) continue; // not enough color to be worth keeping
      if (red + green + blue <= 50) continue; //  ^

      if (red >= this.red || green >= this.green || blue >= this.blue) {
        const location = pixelLocation(i);
        this.particles.push({
          location,
          tint: new Uint8Array([red, green, blue]),
        });
      }
    }
  }

  _loadImage() {
    const canvas = document.getElementById("c");
    canvas.style.display = "none";
    canvas.width = this.w;
    canvas.height = this.h;
    canvas.style.width = this.w + "px";
    canvas.style.height = this.h + "px";
    const ctx = canvas.getContext("2d");
    ctx.drawImage(this.image, 0, 0);
    this._imageData = ctx.getImageData(0, 0, this.w, this.h);
  }
}
