/*
   Created with ExtForge
   https://jwklong.github.io/extforge
*/
(async function (Scratch) {
    if (!Scratch.extensions.unsandboxed) {
        alert("This extension needs to be unsandboxed to run!");
        return;
    }

    const ExtForge = {
        Variables: new function () {
            this.raw_ = {};
            this.set = (name, value) => {
                this.raw_[name] = value;
            };
            this.get = (name) => {
                return this.raw_[name];
            };
        }
    };

    class Extension {
        getInfo() {
            return {
                id: "browsutils",
                name: "Browser Utils",
                color1: "#0084ff",
                blocks: [
                    /* 🔘 BUTTON BLOCK (CORRECT WAY) */
                    {
                        blockType: Scratch.BlockType.BUTTON,
                        text: "Credits",
                        opcode: "sayHi"
                    },

                    {
                        opcode: "showMessage",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "Show Message [TEXT]",
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "Hello World!"
                            }
                        }
                    },
                    {
                        opcode: "showPrompt",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "Show Input With Prompt [TEXT]",
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "What's your name?"
                            }
                        }
                    },
                    {
                        opcode: "lastAnswer",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "Last Input Answer",
                        arguments: {}
                    },
                    {
                        opcode: "confirmUser",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "Confirm With User [TEXT]",
                        arguments: {
                            TEXT: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "Is this extension cool?"
                            }
                        }
                    },
                    {
                        opcode: "didConfirm",
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: "Did user confirm?",
                        arguments: {}
                    },
                    {
                        opcode: "openLink",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "Open Link In New Tab [URL]",
                        arguments: {
                            URL: {
                                type: Scratch.ArgumentType.STRING,
                                defaultValue: "https://penguinmod.com"
                            }
                        }
                    },
                    {
                        opcode: "getFPS",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "User FPS",
                        arguments: {}
                    },
                    {
                        opcode: "setFPS",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "Set Max FPS [FPS]",
                        arguments: {
                            FPS: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 30
                            }
                        }
                    },
                    {
                        opcode: "setTurbo",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "Set Turbo Mode To [STATE]",
                        arguments: {
                            STATE: {
                                type: Scratch.ArgumentType.BOOLEAN
                            }
                        }
                    },
                    {
                        opcode: "isTurbo",
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: "Is Turbo Mode",
                        arguments: {}
                    }
                ]
            };
        }

        /* 🔘 BUTTON HANDLER */
        sayHi() {
            alert("This extension was made by: minecraftcoast. Hope you enjoy!");
        }

        // === Dialogs ===
        showMessage(args) {
            alert(String(args.TEXT));
        }

        showPrompt(args) {
            const ans = prompt(String(args.TEXT));
            ExtForge.Variables.set("Ans", ans ?? "");
        }

        lastAnswer() {
            return ExtForge.Variables.get("Ans") ?? "";
        }

        confirmUser(args) {
            ExtForge.Variables.set(
                "Confirm",
                confirm(String(args.TEXT))
            );
        }

        didConfirm() {
            return Boolean(ExtForge.Variables.get("Confirm"));
        }

        // === Open Link ===
        openLink(args) {
            let url = String(args.URL).trim();
            if (!url) return;

            if (!/^https?:\/\//i.test(url)) {
                url = "https://" + url;
            }

            window.open(url, "_blank");
        }

        // === Performance ===
        getFPS() {
            return Scratch.vm.runtime.frameLoop.framerate;
        }

        setFPS(args) {
            let fps = Number(args.FPS);
            fps = Math.max(1, Math.min(240, fps));
            Scratch.vm.runtime.frameLoop.setFramerate(fps);
        }

        setTurbo(args) {
            Scratch.vm.runtime.turboMode = Boolean(args.STATE);
        }

        isTurbo() {
            return Boolean(Scratch.vm.runtime.turboMode);
        }
    }

    // Defaults
    ExtForge.Variables.set("Ans", "");
    ExtForge.Variables.set("Confirm", false);

    Scratch.extensions.register(new Extension());
})(Scratch);
