export class FileHandler extends FileReader {
  constructor() {
    super();
  }

  handleImage(image) {
    return new Promise((resolve) => {
      const imageElement = new Image();
      imageElement.file = image;

      this.onload = (e) => {
        imageElement.src = e.target.result;
        this.imageElement = imageElement;
        resolve(imageElement);
      };

      this.readAsDataURL(image);
    });
  }

  handleAudio(audio) {
    return new Promise((resolve) => {
      const audioElement = new Audio();
      audioElement.file = audio;

      this.onload = (e) => {
        audioElement.src = e.target.result;
        this.audioElement = audioElement;
        resolve(audioElement);
      };

      this.readAsDataURL(audio);
    });
  }
}
