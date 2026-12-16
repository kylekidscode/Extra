(function (Scratch) {
  'use strict';

  class WebsiteChecker {
    constructor() {
      this.lastStatus = 'none';
    }

    getInfo() {
      return {
        id: 'userwebsitechecker',
        name: 'Website Checker',
        color1: '#2E8B57',
        color2: '#1E6B40',
        blocks: [
          {
            opcode: 'isValidFormat',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is [URL] a valid URL format?',
            arguments: {
              URL: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'https://eaglercraft.com/play'
              }
            }
          },
          {
            opcode: 'isWebsiteOnline',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is website [URL] real / online?',
            arguments: {
              URL: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'https://eaglercraft.com/play'
              }
            }
          },
          {
            opcode: 'getLastStatus',
            blockType: Scratch.BlockType.REPORTER,
            text: 'last check result'
          }
        ]
      };
    }

    // Helper to ensure the URL has http:// or https://
    _normalizeUrl(rawUrl) {
      let url = String(rawUrl).trim();
      if (!url) return null;
      if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
      }
      try {
        const parsed = new URL(url);
        // Must have a dot in the hostname (e.g., example.com)
        if (!parsed.hostname.includes('.')) return null;
        return parsed.href;
      } catch (e) {
        return null;
      }
    }

    // Block 1: Checks syntax only (instant)
    isValidFormat(args) {
      return this._normalizeUrl(args.URL) !== null;
    }

    // Block 2: Pings the website to see if a real server responds
    async isWebsiteOnline(args) {
      const cleanUrl = this._normalizeUrl(args.URL);
      if (!cleanUrl) {
        this.lastStatus = 'Invalid URL format';
        return false;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000); // 5 second timeout

      try {
        // 'no-cors' allows checking if a server exists without getting blocked by CORS
        await fetch(cleanUrl, {
          method: 'HEAD',
          mode: 'no-cors',
          cache: 'no-store',
          signal: controller.signal
        });

        clearTimeout(timeout);
        this.lastStatus = 'Online / Reachable';
        return true;
      } catch (error) {
        clearTimeout(timeout);
        if (error.name === 'AbortError') {
          this.lastStatus = 'Timed out';
        } else {
          this.lastStatus = 'Unreachable or fake domain';
        }
        return false;
      }
    }

    // Block 3: Reports why the last check passed or failed
    getLastStatus() {
      return this.lastStatus;
    }
  }

  Scratch.extensions.register(new WebsiteChecker());
})(Scratch);
