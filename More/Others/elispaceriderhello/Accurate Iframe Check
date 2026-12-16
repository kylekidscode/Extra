(function (Scratch) {
  'use strict';

  class AccurateIframeChecker {
    constructor() {
      this.lastReason = 'none';
      this.cache = new Map();
    }

    getInfo() {
      return {
        id: 'useraccurateiframecheck',
        name: 'Accurate Iframe Check',
        color1: '#6366F1',
        color2: '#4338CA',
        blocks: [
          {
            opcode: 'isBlocked',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'is [URL] blocked from iframe?',
            arguments: {
              URL: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'https://example.com'
              }
            }
          },
          {
            opcode: 'getReason',
            blockType: Scratch.BlockType.REPORTER,
            text: 'last check reason'
          },
          {
            opcode: 'clearCache',
            blockType: Scratch.BlockType.COMMAND,
            text: 'clear cache'
          }
        ]
      };
    }

    _normalizeUrl(raw) {
      let url = String(raw).trim();
      if (!url) return null;
      if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
      try {
        const parsed = new URL(url);
        if (!parsed.hostname.includes('.')) return null;
        return parsed;
      } catch (e) {
        return null;
      }
    }

    _evaluateHeaders(headers) {
      const xfo = (headers['x-frame-options'] || '').toLowerCase();
      const csp = (headers['content-security-policy'] || '').toLowerCase();

      if (xfo.includes('deny') || xfo.includes('sameorigin')) {
        return { blocked: true, reason: 'Blocked by X-Frame-Options: ' + xfo };
      }

      const frameMatch = csp.match(/frame-ancestors\s+([^;]+)/);
      if (frameMatch) {
        const rule = frameMatch[1].trim();
        // Blocked if 'none', 'self', or does not allow wildcard '*' / current origin
        const currentOrigin = window.location.origin.toLowerCase();
        if (
          rule === "'none'" ||
          rule === "'self'" ||
          (!rule.includes('*') && !rule.includes(currentOrigin))
        ) {
          return { blocked: true, reason: 'Blocked by CSP frame-ancestors: ' + rule };
        }
      }

      return { blocked: false, reason: 'Allowed in iframe' };
    }

    // Provider 1: CodeTabs Headers JSON
    async _fetchCodeTabs(targetUrl, signal) {
      const host = ['api', 'codetabs', 'com'].join('.');
      const url = new URL('https://' + host);
      url.pathname = '/v1/headers';
      url.searchParams.set('quest', targetUrl);

      const res = await fetch(url.href, { signal });
      if (!res.ok) throw new Error('CodeTabs failed');
      const list = await res.json();
      if (!Array.isArray(list) || list.length === 0) throw new Error('Empty headers');

      const map = {};
      for (const item of list) {
        if (item && item.key) {
          map[String(item.key).toLowerCase()] = String(item.value || '');
        }
      }
      return this._evaluateHeaders(map);
    }

    // Provider 2: HackerTarget Raw Headers
    async _fetchHackerTarget(targetUrl, signal) {
      const host = ['api', 'hackertarget', 'com'].join('.');
      const url = new URL('https://' + host);
      url.pathname = '/httpheaders/';
      url.searchParams.set('q', targetUrl);

      const res = await fetch(url.href, { signal });
      if (!res.ok) throw new Error('HackerTarget failed');
      const text = await res.text();
      if (!text.includes('HTTP/')) throw new Error('Invalid response');

      const map = {};
      for (const line of text.split(/\r?\n/)) {
        const idx = line.indexOf(':');
        if (idx > 0) {
          map[line.slice(0, idx).trim().toLowerCase()] = line.slice(idx + 1).trim();
        }
      }
      return this._evaluateHeaders(map);
    }

    async isBlocked(args) {
      const parsed = this._normalizeUrl(args.URL);
      if (!parsed) {
        this.lastReason = 'Invalid URL';
        return true;
      }

      const cleanUrl = parsed.href;

      // Instant cache hit (0ms)
      if (this.cache.has(cleanUrl)) {
        const cached = this.cache.get(cleanUrl);
        this.lastReason = cached.reason + ' (cached)';
        return cached.blocked;
      }

      // Race both header providers simultaneously with a 3-second timeout
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3000);

      try {
        const result = await Promise.any([
          this._fetchCodeTabs(cleanUrl, controller.signal),
          this._fetchHackerTarget(cleanUrl, controller.signal)
        ]);

        clearTimeout(timeout);
        controller.abort(); // Cancel the slower request immediately
        this.lastReason = result.reason;
        this.cache.set(cleanUrl, result);
        return result.blocked;
      } catch (err) {
        clearTimeout(timeout);
        this.lastReason = 'Unreachable site or lookup timeout';
        const fallback = { blocked: true, reason: this.lastReason };
        this.cache.set(cleanUrl, fallback);
        return true;
      }
    }

    getReason() {
      return this.lastReason;
    }

    clearCache() {
      this.cache.clear();
    }
  }

  Scratch.extensions.register(new AccurateIframeChecker());
})(Scratch);
