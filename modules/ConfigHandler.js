export class ConfigHandler {
  constructor() {
    // State
    this.isOpen = false;
    this.inputs = {};

    // Store references to DOM elements
    this.overlay = null;
    this.panel = null;
    this.closeBtn = null;
    this.clearBtn = null;

    this.handleKeyDown = this._handleKeyDown.bind(this);
    // Initialize immediately
    this.init();
  }

  init() {
    this._createOverlayStructure();
    this._attachEventListeners();
  }

  _createOverlayStructure() {
    // Create the backdrop
    this.overlay = document.createElement("div");
    this.overlay.id = "configOverlay";
    this.overlay.style.cssText = `
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 1000;
      justify-content: center;
      align-items: center;
    `;

    // Create the panel
    this.panel = document.createElement("div");
    this.panel.className = "configPanel";
    this.panel.style.cssText = `
      background-color: rgba(255,255,255, 0.9);
      padding: 30px;
      border-radius: 8px;
      max-width: 500px;
      width: 90%;
      position: relative;
    `;

    // Create Close Button (X)
    this.closeBtn = document.createElement("button");
    this.closeBtn.innerHTML = "&times;";
    this.closeBtn.style.cssText = `
      position: absolute;
      top: 10px;
      right: 15px;
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #666;
    `;
    this.closeBtn.onclick = () => this.closeConfig();

    // Create Header
    const header = document.createElement("h2");
    header.textContent = "Configuration";
    header.style.marginTop = "0";

    this.panel.appendChild(this.closeBtn);
    this.panel.appendChild(header);
    this.overlay.appendChild(this.panel);
    document.body.appendChild(this.overlay);
  }

  createOption(label, type, defaultValue, values = []) {
    const wrapper = document.createElement("div");
    wrapper.style.margin = "15px 0";

    const lbl = document.createElement("label");
    lbl.textContent = label;
    lbl.style.display = "block";
    lbl.style.marginBottom = "5px";
    lbl.style.fontWeight = "bold";

    let input;
    if (type === "select") {
      input = document.createElement("select");
      input.style.width = "100%";
      input.style.padding = "8px";

      values.forEach((val) => {
        const opt = document.createElement("option");
        opt.value = val.toLowerCase();
        opt.textContent = val;
        input.appendChild(opt);
      });
    } else {
      input = document.createElement("input");
      input.value = defaultValue;
      input.type = type;
      input.style.width = "100%";
      input.style.padding = "8px";
      if (type === "checkbox") {
        input.checked = false;
      }
    }

    this.inputs[label] = input;

    wrapper.appendChild(lbl);
    wrapper.appendChild(input);
    this.panel.appendChild(wrapper);
  }

  _attachEventListeners() {
    // Attach the stored handler
    document.addEventListener("keydown", this.handleKeyDown);
  }

  _handleKeyDown(e) {
    const key = e.key.toLowerCase();

    if (this.isOpen) {
      if (key === "c" || key === "escape" || key === "o") {
        this.closeConfig();
      }
    } else if (!this.isOpen) {
      if (key === "c" || key === "escape" || key === "o") {
        this.openConfig();
      }
    }
  }

  openConfig() {
    this.overlay.style.display = "flex";
    this.isOpen = true;

    // Focus management
    const firstInput = this.panel.querySelector("input, select");
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 100);
    }
  }

  closeConfig() {
    this.overlay.style.display = "none";
    this.isOpen = false;
  }
}
