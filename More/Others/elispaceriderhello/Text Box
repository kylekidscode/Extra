(function (Scratch) {
  'use strict';

  class CustomTextBox {
    constructor() {
      this.boxes = new Map();
    }

    getInfo() {
      return {
        id: 'usercustomtextbox',
        name: 'Custom Text Box',
        color1: '#EC4899',
        color2: '#BE185D',
        blocks: [
          {
            opcode: 'createBox',
            blockType: Scratch.BlockType.COMMAND,
            text: 'create text box [ID] with placeholder [PLACEHOLDER]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' },
              PLACEHOLDER: { type: Scratch.ArgumentType.STRING, defaultValue: 'Type here...' }
            }
          },
          {
            opcode: 'setPosSize',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set text box [ID] x: [X] y: [Y] width: [W] height: [H]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' },
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              W: { type: Scratch.ArgumentType.NUMBER, defaultValue: 200 },
              H: { type: Scratch.ArgumentType.NUMBER, defaultValue: 40 }
            }
          },
          {
            opcode: 'setColors',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set text box [ID] text color: [TEXT_COLOR] background: [BG_COLOR]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' },
              TEXT_COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#FFFFFF' },
              BG_COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#1E293B' }
            }
          },
          {
            opcode: 'setBorder',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set text box [ID] border size: [SIZE] color: [COLOR] roundness: [RADIUS]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' },
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 },
              COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#38BDF8' },
              RADIUS: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 }
            }
          },
          {
            opcode: 'setFont',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set text box [ID] font size: [FONT_SIZE] font: [FONT_FAMILY]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' },
              FONT_SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 16 },
              FONT_FAMILY: {
                type: Scratch.ArgumentType.STRING,
                menu: 'fonts',
                defaultValue: 'sans-serif'
              }
            }
          },
          {
            opcode: 'setText',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set text of [ID] to [VALUE]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' },
              VALUE: { type: Scratch.ArgumentType.STRING, defaultValue: '' }
            }
          },
          {
            opcode: 'getText',
            blockType: Scratch.BlockType.REPORTER,
            text: 'text of [ID]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' }
            }
          },
          {
            opcode: 'setVisibility',
            blockType: Scratch.BlockType.COMMAND,
            text: '[STATE] text box [ID]',
            arguments: {
              STATE: {
                type: Scratch.ArgumentType.STRING,
                menu: 'visMenu',
                defaultValue: 'show'
              },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' }
            }
          },
          {
            opcode: 'deleteBox',
            blockType: Scratch.BlockType.COMMAND,
            text: 'delete text box [ID]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'box1' }
            }
          },
          {
            opcode: 'deleteAll',
            blockType: Scratch.BlockType.COMMAND,
            text: 'delete all text boxes'
          }
        ],
        menus: {
          fonts: {
            acceptReporters: true,
            items: ['sans-serif', 'serif', 'monospace', 'Arial', 'Comic Sans MS', 'Courier New']
          },
          visMenu: {
            acceptReporters: false,
            items: ['show', 'hide']
          }
        }
      };
    }

    _getStageParent() {
      const canvas = Scratch.vm.renderer && Scratch.vm.renderer.canvas;
      return canvas ? canvas.parentElement : document.body;
    }

    _applyPosition(el, x, y, w, h) {
      const stageW = Scratch.vm.runtime.stageWidth || 480;
      const stageH = Scratch.vm.runtime.stageHeight || 360;

      const leftPct = ((x + stageW / 2 - w / 2) / stageW) * 100;
      const topPct = ((stageH / 2 - y - h / 2) / stageH) * 100;
      const widthPct = (w / stageW) * 100;
      const heightPct = (h / stageH) * 100;

      el.style.left = leftPct + '%';
      el.style.top = topPct + '%';
      el.style.width = widthPct + '%';
      el.style.height = heightPct + '%';
    }

    createBox(args) {
      const id = String(args.ID);
      if (this.boxes.has(id)) {
        this.boxes.get(id).remove();
      }

      const parent = this._getStageParent();
      if (getComputedStyle(parent).position === 'static') {
        parent.style.position = 'relative';
      }

      const input = document.createElement('input');
      input.type = 'text';
      input.placeholder = String(args.PLACEHOLDER);
      input.style.position = 'absolute';
      input.style.zIndex = '20';
      input.style.boxSizing = 'border-box';
      input.style.padding = '0 10px';
      input.style.outline = 'none';
      input.style.color = '#FFFFFF';
      input.style.backgroundColor = '#1E293B';
      input.style.border = '2px solid #38BDF8';
      input.style.borderRadius = '10px';
      input.style.fontSize = '16px';
      input.style.fontFamily = 'sans-serif';

      this._applyPosition(input, 0, 0, 200, 40);
      parent.appendChild(input);
      this.boxes.set(id, input);
    }

    setPosSize(args) {
      const el = this.boxes.get(String(args.ID));
      if (!el) return;
      this._applyPosition(
        el,
        Number(args.X),
        Number(args.Y),
        Number(args.W),
        Number(args.H)
      );
    }

    setColors(args) {
      const el = this.boxes.get(String(args.ID));
      if (!el) return;
      el.style.color = String(args.TEXT_COLOR);
      el.style.backgroundColor = String(args.BG_COLOR);
    }

    setBorder(args) {
      const el = this.boxes.get(String(args.ID));
      if (!el) return;
      const size = Math.max(0, Number(args.SIZE));
      const color = String(args.COLOR);
      const radius = Math.max(0, Number(args.RADIUS));
      el.style.border = `${size}px solid ${color}`;
      el.style.borderRadius = `${radius}px`;
    }

    setFont(args) {
      const el = this.boxes.get(String(args.ID));
      if (!el) return;
      el.style.fontSize = Math.max(6, Number(args.FONT_SIZE)) + 'px';
      el.style.fontFamily = String(args.FONT_FAMILY);
    }

    setText(args) {
      const el = this.boxes.get(String(args.ID));
      if (!el) return;
      el.value = String(args.VALUE);
    }

    getText(args) {
      const el = this.boxes.get(String(args.ID));
      return el ? el.value : '';
    }

    setVisibility(args) {
      const el = this.boxes.get(String(args.ID));
      if (!el) return;
      el.style.display = args.STATE === 'show' ? 'block' : 'none';
    }

    deleteBox(args) {
      const id = String(args.ID);
      const el = this.boxes.get(id);
      if (el) {
        el.remove();
        this.boxes.delete(id);
      }
    }

    deleteAll() {
      for (const el of this.boxes.values()) {
        el.remove();
      }
      this.boxes.clear();
    }
  }

  Scratch.extensions.register(new CustomTextBox());
})(Scratch);
