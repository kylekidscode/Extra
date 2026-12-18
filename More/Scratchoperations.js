(function (Scratch) {
  'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('Scratch operations must be run unsandboxed.');
  }

  const EXTENSION_ID = 'scratchOperations';
  const API_BASE = ['https://', 'trampoline.turbowarp.org', '/api'].join('');
  const PROJECT_CDN = ['https://', 'projects.scratch.mit.edu'].join('');
  const PFP_CDN = ['https://', 'uploads.scratch.mit.edu', '/get_image/user'].join('');
  const THUMB_CDN = ['https://', 'uploads.scratch.mit.edu', '/get_image/project'].join('');
  const EXAMPLE_PROJECT_URL = ['https://', 'scratch.mit.edu', '/projects/104/'].join('');

  const parseProjectId = (input) => {
    const str = String(input || '').trim();
    const match = str.match(/(?:projects\/)?(\d+)/);
    return match ? match[1] : '';
  };

  const blobToDataURL = (blob) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read blob'));
      reader.readAsDataURL(blob);
    });

  class ScratchOperations {
    constructor() {
      this.lastProjectId = '';
      this.lastProjectJson = '';
      this.lastError = '';
      this.corsProxy = '';
    }

    buildUrl(url) {
      if (!this.corsProxy) return url;
      return `${this.corsProxy}${encodeURIComponent(url)}`;
    }

    async request(url) {
      const target = this.buildUrl(url);
      const fetcher = typeof Scratch.fetch === 'function' ? Scratch.fetch : fetch;
      const res = await fetcher(target);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url}`);
      }
      return res;
    }

    async fetchJson(url) {
      try {
        const res = await this.request(url);
        return await res.json();
      } catch (err) {
        this.lastError = String(err.message || err);
        return null;
      }
    }

    getInfo() {
      return {
        id: EXTENSION_ID,
        name: 'Scratch operations',
        color1: '#FF9900',
        color2: '#E68A00',
        color3: '#CC7A00',
        blocks: [
          {
            blockType: Scratch.BlockType.BUTTON,
            text: 'Remove extension',
            func: 'removeThisExtension'
          },
          '---',
          {
            opcode: 'extractProjectId',
            blockType: Scratch.BlockType.REPORTER,
            text: 'extract project ID from [INPUT]',
            arguments: {
              INPUT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: EXAMPLE_PROJECT_URL
              }
            }
          },
          {
            opcode: 'fetchProjectAndStore',
            blockType: Scratch.BlockType.REPORTER,
            text: 'fetch project [INPUT] and return ID',
            arguments: {
              INPUT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '104'
              }
            }
          },
          {
            opcode: 'loadProjectById',
            blockType: Scratch.BlockType.COMMAND,
            text: 'load project from ID [ID]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '104'
              }
            }
          },
          {
            opcode: 'getLastProjectId',
            blockType: Scratch.BlockType.REPORTER,
            text: 'last fetched project ID'
          },
          {
            opcode: 'getProjectProperty',
            blockType: Scratch.BlockType.REPORTER,
            text: 'project [ID] [PROP]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '104'
              },
              PROP: {
                type: Scratch.ArgumentType.STRING,
                menu: 'projectProps'
              }
            }
          },
          '---',
          {
            opcode: 'profilePicToDataUrl',
            blockType: Scratch.BlockType.REPORTER,
            text: 'profile picture data URL of user [USER] size [SIZE]',
            arguments: {
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'griffpatch'
              },
              SIZE: {
                type: Scratch.ArgumentType.STRING,
                menu: 'pfpSizes'
              }
            }
          },
          {
            opcode: 'projectThumbToDataUrl',
            blockType: Scratch.BlockType.REPORTER,
            text: 'thumbnail data URL of project [ID]',
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: '104'
              }
            }
          },
          '---',
          {
            opcode: 'getUserProperty',
            blockType: Scratch.BlockType.REPORTER,
            text: 'user [USER] [PROP]',
            arguments: {
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'griffpatch'
              },
              PROP: {
                type: Scratch.ArgumentType.STRING,
                menu: 'userProps'
              }
            }
          },
          {
            opcode: 'getUserProjectsJson',
            blockType: Scratch.BlockType.REPORTER,
            text: 'shared project IDs of [USER] limit [LIMIT]',
            arguments: {
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'griffpatch'
              },
              LIMIT: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 10
              }
            }
          },
          {
            opcode: 'searchProjectsJson',
            blockType: Scratch.BlockType.REPORTER,
            text: 'search project IDs for [QUERY] limit [LIMIT]',
            arguments: {
              QUERY: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'platformer'
              },
              LIMIT: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 10
              }
            }
          },
          {
            opcode: 'userExists',
            blockType: Scratch.BlockType.BOOLEAN,
            text: 'user [USER] exists?',
            arguments: {
              USER: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'griffpatch'
              }
            }
          },
          '---',
          {
            opcode: 'setCorsProxy',
            blockType: Scratch.BlockType.COMMAND,
            text: 'set CORS proxy prefix to [PROXY]',
            arguments: {
              PROXY: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: ''
              }
            }
          },
          {
            opcode: 'getLastError',
            blockType: Scratch.BlockType.REPORTER,
            text: 'last error'
          }
        ],
        menus: {
          projectProps: {
            acceptReporters: true,
            items: [
              'title',
              'author',
              'description',
              'instructions',
              'views',
              'loves',
              'favorites',
              'remixes',
              'shared',
              'token'
            ]
          },
          userProps: {
            acceptReporters: true,
            items: [
              'id',
              'username',
              'bio',
              'status',
              'country',
              'joined',
              'scratchteam'
            ]
          },
          pfpSizes: {
            acceptReporters: true,
            items: ['32x32', '50x50', '55x55', '60x60', '90x90']
          }
        }
      };
    }

    removeThisExtension() {
      const vm = Scratch.vm;
      const extManager = vm && vm.extensionManager;
      if (!vm || !extManager) return;

      if (typeof extManager.removeExtension === 'function') {
        extManager.removeExtension(EXTENSION_ID);
        return;
      }

      if (typeof extManager.unloadExtension === 'function') {
        extManager.unloadExtension(EXTENSION_ID);
        return;
      }

      if (extManager._loadedExtensions && typeof extManager._loadedExtensions.delete === 'function') {
        extManager._loadedExtensions.delete(EXTENSION_ID);
      }
      if (vm.runtime && typeof vm.runtime._removeExtensionPrimitive === 'function') {
        vm.runtime._removeExtensionPrimitive(EXTENSION_ID);
      }
      if (vm.runtime && typeof vm.runtime.emitToolboxExtensionsUpdate === 'function') {
        vm.runtime.emitToolboxExtensionsUpdate();
      }
    }

    setCorsProxy(args) {
      this.corsProxy = String(args.PROXY || '').trim();
    }

    extractProjectId(args) {
      return parseProjectId(args.INPUT);
    }

    async fetchProjectAndStore(args) {
      this.lastError = '';
      const id = parseProjectId(args.INPUT);
      if (!id) {
        this.lastError = 'Invalid project ID or URL';
        return '';
      }

      const meta = await this.fetchJson(`${API_BASE}/projects/${id}`);
      if (!meta || !meta.project_token) {
        if (!this.lastError) {
          this.lastError = `Could not fetch metadata for project ${id}`;
        }
        return '';
      }

      try {
        const res = await this.request(
          `${PROJECT_CDN}/${id}?token=${encodeURIComponent(meta.project_token)}`
        );
        this.lastProjectJson = await res.text();
        this.lastProjectId = id;
        return id;
      } catch (err) {
        this.lastError = String(err.message || err);
        return '';
      }
    }

    async loadProjectById(args) {
      this.lastError = '';
      const id = parseProjectId(args.ID);
      if (!id) {
        this.lastError = 'Invalid project ID';
        return;
      }

      try {
        let projectData = '';
        if (id === this.lastProjectId && this.lastProjectJson) {
          projectData = this.lastProjectJson;
        } else {
          const fetchedId = await this.fetchProjectAndStore({ INPUT: id });
          if (!fetchedId || !this.lastProjectJson) return;
          projectData = this.lastProjectJson;
        }

        if (Scratch.vm && typeof Scratch.vm.loadProject === 'function') {
          await Scratch.vm.loadProject(projectData);
        } else {
          this.lastError = 'VM loadProject is unavailable in this environment';
        }
      } catch (err) {
        this.lastError = String(err.message || err);
      }
    }

    getLastProjectId() {
      return this.lastProjectId;
    }

    async getProjectProperty(args) {
      this.lastError = '';
      const id = parseProjectId(args.ID);
      if (!id) return '';

      const data = await this.fetchJson(`${API_BASE}/projects/${id}`);
      if (!data) return '';

      switch (String(args.PROP)) {
        case 'title':
          return data.title ?? '';
        case 'author':
          return data.author?.username ?? '';
        case 'description':
          return data.description ?? '';
        case 'instructions':
          return data.instructions ?? '';
        case 'views':
          return data.stats?.views ?? 0;
        case 'loves':
          return data.stats?.loves ?? 0;
        case 'favorites':
          return data.stats?.favorites ?? 0;
        case 'remixes':
          return data.stats?.remixes ?? 0;
        case 'shared':
          return data.history?.shared ?? '';
        case 'token':
          return data.project_token ?? '';
        default:
          return '';
      }
    }

    async profilePicToDataUrl(args) {
      this.lastError = '';
      const user = String(args.USER || '').trim();
      const size = String(args.SIZE || '90x90').trim();
      if (!user) return '';

      const profile = await this.fetchJson(`${API_BASE}/users/${encodeURIComponent(user)}`);
      const userId = profile?.id;
      if (!userId) {
        if (!this.lastError) this.lastError = `User not found: ${user}`;
        return '';
      }

      try {
        const res = await this.request(`${PFP_CDN}/${userId}_${size}.png`);
        return await blobToDataURL(await res.blob());
      } catch (err) {
        this.lastError = String(err.message || err);
        return '';
      }
    }

    async projectThumbToDataUrl(args) {
      this.lastError = '';
      const id = parseProjectId(args.ID);
      if (!id) return '';

      try {
        const res = await this.request(`${THUMB_CDN}/${id}_480x360.png`);
        return await blobToDataURL(await res.blob());
      } catch (err) {
        this.lastError = String(err.message || err);
        return '';
      }
    }

    async getUserProperty(args) {
      this.lastError = '';
      const user = String(args.USER || '').trim();
      if (!user) return '';

      const data = await this.fetchJson(`${API_BASE}/users/${encodeURIComponent(user)}`);
      if (!data) return '';

      switch (String(args.PROP)) {
        case 'id':
          return data.id ?? '';
        case 'username':
          return data.username ?? '';
        case 'bio':
          return data.profile?.bio ?? '';
        case 'status':
          return data.profile?.status ?? '';
        case 'country':
          return data.profile?.country ?? '';
        case 'joined':
          return data.history?.joined ?? '';
        case 'scratchteam':
          return Boolean(data.scratchteam);
        default:
          return '';
      }
    }

    async getUserProjectsJson(args) {
      this.lastError = '';
      const user = String(args.USER || '').trim();
      const limit = Math.max(1, Math.min(40, Number(args.LIMIT) || 10));
      if (!user) return '[]';

      const list = await this.fetchJson(
        `${API_BASE}/users/${encodeURIComponent(user)}/projects?limit=${limit}`
      );
      if (!Array.isArray(list)) return '[]';
      return JSON.stringify(list.map((p) => String(p.id)));
    }

    async searchProjectsJson(args) {
      this.lastError = '';
      const query = String(args.QUERY || '').trim();
      const limit = Math.max(1, Math.min(40, Number(args.LIMIT) || 10));
      if (!query) return '[]';

      const list = await this.fetchJson(
        `${API_BASE}/search/projects?q=${encodeURIComponent(query)}&limit=${limit}`
      );
      if (!Array.isArray(list)) return '[]';
      return JSON.stringify(list.map((p) => String(p.id)));
    }

    async userExists(args) {
      this.lastError = '';
      const user = String(args.USER || '').trim();
      if (!user) return false;

      const data = await this.fetchJson(`${API_BASE}/users/${encodeURIComponent(user)}`);
      return Boolean(data && data.id);
    }

    getLastError() {
      return this.lastError;
    }
  }

  Scratch.extensions.register(new ScratchOperations());
})(Scratch);
