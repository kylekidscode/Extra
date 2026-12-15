class Extension {
  constructor() {
    this.song = {};
    this.audio = null;
  }

  getInfo() {
    return {
      id: 'itunes',
      name: 'iTunes',
      color1: '#F20D35',
      color2: '#D9002C',
      color3: '#FF536F',
      blocks: [
        {
          opcode: 'songTitle',
          blockType: Scratch.BlockType.REPORTER,
          text: '♫ song title'
        },
        {
          opcode: 'artist',
          blockType: Scratch.BlockType.REPORTER,
          text: '♫ artist'
        },
        {
          opcode: 'album',
          blockType: Scratch.BlockType.REPORTER,
          text: '♫ album'
        },
        {
          opcode: 'genre',
          blockType: Scratch.BlockType.REPORTER,
          text: '♫ genre'
        },
        {
          opcode: 'search',
          blockType: Scratch.BlockType.COMMAND,
          text: '♫ search for [QUERY]',
          arguments: {
            QUERY: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: 'Brave, Sara Bareilles'
            }
          }
        },
        {
          opcode: 'playPreview',
          blockType: Scratch.BlockType.COMMAND,
          text: '♫ play preview'
        },
        {
          opcode: 'stop',
          blockType: Scratch.BlockType.COMMAND,
          text: '♫ stop'
        }
      ]
    };
  }

  async search(args) {
    const query = encodeURIComponent(args.QUERY);

    try {
      const response = await fetch(
        `https://itunes.apple.com/search?term=${query}&entity=song&limit=1`
      );

      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        this.song = {};
        return;
      }

      this.song = data.results[0];
    } catch (error) {
      console.error('iTunes search error:', error);
      this.song = {};
    }
  }

  songTitle() {
    return this.song.trackName || '';
  }

  artist() {
    return this.song.artistName || '';
  }

  album() {
    return this.song.collectionName || '';
  }

  genre() {
    return this.song.primaryGenreName || '';
  }

  playPreview() {
    if (!this.song.previewUrl) return;

    this.stop();

    this.audio = new Audio(this.song.previewUrl);
    this.audio.play().catch(error => {
      console.warn('Preview playback failed:', error);
    });
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }
  }
}

Scratch.extensions.register(new Extension());
