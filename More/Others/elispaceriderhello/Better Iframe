(function (Scratch) {
  'use strict';

  class StageBrowserTabs {
    constructor() {
      this.tabs = new Map();
      this.tabOrder = [];
      this.activeTabId = '';
      this.globalHistory = []; // Shared link history across visits
      this.bounds = { x: 0, y: 0, w: 400, h: 280 };
      this.borderStyle = '3px solid #38BDF8';
      this.borderRadius = '14px';
      this.opacity = '1';
      this.bgColor = '#0F172A';
      this.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.45)';
      this.zoom = 100;
      this.scrollable = true;
      this.clickable = true;
      this.visible = true;
    }

    getInfo() {
      return {
        id: 'userstagebrowsertabs',
        name: 'Stage Browser & Tabs',
        color1: '#FF6B00',
        color2: '#CC5500',
        blocks: [
          {
            opcode: 'createOrSwitchTab',
            blockType: Scratch.BlockType.COMMAND,
            text: 'create / switch to tab [TAB]',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'switchTabByNumber',
            blockType: Scratch.BlockType.COMMAND,
            text: 'switch to tab number [NUM]',
            arguments: {
              NUM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
            }
          },
          {
            opcode: 'closeTab',
            blockType: Scratch.BlockType.COMMAND,
            text: 'close tab [TAB]',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'closeAllTabs',
            blockType: Scratch.BlockType.COMMAND,
            text: 'close all tabs'
          },
          '---',
          {
            opcode: 'goToUrl',
            blockType: Scratch.BlockType.COMMAND,
            text: 'go to URL [URL] in tab [TAB]',
            arguments: {
              URL: { type: Scratch.ArgumentType.STRING, defaultValue: 'https://example.com' },
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'goToUrlNoHistory',
            blockType: Scratch.BlockType.COMMAND,
            text: 'go to URL [URL] in tab [TAB] without adding to history',
            arguments: {
              URL: { type: Scratch.ArgumentType.STRING, defaultValue: 'https://example.com' },
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'goBack',
            blockType: Scratch.BlockType.COMMAND,
            text: 'go back in tab [TAB]',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'goForward',
            blockType: Scratch.BlockType.COMMAND,
            text: 'go forward in tab [TAB]',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'refreshTab',
            blockType: Scratch.BlockType.COMMAND,
            text: 'refresh tab [TAB]',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          '---',
          {
            opcode: 'getActiveTab',
            blockType: Scratch.BlockType.REPORTER,
            text: 'current active tab'
          },
          {
            opcode: 'getTabCount',
            blockType: Scratch.BlockType.REPORTER,
            text: 'total open tabs'
          },
          {
            opcode: 'getTabNameByNumber',
            blockType: Scratch.BlockType.REPORTER,
            text: 'name of tab number [NUM]',
            arguments: {
              NUM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
            }
          },
          {
            opcode: 'getCurrentUrl',
            blockType: Scratch.BlockType.REPORTER,
            text: 'current URL of tab [TAB]',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'canGoBack',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'can tab [TAB] go back?',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'canGoForward',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'can tab [TAB] go forward?',
            arguments: {
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          '---',
          {
            opcode: 'getHistoryCount',
            blockType: Scratch.BlockType.REPORTER,
            text: 'saved link history count'
          },
          {
            opcode: 'getHistoryItem',
            blockType: Scratch.BlockType.REPORTER,
            text: 'link history item [NUM]',
            arguments: {
              NUM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }
            }
          },
          {
            opcode: 'getAllHistoryText',
            blockType: Scratch.BlockType.REPORTER,
            text: 'all link history (newline separated)'
          },
          {
            opcode: 'openFromHistory',
            blockType: Scratch.BlockType.COMMAND,
            text: 'open link history item [NUM] in tab [TAB]',
            arguments: {
              NUM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              TAB: { type: Scratch.ArgumentType.STRING, defaultValue: 'tab1' }
            }
          },
          {
            opcode: 'clearLinkHistory',
            blockType: Scratch.BlockType.COMMAND,
            text: 'clear saved link history'
          },
          '---',
          {
            opcode: 'setPosSize',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set browser x: [X] y: [Y] width: [W] height: [H]',
            arguments: {
              X: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              Y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              W: { type: Scratch.ArgumentType.NUMBER, defaultValue: 400 },
              H: { type: Scratch.ArgumentType.NUMBER, defaultValue: 280 }
            }
          },
          {
            opcode: 'setInsideZoom',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set inside zoom to [ZOOM]%',
            arguments: {
              ZOOM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }
            }
          },
          {
            opcode: 'styleBorder',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set border size: [SIZE] color: [COLOR] radius: [RADIUS]',
            arguments: {
              SIZE: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 },
              COLOR: { type: Scratch.ArgumentType.COLOR, defaultValue: '#38BDF8' },
              RADIUS: { type: Scratch.ArgumentType.NUMBER, defaultValue: 14 }
            }
          },
          {
            opcode: 'styleEffects',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set opacity: [OPACITY]% shadow: [SHADOW] bg: [BG]',
            arguments: {
              OPACITY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 },
              SHADOW: {
                type: Scratch.ArgumentType.STRING,
                menu: 'boolMenu',
                defaultValue: 'true'
              },
              BG: { type: Scratch.ArgumentType.COLOR, defaultValue: '#0F172A' }
            }
          },
          {
            opcode: 'setVisible',
            blockType: Scratch.BlockType.COMMAND,
            text: '[STATE] browser',
            arguments: {
              STATE: {
                type: Scratch.ArgumentType.STRING,
                menu: 'visMenu',
                defaultValue: 'show'
              }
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
          }
        }
      };
    }

    _normalizeUrl(rawUrl) {
      let url = String(rawUrl).trim();
      if (!url) return '';
      if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
      }
      return url;
    }

    _getStageParent() {
      const canvas = Scratch.vm.renderer && Scratch.vm.renderer.canvas;
      return canvas ? canvas.parentElement : document.body;
    }

    _applyWrapperStyles(wrapper) {
      const stageW = Scratch.vm.runtime.stageWidth || 480;
      const stageH = Scratch.vm.runtime.stageHeight || 360;
      const { x, y, w, h } = this.bounds;

      wrapper.style.left = (((x + stageW / 2 - w / 2) / stageW) * 100) + '%';
      wrapper.style.top = (((stageH / 2 - y - h / 2) / stageH) * 100) + '%';
      wrapper.style.width = ((w / stageW) * 100) + '%';
      wrapper.style.height = ((h / stageH) * 100) + '%';

      wrapper.style.border = this.borderStyle;
      wrapper.style.borderRadius = this.borderRadius;
      wrapper.style.opacity = this.opacity;
      wrapper.style.backgroundColor = this.bgColor;
      wrapper.style.boxShadow = this.boxShadow;
    }

    _applyIframeZoom(iframe) {
      const scale = this.zoom / 100;
      const inversePct = (100 / scale).toFixed(4) + '%';
      iframe.style.width = inversePct;
      iframe.style.height = inversePct;
      iframe.style.transform = `scale(${scale})`;
    }

    _recordGlobalHistory(url) {
      if (!url || url === 'about:blank') return;
      // Avoid duplicating consecutive identical entries
      if (this.globalHistory[this.globalHistory.length - 1] !== url) {
        this.globalHistory.push(url);
      }
    }

    _syncVisibility() {
      for (const [id, tab] of this.tabs.entries()) {
        const isCurrent = this.visible && id === this.activeTabId;
        // Keep background tabs alive in the DOM (never display:none so audio/JS keep running)
        if (isCurrent) {
          tab.wrapper.style.visibility = 'visible';
          tab.wrapper.style.pointerEvents = this.clickable ? 'auto' : 'none';
          tab.wrapper.style.zIndex = '15';
        } else {
          tab.wrapper.style.visibility = 'hidden';
          tab.wrapper.style.pointerEvents = 'none';
          tab.wrapper.style.zIndex = '10';
        }
      }
    }

    _ensureTab(tabId, makeActive = true) {
      const id = String(tabId).trim() || 'tab1';
      if (this.tabs.has(id)) {
        if (makeActive) {
          this.activeTabId = id;
          this._syncVisibility();
        }
        return this.tabs.get(id);
      }

      const parent = this._getStageParent();
      if (getComputedStyle(parent).position === 'static') {
        parent.style.position = 'relative';
      }

      const wrapper = document.createElement('div');
      wrapper.style.position = 'absolute';
      wrapper.style.boxSizing = 'border-box';
      wrapper.style.overflow = 'hidden';
      this._applyWrapperStyles(wrapper);

      const iframe = document.createElement('iframe');
      iframe.style.border = 'none';
      iframe.style.transformOrigin = '0 0';
      iframe.style.display = 'block';
      iframe.allow = 'fullscreen; autoplay; clipboard-read; clipboard-write';
      this._applyIframeZoom(iframe);

      wrapper.appendChild(iframe);
      parent.appendChild(wrapper);

      const tabEntry = {
        id,
        wrapper,
        iframe,
        history: [],
        historyIndex: -1,
        ignoreNextLoad: false
      };

      iframe.addEventListener('load', () => {
        if (tabEntry.ignoreNextLoad) {
          tabEntry.ignoreNextLoad = false;
          return;
        }

        let detectedUrl = '';
        try {
          const href = iframe.contentWindow.location.href;
          if (href && href !== 'about:blank') {
            detectedUrl = href;
          }
        } catch (e) {
          // Cross-origin subpage navigation inside the iframe
          detectedUrl = tabEntry.history[tabEntry.historyIndex] || '';
        }

        if (!detectedUrl) return;

        if (tabEntry.historyIndex < tabEntry.history.length - 1) {
          tabEntry.history = tabEntry.history.slice(0, tabEntry.historyIndex + 1);
        }

        tabEntry.history.push(detectedUrl);
        tabEntry.historyIndex = tabEntry.history.length - 1;
        this._recordGlobalHistory(detectedUrl);
      });

      this.tabs.set(id, tabEntry);
      this.tabOrder.push(id);

      if (makeActive || !this.activeTabId) {
        this.activeTabId = id;
      }
      this._syncVisibility();
      return tabEntry;
    }

    createOrSwitchTab(args) {
      this._ensureTab(args.TAB, true);
    }

    switchTabByNumber(args) {
      const idx = Math.floor(Number(args.NUM)) - 1;
      if (idx < 0 || idx >= this.tabOrder.length) return;
      this.activeTabId = this.tabOrder[idx];
      this._syncVisibility();
    }

    closeTab(args) {
      const id = String(args.TAB);
      const tab = this.tabs.get(id);
      if (!tab) return;

      tab.wrapper.remove();
      this.tabs.delete(id);
      this.tabOrder = this.tabOrder.filter((item) => item !== id);

      if (this.activeTabId === id) {
        this.activeTabId = this.tabOrder.length > 0 ? this.tabOrder[this.tabOrder.length - 1] : '';
      }
      this._syncVisibility();
    }

    closeAllTabs() {
      for (const tab of this.tabs.values()) {
        tab.wrapper.remove();
      }
      this.tabs.clear();
      this.tabOrder = [];
      this.activeTabId = '';
    }

    _navigateTab(tabId, rawUrl, saveHistory) {
      const url = this._normalizeUrl(rawUrl);
      if (!url) return;

      const tab = this._ensureTab(tabId, false);

      if (saveHistory) {
        if (tab.historyIndex < tab.history.length - 1) {
          tab.history = tab.history.slice(0, tab.historyIndex + 1);
        }
        tab.history.push(url);
        tab.historyIndex = tab.history.length - 1;
        this._recordGlobalHistory(url);
      }

      tab.ignoreNextLoad = true;
      tab.iframe.src = url;
    }

    goToUrl(args) {
      this._navigateTab(args.TAB, args.URL, true);
    }

    goToUrlNoHistory(args) {
      this._navigateTab(args.TAB, args.URL, false);
    }

    goBack(args) {
      const tab = this.tabs.get(String(args.TAB));
      if (!tab || tab.historyIndex <= 0) return;

      tab.historyIndex -= 1;
      const targetUrl = tab.history[tab.historyIndex];
      tab.ignoreNextLoad = true;

      try {
        tab.iframe.contentWindow.history.back();
      } catch (e) {
        tab.iframe.src = targetUrl;
      }
    }

    goForward(args) {
      const tab = this.tabs.get(String(args.TAB));
      if (!tab || tab.historyIndex >= tab.history.length - 1) return;

      tab.historyIndex += 1;
      const targetUrl = tab.history[tab.historyIndex];
      tab.ignoreNextLoad = true;

      try {
        tab.iframe.contentWindow.history.forward();
      } catch (e) {
        tab.iframe.src = targetUrl;
      }
    }

    refreshTab(args) {
      const tab = this.tabs.get(String(args.TAB));
      if (!tab) return;
      const current = tab.history[tab.historyIndex] || tab.iframe.src;
      if (!current) return;
      tab.ignoreNextLoad = true;
      try {
        tab.iframe.contentWindow.location.reload();
      } catch (e) {
        tab.iframe.src = current;
      }
    }

    getActiveTab() {
      return this.activeTabId;
    }

    getTabCount() {
      return this.tabOrder.length;
    }

    getTabNameByNumber(args) {
      const idx = Math.floor(Number(args.NUM)) - 1;
      return (idx >= 0 && idx < this.tabOrder.length) ? this.tabOrder[idx] : '';
    }

    getCurrentUrl(args) {
      const tab = this.tabs.get(String(args.TAB));
      if (!tab || tab.historyIndex < 0) return '';
      return tab.history[tab.historyIndex] || '';
    }

    canGoBack(args) {
      const tab = this.tabs.get(String(args.TAB));
      return Boolean(tab && tab.historyIndex > 0);
    }

    canGoForward(args) {
      const tab = this.tabs.get(String(args.TAB));
      return Boolean(tab && tab.historyIndex < tab.history.length - 1);
    }

    getHistoryCount() {
      return this.globalHistory.length;
    }

    getHistoryItem(args) {
      const idx = Math.floor(Number(args.NUM)) - 1;
      return (idx >= 0 && idx < this.globalHistory.length) ? this.globalHistory[idx] : '';
    }

    getAllHistoryText() {
      return this.globalHistory.join('\n');
    }

    openFromHistory(args) {
      const idx = Math.floor(Number(args.NUM)) - 1;
      if (idx < 0 || idx >= this.globalHistory.length) return;
      const url = this.globalHistory[idx];
      // Opens the link in the target tab without duplicating it into history again
      this._navigateTab(args.TAB, url, false);
    }

    clearLinkHistory() {
      this.globalHistory = [];
    }

    setPosSize(args) {
      this.bounds = {
        x: Number(args.X),
        y: Number(args.Y),
        w: Number(args.W),
        h: Number(args.H)
      };
      for (const tab of this.tabs.values()) {
        this._applyWrapperStyles(tab.wrapper);
      }
    }

    setInsideZoom(args) {
      this.zoom = Math.max(25, Math.min(300, Number(args.ZOOM) || 100));
      for (const tab of this.tabs.values()) {
        this._applyIframeZoom(tab.iframe);
      }
    }

    styleBorder(args) {
      const size = Math.max(0, Number(args.SIZE));
      const color = String(args.COLOR);
      const radius = Math.max(0, Number(args.RADIUS));
      this.borderStyle = `${size}px solid ${color}`;
      this.borderRadius = `${radius}px`;
      for (const tab of this.tabs.values()) {
        this._applyWrapperStyles(tab.wrapper);
      }
    }

    styleEffects(args) {
      const opacity = Math.max(0, Math.min(100, Number(args.OPACITY)));
      const hasShadow = String(args.SHADOW).toLowerCase() === 'true';
      this.opacity = String(opacity / 100);
      this.bgColor = String(args.BG);
      this.boxShadow = hasShadow ? '0 10px 25px rgba(0, 0, 0, 0.45)' : 'none';
      for (const tab of this.tabs.values()) {
        this._applyWrapperStyles(tab.wrapper);
      }
    }

    setVisible(args) {
      this.visible = args.STATE === 'show';
      this._syncVisibility();
    }
  }

  Scratch.extensions.register(new StageBrowserTabs());
})(Scratch);
