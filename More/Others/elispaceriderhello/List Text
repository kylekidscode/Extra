(function (Scratch) {
  'use strict';

  class ClickableTextList {
    constructor() {
      this.lists = new Map();
    }

    getInfo() {
      return {
        id: 'userclickabletextlist',
        name: 'Clickable Text List',
        color1: '#F59E0B',
        color2: '#D97706',
        blocks: [
          {
            opcode: 'createList',
            blockType: Scratch.BlockType.COMMAND,
            text: 'create text list [ID] x: [X] y: [Y] width: [W] height: [H]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              W: { type: Scratch.ArgumentType.NUMBER, defaultValue: 280 },
              H: { type: Scratch.ArgumentType.NUMBER, defaultValue: 210 }
            }
          },
          {
            opcode: 'moveResizeList',
            blockType: Scratch.BlockType.COMMAND,
            text: 'move/resize list [ID] x: [X] y: [Y] width: [W] height: [H]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              W: { type: Scratch.ArgumentType.NUMBER, defaultValue: 280 },
              H: { type: Scratch.ArgumentType.NUMBER, defaultValue: 210 }
            }
          },
          {
            opcode: 'addLine',
            blockType: Scratch.BlockType.COMMAND,
            text: 'add line [TEXT] to list [ID]',
            arguments: {
              TEXT: { type: Scratch.ArgumentType.STRING, defaultValue: 'Line 1 - Click me!' },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'loadFromTxt',
            blockType: Scratch.BlockType.COMMAND,
            text: 'load .txt content [TXT] into list [ID]',
            arguments: {
              TXT: { type: Scratch.ArgumentType.STRING, defaultValue: 'First line' },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'insertLine',
            blockType: Scratch.BlockType.COMMAND,
            text: 'insert [TEXT] at line [LINE] of list [ID]',
            arguments: {
              TEXT: { type: Scratch.ArgumentType.STRING, defaultValue: 'Inserted line' },
              LINE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'replaceLine',
            blockType: Scratch.BlockType.COMMAND,
            text: 'replace line [LINE] of list [ID] with [TEXT]',
            arguments: {
              LINE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              TEXT: { type: Scratch.ArgumentType.STRING, defaultValue: 'Updated line' }
            }
          },
          {
            opcode: 'deleteLine',
            blockType: Scratch.BlockType.COMMAND,
            text: 'delete line [LINE] of list [ID]',
            arguments: {
              LINE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'clearList',
            blockType: Scratch.BlockType.COMMAND,
            text: 'clear all lines in list [ID]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          '---',
          {
            opcode: 'setLineClickable',
            blockType: Scratch.BlockType.COMMAND,
            text: 'make line [LINE] of list [ID] clickable: [STATE] color: [COLOR] underline: [UNDERLINE]',
            arguments: {
              LINE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              STATE: {
                type: Scratch.ArgumentType.STRING,
                menu: 'boolMenu',
                defaultValue: 'true'
              },
              COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#38BDF8' },
              UNDERLINE: {
                type: Scratch.ArgumentType.STRING,
                menu: 'boolMenu',
                defaultValue: 'true'
              }
            }
          },
          {
            opcode: 'setLineStyle',
            blockType: Scratch.BlockType.COMMAND,
            text: 'style line [LINE] of list [ID] color: [COLOR] bold: [BOLD] italic: [ITALIC]',
            arguments: {
              LINE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#FACC15' },
              BOLD: {
                type: Scratch.ArgumentType.STRING,
                menu: 'boolMenu',
                defaultValue: 'true'
              },
              ITALIC: {
                type: Scratch.ArgumentType.STRING,
                menu: 'boolMenu',
                defaultValue: 'false'
              }
            }
          },
          {
            opcode: 'whenAnyLineClicked',
            blockType: Scratch.BlockType.HAT,
            text: 'when any clickable line clicked in list [ID]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'isLineClicked',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is line [LINE] of list [ID] clicked?',
            arguments: {
              LINE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'isAnyLineClicked',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is any clickable line in list [ID] clicked?',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'getLastClickedLine',
            blockType: Scratch.BlockType.REPORTER,
            text: 'last clicked line number in [ID]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'getLineText',
            blockType: Scratch.BlockType.REPORTER,
            text: 'text of line [LINE] in list [ID]',
            arguments: {
              LINE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'getLineCount',
            blockType: Scratch.BlockType.REPORTER,
            text: 'line count of list [ID]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'exportAsTxt',
            blockType: Scratch.BlockType.REPORTER,
            text: 'all text of list [ID] (like .txt)',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          '---',
          {
            opcode: 'styleColors',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set list [ID] default text color: [TEXT_COLOR] background: [BG_COLOR]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              TEXT_COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#F8FAFC' },
              BG_COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#0F172A' }
            }
          },
          {
            opcode: 'styleBorder',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set list [ID] border size: [SIZE] color: [COLOR] radius: [RADIUS]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 2 },
              COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#475569' },
              RADIUS: { type: Scratch.ArgumentType.NUMBER, defaultValue: 12 }
            }
          },
          {
            opcode: 'styleFont',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set list [ID] font size: [SIZE] font: [FONT] align: [ALIGN] spacing: [GAP]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 14 },
              FONT: {
                type: Scratch.ArgumentType.STRING,
                menu: 'fonts',
                defaultValue: 'monospace'
              },
              ALIGN: {
                type: Scratch.ArgumentType.STRING,
                menu: 'alignMenu',
                defaultValue: 'left'
              },
              GAP: { type: Scratch.ArgumentType.NUMBER, defaultValue: 6 }
            }
          },
          {
            opcode: 'setOpacity',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set list [ID] opacity to [OPACITY]%',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' },
              OPACITY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }
            }
          },
          {
            opcode: 'setVisibility',
            blockType: Scratch.BlockType.COMMAND,
            text: '[STATE] text list [ID]',
            arguments: {
              STATE: {
                type: Scratch.ArgumentType.STRING,
                menu: 'visMenu',
                defaultValue: 'show'
              },
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          },
          {
            opcode: 'deleteList',
            blockType: Scratch.BlockType.COMMAND,
            text: 'delete text list [ID]',
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: 'list1' }
            }
          }
        ],
        menus: {
          boolMenu: {
            acceptReporters: true,
            items: ['true', 'false']
          },
          visMenu: {
            acceptReporters: false,
            items: ['show', 'hide']
          },
          alignMenu: {
            acceptReporters: false,
            items: ['left', 'center', 'right']
          },
          fonts: {
            acceptReporters: true,
            items: ['monospace', 'sans-serif', 'serif', 'Arial', 'Courier New', 'Verdana', 'Comic Sans MS']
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

      el.style.left = (((x + stageW / 2 - w / 2) / stageW) * 100) + '%';
      el.style.top = (((stageH / 2 - y - h / 2) / stageH) * 100) + '%';
      el.style.width = ((w / stageW) * 100) + '%';
      el.style.height = ((h / stageH) * 100) + '%';
    }

    _makeItem(text) {
      return {
        text: String(text),
        clickable: false,
        customColor: null,
        underline: false,
        bold: false,
        italic: false,
        isPressed: false
      };
    }

    _renderList(state) {
      state.el.innerHTML = '';
      state.items.forEach((item, index) => {
        const lineNum = index + 1;
        const row = document.createElement('div');
        row.textContent = item.text;
        row.style.marginBottom = state.gap + 'px';
        row.style.wordBreak = 'break-word';
        row.style.userSelect = 'none';
        row.style.padding = '2px 4px';
        row.style.borderRadius = '4px';
        row.style.transition = 'background-color 0.12s, opacity 0.12s';

        row.style.color = item.customColor || state.textColor;
        row.style.fontWeight = item.bold ? 'bold' : 'normal';
        row.style.fontStyle = item.italic ? 'italic' : 'normal';

        if (item.clickable) {
          row.style.textDecoration = item.underline ? 'underline' : 'none';
          row.style.cursor = 'pointer';

          row.addEventListener('pointerenter', () => {
            row.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
          });
          row.addEventListener('pointerleave', () => {
            item.isPressed = false;
            row.style.backgroundColor = 'transparent';
            row.style.opacity = '1';
          });
          row.addEventListener('pointerdown', () => {
            item.isPressed = true;
            state.lastClickedLine = lineNum;
            state.hatTriggered = true;
            row.style.opacity = '0.65';
          });
          row.addEventListener('pointerup', () => {
            item.isPressed = false;
            row.style.opacity = '1';
          });
        } else {
          row.style.textDecoration = 'none';
          row.style.cursor = 'default';
        }

        state.el.appendChild(row);
      });
    }

    createList(args) {
      const id = String(args.ID);
      if (this.lists.has(id)) {
        this.lists.get(id).el.remove();
      }

      const parent = this._getStageParent();
      if (getComputedStyle(parent).position === 'static') {
        parent.style.position = 'relative';
      }

      const box = document.createElement('div');
      box.style.position = 'absolute';
      box.style.zIndex = '15';
      box.style.boxSizing = 'border-box';
      box.style.overflowY = 'auto';
      box.style.padding = '10px 12px';
      box.style.backgroundColor = '#0F172A';
      box.style.color = '#F8FAFC';
      box.style.border = '2px solid #475569';
      box.style.borderRadius = '12px';
      box.style.fontSize = '14px';
      box.style.fontFamily = 'monospace';
      box.style.textAlign = 'left';

      this._applyPosition(box, Number(args.X), Number(args.Y), Number(args.W), Number(args.H));
      parent.appendChild(box);

      this.lists.set(id, {
        el: box,
        items: [],
        lastClickedLine: 0,
        hatTriggered: false,
        textColor: '#F8FAFC',
        gap: 6
      });
    }

    moveResizeList(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      this._applyPosition(state.el, Number(args.X), Number(args.Y), Number(args.W), Number(args.H));
    }

    addLine(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      state.items.push(this._makeItem(args.TEXT));
      this._renderList(state);
      state.el.scrollTop = state.el.scrollHeight;
    }

    loadFromTxt(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      const lines = String(args.TXT).split(/\r?\n/);
      state.items = lines.map((line) => this._makeItem(line));
      state.lastClickedLine = 0;
      this._renderList(state);
    }

    insertLine(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      const idx = Math.max(0, Math.min(state.items.length, Math.floor(Number(args.LINE)) - 1));
      state.items.splice(idx, 0, this._makeItem(args.TEXT));
      this._renderList(state);
    }

    replaceLine(args) {
      const state = this.lists.get(String(args.ID));
      const idx = Math.floor(Number(args.LINE)) - 1;
      if (!state || idx < 0 || idx >= state.items.length) return;
      state.items[idx].text = String(args.TEXT);
      this._renderList(state);
    }

    deleteLine(args) {
      const state = this.lists.get(String(args.ID));
      const idx = Math.floor(Number(args.LINE)) - 1;
      if (!state || idx < 0 || idx >= state.items.length) return;
      state.items.splice(idx, 1);
      this._renderList(state);
    }

    clearList(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      state.items = [];
      state.lastClickedLine = 0;
      this._renderList(state);
    }

    setLineClickable(args) {
      const state = this.lists.get(String(args.ID));
      const idx = Math.floor(Number(args.LINE)) - 1;
      if (!state || idx < 0 || idx >= state.items.length) return;
      const isClickable = String(args.STATE).toLowerCase() === 'true';
      state.items[idx].clickable = isClickable;
      state.items[idx].customColor = isClickable ? String(args.COLOR) : null;
      state.items[idx].underline = isClickable && String(args.UNDERLINE).toLowerCase() === 'true';
      this._renderList(state);
    }

    setLineStyle(args) {
      const state = this.lists.get(String(args.ID));
      const idx = Math.floor(Number(args.LINE)) - 1;
      if (!state || idx < 0 || idx >= state.items.length) return;
      state.items[idx].customColor = String(args.COLOR);
      state.items[idx].bold = String(args.BOLD).toLowerCase() === 'true';
      state.items[idx].italic = String(args.ITALIC).toLowerCase() === 'true';
      this._renderList(state);
    }

    whenAnyLineClicked(args) {
      const state = this.lists.get(String(args.ID));
      if (state && state.hatTriggered) {
        state.hatTriggered = false;
        return true;
      }
      return false;
    }

    isLineClicked(args) {
      const state = this.lists.get(String(args.ID));
      const idx = Math.floor(Number(args.LINE)) - 1;
      if (!state || idx < 0 || idx >= state.items.length) return false;
      return Boolean(state.items[idx].isPressed);
    }

    isAnyLineClicked(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return false;
      return state.items.some((item) => item.isPressed);
    }

    getLastClickedLine(args) {
      const state = this.lists.get(String(args.ID));
      return state ? state.lastClickedLine : 0;
    }

    getLineText(args) {
      const state = this.lists.get(String(args.ID));
      const idx = Math.floor(Number(args.LINE)) - 1;
      if (!state || idx < 0 || idx >= state.items.length) return '';
      return state.items[idx].text;
    }

    getLineCount(args) {
      const state = this.lists.get(String(args.ID));
      return state ? state.items.length : 0;
    }

    exportAsTxt(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return '';
      return state.items.map((item) => item.text).join('\n');
    }

    styleColors(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      state.textColor = String(args.TEXT_COLOR);
      state.el.style.color = state.textColor;
      state.el.style.backgroundColor = String(args.BG_COLOR);
      this._renderList(state);
    }

    styleBorder(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      const size = Math.max(0, Number(args.SIZE));
      const color = String(args.COLOR);
      const radius = Math.max(0, Number(args.RADIUS));
      state.el.style.border = `${size}px solid ${color}`;
      state.el.style.borderRadius = `${radius}px`;
    }

    styleFont(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      state.el.style.fontSize = Math.max(6, Number(args.SIZE)) + 'px';
      state.el.style.fontFamily = String(args.FONT);
      state.el.style.textAlign = String(args.ALIGN);
      state.gap = Math.max(0, Number(args.GAP));
      this._renderList(state);
    }

    setOpacity(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      const pct = Math.max(0, Math.min(100, Number(args.OPACITY)));
      state.el.style.opacity = String(pct / 100);
    }

    setVisibility(args) {
      const state = this.lists.get(String(args.ID));
      if (!state) return;
      state.el.style.display = args.STATE === 'show' ? 'block' : 'none';
    }

    deleteList(args) {
      const id = String(args.ID);
      const state = this.lists.get(id);
      if (state) {
        state.el.remove();
        this.lists.delete(id);
      }
    }
  }

  Scratch.extensions.register(new ClickableTextList());
})(Scratch);
