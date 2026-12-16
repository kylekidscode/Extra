
(function (Scratch) {
    "use strict";

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("This extension requires unsandboxed mode.");
    }

    let stream = null;
    let audioContext = null;
    let analyser = null;
    let source = null;
    let recorder = null;

    let status = "stopped call";
    let dataURL = "";
    let speaking = false;
    let sensitivity = 0.035;

    let animation = null;
    let silenceFrames = 0;
    let audioChunks = [];
    let session = 0;

    function blobToDataURL(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

    function startRecording() {
        if (!stream || recorder) return;

        const mimeTypes = [
            "audio/webm;codecs=opus",
            "audio/webm",
            "audio/ogg;codecs=opus"
        ];

        const mimeType = mimeTypes.find(type =>
            MediaRecorder.isTypeSupported(type)
        );

        if (!mimeType) {
            status = "audio format unsupported";
            return;
        }

        audioChunks = [];

        recorder = new MediaRecorder(stream, {
            mimeType,
            audioBitsPerSecond: 64000
        });

        recorder.ondataavailable = event => {
            if (event.data && event.data.size > 0) {
                audioChunks.push(event.data);
            }
        };

        recorder.onstop = async () => {
            const currentSession = session;
            const chunks = audioChunks.slice();
            audioChunks = [];

            if (chunks.length) {
                try {
                    const blob = new Blob(chunks, {
                        type: mimeType
                    });

                    const result = await blobToDataURL(blob);

                    if (currentSession === session &&
                        stream && status === "listening") {
                        dataURL = result;
                    }
                } catch (error) {
                    console.error("Audio conversion failed:", error);
                }
            }

            recorder = null;
        };

        recorder.start();
    }

    function stopRecording() {
        if (recorder && recorder.state !== "inactive") {
            recorder.stop();
        }
    }

    function detectSpeech() {
        if (!analyser || !stream) return;

        const values = new Uint8Array(analyser.fftSize);
        analyser.getByteTimeDomainData(values);

        let sum = 0;

        for (const value of values) {
            const sample = (value - 128) / 128;
            sum += sample * sample;
        }

        const volume = Math.sqrt(sum / values.length);
        const detected = volume > sensitivity;

        if (detected) {
            silenceFrames = 0;

            if (!speaking) {
                speaking = true;
                dataURL = "";
                startRecording();
            }
        } else {
            silenceFrames++;

            // Require several quiet frames before ending a segment.
            if (silenceFrames > 12 && speaking) {
                speaking = false;
                stopRecording();
            }
        }

        animation = requestAnimationFrame(detectSpeech);
    }

    async function microphoneOn() {
        if (stream) return;

        if (!navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia) {
            status = "microphone unavailable";
            return;
        }

        try {
            session++;

            stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                },
                video: false
            });

            audioContext = new AudioContext();
            await audioContext.resume();

            analyser = audioContext.createAnalyser();
            analyser.fftSize = 1024;

            source = audioContext.createMediaStreamSource(stream);
            source.connect(analyser);

            status = "listening";
            dataURL = "";
            speaking = false;
            silenceFrames = 0;

            detectSpeech();

        } catch (error) {
            status = error.name === "NotAllowedError"
                ? "microphone permission denied"
                : "microphone error";

            console.error(error);
        }
    }

    function microphoneOff() {
        session++;

        if (animation !== null) {
            cancelAnimationFrame(animation);
            animation = null;
        }

        speaking = false;
        silenceFrames = 0;
        dataURL = "";

        stopRecording();

        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }

        if (audioContext) {
            audioContext.close().catch(() => {});
            audioContext = null;
        }

        analyser = null;
        source = null;
        recorder = null;
        audioChunks = [];

        status = "stopped call";
    }

    class MicrophoneDataExtension {
        getInfo() {
            return {
                id: "microphoneData",
                name: "Microphone Data",
                color1: "#D94C75",
                color2: "#BF355F",
                color3: "#A72A50",

                blocks: [
                    {
                        opcode: "turnOn",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "turn microphone on"
                    },
                    {
                        opcode: "turnOff",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "turn microphone off"
                    },
                    {
                        opcode: "getData",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "microphone data URL"
                    },
                    {
                        opcode: "getStatus",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "microphone status"
                    },
                    {
                        opcode: "isSpeaking",
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: "is microphone detecting speech?"
                    },
                    {
                        opcode: "setSensitivity",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "set voice detection sensitivity to [VALUE]",
                        arguments: {
                            VALUE: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 0.035
                            }
                        }
                    }
                ]
            };
        }

        turnOn() {
            microphoneOn();
        }

        turnOff() {
            microphoneOff();
        }

        getData() {
            return dataURL;
        }

        getStatus() {
            return status;
        }

        isSpeaking() {
            return speaking;
        }

        setSensitivity(args) {
            const value = Number(args.VALUE);

            if (Number.isFinite(value)) {
                sensitivity = Math.max(0.005, Math.min(0.5, value));
            }
        }
    }

    Scratch.extensions.register(new MicrophoneDataExtension());

})(Scratch);
