import { ConfigHandler } from "./modules/ConfigHandler";
import { FileHandler } from "./modules/FileHandler";
import { AudioHandler } from "./modules/AudioHandler";
import { ParticleHandler } from "./modules/ParticleHandler";
import { Application } from "pixi.js";
import { MovementHandler } from "./modules/MovementHandler";

const configHandler = new ConfigHandler();
let app;

const functionOptions = [
  "diffModulation",
  "simpleModulation",
  "cos",
  "sin",
  "tan",
];

const audioOptions = ["frequencyData", "timeDomainData"];

configHandler.createOption("redValue", "text", 255);
configHandler.createOption("greenValue", "text", 255);
configHandler.createOption("blueValue", "text", 255);
configHandler.createOption("size", "text", 1);
configHandler.createOption("alpha", "text", 1);
configHandler.createOption("xFn", "select", "diffModulation", functionOptions);
configHandler.createOption("yFn", "select", "diffModulation", functionOptions);
configHandler.createOption(
  "audioType",
  "select",
  "frequencyData",
  audioOptions,
);
configHandler.createOption("xSpd", "text", 0.1);
configHandler.createOption("ySpd", "text", 0.1);
configHandler.createOption("piMulti", "text", 2);
configHandler.createOption("fftSize", "text", 8192);
configHandler.createOption("imageInput", "file");
configHandler.createOption("audioInput", "file");
const inputs = configHandler.inputs;

const fileHandler = new FileHandler();
const particleHandler = new ParticleHandler(inputs);
const movementHandler = new MovementHandler(inputs);

let audioHandler = new AudioHandler(inputs);

let imageElement, audioElement;
let previousAudioElement;

async function checkImageAndAudio() {
  if (imageElement && audioElement) {
    if (app) app.destroy(true, true);
    app = new Application();
    await app.init({
      width: imageElement.width,
      height: imageElement.height,
      backgroundColor: 0xffffff,
    });

    document.body.appendChild(app.canvas);

    if (previousAudioElement != audioElement) {
      await audioHandler.close();
      audioHandler = new AudioHandler(inputs);
      audioHandler.readInputs();
      audioHandler.init(audioElement);
      previousAudioElement = audioElement;
    }

    particleHandler.setApp(app);
    particleHandler.setImage(imageElement);
    particleHandler.readInputs();
    particleHandler.initParticles();

    movementHandler.setAudioHandler(audioHandler);
    movementHandler.setApp(app);

    app.ticker.add(() => {
      movementHandler.readInputs();
      movementHandler.moveParticles(
        particleHandler.particleContainer.particleChildren,
      );
    });
  }
}

inputs.imageInput.onchange = async () => {
  imageElement = await fileHandler.handleImage(inputs.imageInput.files[0]);
  checkImageAndAudio();
};

inputs.audioInput.onchange = async () => {
  audioElement = await fileHandler.handleAudio(inputs.audioInput.files[0]);
  checkImageAndAudio();
};

inputs.alpha.onchange = (e) => {
  inputs.alpha.value = e.target.value;
  particleHandler.readInputs();
};
inputs.size.onchange = (e) => {
  inputs.size.value = e.target.value;
  particleHandler.readInputs();
};
inputs.fftSize.onchange = (e) => {
  inputs.fftSize.value = e.target.value;
  audioHandler.readInputs();
};
inputs.redValue.onchange = (e) => {
  inputs.redValue.value = e.target.value;
  particleHandler.readInputs();
};
inputs.greenValue.onchange = (e) => {
  inputs.greenValue.value = e.target.value;
  particleHandler.readInputs();
};
inputs.blueValue.onchange = (e) => {
  inputs.blueValue.value = e.target.value;
  particleHandler.readInputs();
};
