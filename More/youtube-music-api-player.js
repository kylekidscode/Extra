// Name: YouTube Music API Player
// ID: ytMusicApiPlayer
// Description: Search and play YouTube songs using the YouTube Data API v3. Pairs with SharkPool's YouTube Operations.
// License: MIT

(function (Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) {
    throw new Error("YouTube Music API Player must run unsandboxed!");
  }

  let apiKey = "";
  let lastSearchResults = [];
  let currentVideoId = "";
  let currentTitle = "";
  let player = null;
  let playerReady = false;
  let pendingPlayId = null;

  const container = document.createElement("div");
  container.id = "yt-music-api-hidden-container";
  container.style.position = "fixed";
  container.style.width = "1px";
  container.style.height = "1px";
  container.style.opacity = "0.001";
  container.style.pointerEvents = "none";
  container.style.zIndex = "-9999";
  container.innerHTML = '<div id="yt-music-api-player"></div>';
  document.body.appendChild(container);

  function loadYouTubeIframeAPI() {
    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }
    const existingScript = document.getElementById("yt-iframe-api-script");
    if (!existingScript) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api-script";
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prevCallback === "function") prevCallback();
      createPlayer();
    };
  }

  function createPlayer() {
    if (player) return;
    player = new window.YT.Player("yt-music-api-player", {
      height: "1",
      width: "1",
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
      },
      events: {
        onReady: () => {
          playerReady = true;
          if (pendingPlayId) {
            player.loadVideoById(pendingPlayId);
            pendingPlayId = null;
          }
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.ENDED) {
            Scratch.vm.runtime.startHats("ytMusicApiPlayer_whenSongEnds");
          }
        },
      },
    });
  }

  loadYouTubeIframeAPI();

  class YouTubeMusicAPIPlayer {
    getInfo() {
      return {
        id: "ytMusicApiPlayer",
        name: "YouTube Music API",
        color1: "#FF0000",
        color2: "#CC0000",
        color3: "#990000",
        blocks: [
          {
            opcode: "setApiKey",
            blockType: Scratch.BlockType.COMMAND,
            text: "set YouTube Data API key to [KEY]",
            arguments: {
              KEY: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "YOUR_API_KEY",
              },
            },
          },
          "---",
          {
            opcode: "searchAndPlay",
            blockType: Scratch.BlockType.COMMAND,
            text: "search and play song [QUERY]",
            arguments: {
              QUERY: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "lofi hip hop beats",
              },
            },
          },
          {
            opcode: "searchSongs",
            blockType: Scratch.BlockType.COMMAND,
            text: "search songs [QUERY] max results [MAX]",
            arguments: {
              QUERY: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Geometry Dash soundtrack",
              },
              MAX: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 5,
              },
            },
          },
          {
            opcode: "playVideoId",
            blockType: Scratch.BlockType.COMMAND,
            text: "play YouTube video ID [ID]",
            arguments: {
              ID: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "jfKfPfyJRdk",
              },
            },
          },
          "---",
          {
            opcode: "pauseSong",
            blockType: Scratch.BlockType.COMMAND,
            text: "pause song",
          },
          {
            opcode: "resumeSong",
            blockType: Scratch.BlockType.COMMAND,
            text: "resume song",
          },
          {
            opcode: "stopSong",
            blockType: Scratch.BlockType.COMMAND,
            text: "stop song",
          },
          {
            opcode: "setVolume",
            blockType: Scratch.BlockType.COMMAND,
            text: "set song volume to [VOL]%",
            arguments: {
              VOL: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100,
              },
            },
          },
          {
            opcode: "seekTo",
            blockType: Scratch.BlockType.COMMAND,
            text: "seek song to [SECONDS] seconds",
            arguments: {
              SECONDS: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          "---",
          {
            opcode: "whenSongEnds",
            blockType: Scratch.BlockType.HAT,
            text: "when current song ends",
            isEdgeActivated: false,
          },
          {
            opcode: "isPlaying",
            blockType: Scratch.BlockType.BOOLEAN,
            text: "is song playing?",
          },
          {
            opcode: "getCurrentTime",
            blockType: Scratch.BlockType.REPORTER,
            text: "current song time (s)",
          },
          {
            opcode: "getDuration",
            blockType: Scratch.BlockType.REPORTER,
            text: "current song duration (s)",
          },
          "---",
          {
            opcode: "getResultField",
            blockType: Scratch.BlockType.REPORTER,
            text: "search result #[INDEX] [FIELD]",
            arguments: {
              INDEX: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 1,
              },
              FIELD: {
                type: Scratch.ArgumentType.STRING,
                menu: "resultFields",
              },
            },
          },
          {
            opcode: "getResultCount",
            blockType: Scratch.BlockType.REPORTER,
            text: "number of search results",
          },
          {
            opcode: "getResultsJSON",
            blockType: Scratch.BlockType.REPORTER,
            text: "all search results as JSON",
          },
          {
            opcode: "getCurrentId",
            blockType: Scratch.BlockType.REPORTER,
            text: "current video ID",
          },
          {
            opcode: "getCurrentUrl",
            blockType: Scratch.BlockType.REPORTER,
            text: "current YouTube URL",
          },
        ],
        menus: {
          resultFields: {
            acceptReporters: true,
            items: [
              { text: "video ID", value: "id" },
              { text: "YouTube URL", value: "url" },
              { text: "title", value: "title" },
              { text: "channel", value: "channel" },
              { text: "thumbnail URL", value: "thumbnail" },
            ],
          },
        },
      };
    }

    setApiKey(args) {
      apiKey = String(args.KEY || "").trim();
    }

    async fetchYouTubeSearch(query, maxResults) {
      if (!apiKey) {
        console.warn("YouTube Music API: No API key set.");
        return [];
      }
      const clampedMax = Math.max(1, Math.min(25, Number(maxResults) || 5));
      const url = new URL("https://www.googleapis.com/youtube/v3/search");
      url.searchParams.set("part", "snippet");
      url.searchParams.set("type", "video");
      url.searchParams.set("videoCategoryId", "10");
      url.searchParams.set("maxResults", String(clampedMax));
      url.searchParams.set("q", String(query || ""));
      url.searchParams.set("key", apiKey);

      try {
        const res = await fetch(url.toString());
        if (!res.ok) {
          const errText = await res.text();
          console.error("YouTube Data API Error:", res.status, errText);
          return [];
        }
        const data = await res.json();
        const items = Array.isArray(data.items) ? data.items : [];
        return items.map((item) => {
          const id = item.id && item.id.videoId ? item.id.videoId : "";
          const snippet = item.snippet || {};
          const thumbs = snippet.thumbnails || {};
          const thumbUrl =
            (thumbs.high && thumbs.high.url) ||
            (thumbs.medium && thumbs.medium.url) ||
            (thumbs.default && thumbs.default.url) ||
            "";
          return {
            id,
            url: id ? `https://www.youtube.com/watch?v=${id}` : "",
            title: snippet.title || "",
            channel: snippet.channelTitle || "",
            thumbnail: thumbUrl,
          };
        });
      } catch (e) {
        console.error("YouTube Data API Fetch Failed:", e);
        return [];
      }
    }

    async searchSongs(args) {
      lastSearchResults = await this.fetchYouTubeSearch(args.QUERY, args.MAX);
    }

    async searchAndPlay(args) {
      const results = await this.fetchYouTubeSearch(args.QUERY, 1);
      lastSearchResults = results;
      if (results.length > 0 && results[0].id) {
        currentTitle = results[0].title;
        this.playVideoId({ ID: results[0].id });
      }
    }

    playVideoId(args) {
      const id = String(args.ID || "").trim();
      if (!id) return;
      currentVideoId = id;
      if (playerReady && player && typeof player.loadVideoById === "function") {
        player.loadVideoById(id);
      } else {
        pendingPlayId = id;
        loadYouTubeIframeAPI();
      }
    }

    pauseSong() {
      if (playerReady && player && typeof player.pauseVideo === "function") {
        player.pauseVideo();
      }
    }

    resumeSong() {
      if (playerReady && player && typeof player.playVideo === "function") {
        player.playVideo();
      }
    }

    stopSong() {
      if (playerReady && player && typeof player.stopVideo === "function") {
        player.stopVideo();
      }
    }

    setVolume(args) {
      const vol = Math.max(0, Math.min(100, Number(args.VOL) || 0));
      if (playerReady && player && typeof player.setVolume === "function") {
        player.setVolume(vol);
      }
    }

    seekTo(args) {
      const sec = Math.max(0, Number(args.SECONDS) || 0);
      if (playerReady && player && typeof player.seekTo === "function") {
        player.seekTo(sec, true);
      }
    }

    isPlaying() {
      if (!playerReady || !player || typeof player.getPlayerState !== "function") {
        return false;
      }
      return player.getPlayerState() === 1;
    }

    getCurrentTime() {
      if (!playerReady || !player || typeof player.getCurrentTime !== "function") {
        return 0;
      }
      return Math.round((player.getCurrentTime() || 0) * 100) / 100;
    }

    getDuration() {
      if (!playerReady || !player || typeof player.getDuration !== "function") {
        return 0;
      }
      return Math.round((player.getDuration() || 0) * 100) / 100;
    }

    getResultField(args) {
      const idx = Math.floor(Number(args.INDEX)) - 1;
      if (idx < 0 || idx >= lastSearchResults.length) return "";
      const item = lastSearchResults[idx];
      const field = String(args.FIELD || "id");
      return item[field] !== undefined ? item[field] : "";
    }

    getResultCount() {
      return lastSearchResults.length;
    }

    getResultsJSON() {
      return JSON.stringify(lastSearchResults);
    }

    getCurrentId() {
      return currentVideoId;
    }

    getCurrentUrl() {
      return currentVideoId
        ? `https://www.youtube.com/watch?v=${currentVideoId}`
        : "";
    }
  }

  Scratch.extensions.register(new YouTubeMusicAPIPlayer());
})(Scratch);
