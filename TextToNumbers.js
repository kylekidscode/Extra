/*
name: Text To Numbers
description: Encode Text Into Numbers
created by: Minecraftcoast
*/

(async function (Scratch) {
    const variables = {};

    if (!Scratch.extensions.unsandboxed) {
        alert("This extension needs to be unsandboxed to run!");
        return;
    }

    class Extension {
        getInfo() {
            return {
                id: "textNumberArrow",
                name: "Text ↔ Numbers (Arrow)",
                color1: "#00bd0d",
                blocks: [
                    {
                        opcode: "textToNumbersArrow",
                        text: "text → numbers [TEXT]",
                        blockType: Scratch.BlockType.REPORTER,
                        blockShape: Scratch.BlockShape.ARROW,
                        forceOutputType: Scratch.BlockShape.ARROW,
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "Hello"
                            }
                        }
                    },
                    {
                        opcode: "numbersToTextArrow",
                        text: "numbers → text [NUMBERS]",
                        blockType: Scratch.BlockType.REPORTER,
                        arguments: {
                            NUMBERS: {
                                shape: Scratch.BlockShape.ARROW,
                                check: Scratch.BlockShape.ARROW
                            }
                        }
                    },
                    {
                        opcode: "numbersToTextNormal",
                        text: "numbers → text (normal) [NUMBERS]",
                        blockType: Scratch.BlockType.REPORTER,
                        arguments: {
                            NUMBERS: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "72 101 108 108 111"
                            }
                        }
                    }
                ]
            };
        }

        // "Hello" → "72 101 108 108 111"
        async textToNumbersArrow(args) {
            const text = String(args.TEXT);
            return text
                .split("")
                .map(c => c.charCodeAt(0))
                .join(" ");
        }

        // Arrow input version
        async numbersToTextArrow(args) {
            return this._numbersToText(args.NUMBERS);
        }

        // Normal input version
        async numbersToTextNormal(args) {
            return this._numbersToText(args.NUMBERS);
        }

        // Shared converter
        _numbersToText(input) {
            const parts = String(input).trim().split(/\s+/);
            let result = "";

            for (const p of parts) {
                const n = Number(p);
                if (!isNaN(n)) {
                    result += String.fromCharCode(n);
                }
            }
            return result;
        }
    }

    Scratch.extensions.register(new Extension());
})(Scratch);
