/*
   Created with ExtForge
   https://jwklong.github.io/extforge
*/
(async function(Scratch) {
    const variables = {};


    if (!Scratch.extensions.unsandboxed) {
        alert("This extension needs to be unsandboxed to run!")
        return
    }

    const ExtForge = {
        Broadcasts: new function() {
            this.raw_ = {};
            this.register = (name, blocks) => {
                this.raw_[name] = blocks;
            };
            this.execute = async (name) => {
                if (this.raw_[name]) {
                    await this.raw_[name]();
                };
            };
        },

        Variables: new function() {
            this.raw_ = {};
            this.set = (name, value) => {
                this.raw_[name] = value;
            };
            this.get = (name) => {
                return this.raw_[name] ?? null;
            }
        },

        Vector: class {
            constructor(x, y) {
                this.x = x;
                this.y = y;
            }

            static from(v) {
                if (v instanceof ExtForge.Vector) return v
                if (v instanceof Array) return new ExtForge.Vector(Number(v[0]), Number(v[1]))
                if (v instanceof Object) return new ExtForge.Vector(Number(v.x), Number(v.y))
                return new ExtForge.Vector()
            }

            add(v) {
                return new Vector(this.x + v.x, this.y + v.y);
            }

            set(x, y) {
                return new Vector(x ?? this.x, y ?? this.y)
            }
        },

        Utils: {
            setList: (list, index, value) => {
                [...list][index] = value;
                return list;
            },
            lists_foreach: {
                index: [0],
                value: [null],
                depth: 0
            },
            countString: (x, y) => {
                return y.length == 0 ? 0 : x.split(y).length - 1
            }
        }
    }

    class Extension {
        getInfo() {
            return {
                "id": "mcutils",
                "name": "cool utils of a guy",
                "color1": "#43a800",
                "blocks": [{
                    "opcode": "block_b8b46c4cb6c657d9",
                    "text": "π",
                    "blockType": "reporter",
                    "arguments": {}
                }, {
                    "opcode": "block_2fa0ef1f853d1483",
                    "text": "𝑒",
                    "blockType": "reporter",
                    "arguments": {}
                }, {
                    "opcode": "block_d7c88d6bfc77b833",
                    "text": "∞",
                    "blockType": "reporter",
                    "arguments": {}
                }, {
                    "opcode": "block_b42e3a773e1f6d03",
                    "text": "max fps",
                    "blockType": "reporter",
                    "arguments": {}
                }, {
                    "opcode": "block_a4ede8f75724728b",
                    "text": "𝜏",
                    "blockType": "reporter",
                    "arguments": {}
                }, {
                    "opcode": "block_7e983831d01741ec",
                    "text": "φ",
                    "blockType": "reporter",
                    "arguments": {}
                }, {
                    "opcode": "block_81b896028a5f6cec",
                    "text": "turbo mode on?",
                    "blockType": "Boolean",
                    "arguments": {}
                }, {
                    "opcode": "block_42039d7c18f2450c",
                    "text": "set turbo mode to [c6144764297ea51e]",
                    "blockType": "command",
                    "arguments": {
                        "c6144764297ea51e": {
                            "type": "Boolean"
                        }
                    }
                }, {
                    "opcode": "block_52e8048e71458788",
                    "text": "set max fps to [00432fc0dd4fcc9b]",
                    "blockType": "command",
                    "arguments": {
                        "00432fc0dd4fcc9b": {
                            "type": "number",
                            "defaultValue": 0
                        }
                    }
                }, {
                    "opcode": "block_53db03f01b9356e2",
                    "text": "project running?",
                    "blockType": "Boolean",
                    "arguments": {}
                }, {
                    "opcode": "block_551b4a53c6f58861",
                    "text": "log [08a7e418efb6a33f] [7d118e0291c5a32d]",
                    "blockType": "reporter",
                    "arguments": {
                        "08a7e418efb6a33f": {
                            "type": "number",
                            "defaultValue": 2
                        },
                        "7d118e0291c5a32d": {
                            "type": "number",
                            "defaultValue": 1
                        }
                    }
                }, {
                    "opcode": "block_2f5746cb943780cf",
                    "text": "random boolean",
                    "blockType": "Boolean",
                    "arguments": {}
                }, {
                    "opcode": "block_dc9a1023c93286b0",
                    "text": "keys pressed",
                    "blockType": "reporter",
                    "arguments": {}
                }, {
                    "opcode": "block_12903ef5f16db4c0",
                    "text": "repeat [db813788a602ceb2] [3c19480aec47d306] times",
                    "blockType": "reporter",
                    "arguments": {
                        "db813788a602ceb2": {
                            "type": "string",
                            "defaultValue": "ABC"
                        },
                        "3c19480aec47d306": {
                            "type": "number",
                            "defaultValue": 5
                        }
                    }
                }, {
                    "opcode": "block_0ef68ce7074ed9c2",
                    "text": "notify [19cdab96c2a228f8]",
                    "blockType": "command",
                    "arguments": {
                        "19cdab96c2a228f8": {
                            "type": "string",
                            "defaultValue": "Hello World!"
                        }
                    }
                }, {
                    "opcode": "block_d78bc5c06c7d1b18",
                    "text": "ask [7ff36d161e7d0c91] with default awnser [a7ed70b0d9f38518] and return response",
                    "blockType": "reporter",
                    "arguments": {
                        "7ff36d161e7d0c91": {
                            "type": "string",
                            "defaultValue": "What's your name?"
                        },
                        "a7ed70b0d9f38518": {
                            "type": "string",
                            "defaultValue": "jimmy"
                        }
                    }
                }, {
                    "opcode": "block_39f2c8f5ef151f04",
                    "text": "confirm [010684a47f6b3d4a] with user",
                    "blockType": "Boolean",
                    "arguments": {
                        "010684a47f6b3d4a": {
                            "type": "string"
                        }
                    }
                }, {
                    "opcode": "block_4c3d8c9876cdf48f",
                    "text": "increment counter",
                    "blockType": "command",
                    "arguments": {}
                }, {
                    "opcode": "block_c5782cbd1176c15a",
                    "text": "reset counter",
                    "blockType": "command",
                    "arguments": {}
                }, {
                    "opcode": "block_3311c85bcfb3e7c1",
                    "text": "decrement counter",
                    "blockType": "command",
                    "arguments": {}
                }, {
                    "opcode": "block_4e37d33d82aa8244",
                    "text": "get counter",
                    "blockType": "reporter",
                    "arguments": {}
                }]
            }
        }
        async block_b8b46c4cb6c657d9(args) {
            return (("3.141592653589793238462643383279502884197169399375105820974944592307816406286208998628034825342117067982148086513282306647093844609550582231725359408128481117450284102701938521105559644622948954930381964428810975665933446128475648233786783165271201909145648566923460348610454326648213393607260249141273724587006606315588174881520920962829254091715364367892590360011330530548820466521384146951941511609433057270365759591953092186117381932611793105118548074462379962749567351885752724891227938183011949129833673362440656643086021394946395224737190702179860943702770539217176293176752384674818467669405132000568127145263560827785771342757789609173637178721468440901224953430146549585371050792279689258923542019956112129021960864034418159813629774771309960518707211349999998372978049951059731732816096318595024459455346908302642522308253344685035261931188171010003137838752886587533208381420617177669147303598253490428755468731159562863882353787593751957781857780532171226806613001927876611195909216420198938095257201065485863278865936153381827968230301952035301852968995773622599413891249721775283479131515574857242454150695950829533116861727855889075098381754637464939319255060400927701671139009848824012858361603563707660104710181942955596198946767837449448255379774726847104047534646208046684259069491293313677028989152104752162056966024058038150193511253382430035587640247496473263914199272604269922796782354781636009341721641219924586315030286182974555706749838505494588586926995690927210797509302955321165344987202755960236480665499119881834797753566369807426542527862551818417574672890977772793800081647060016145249192173217214772350141441973568548161361157352552133475741849468438523323907394143334547762416862518983569485562099219222184272550254256887671790494601653466804988627232791786085784383827967976681454100953883786360950680064225125205117392984896084128488626945604241965285022210661186306744278622039194945047123713786960956364371917287467764657573962413890865832645995813390478027590099465764078951269468398352"))
        }
        async block_2fa0ef1f853d1483(args) {
            return (("2.7182818284590452353602874713526624977572470936999595749669676277240766303535475945713821785251664274"))
        }
        async block_d7c88d6bfc77b833(args) {
            return (("Infinity"))
        }
        async block_b42e3a773e1f6d03(args) {
            return (Scratch.vm.runtime.frameLoop.framerate)
        }
        async block_a4ede8f75724728b(args) {
            return (("6.2831853071795864769252867665590057683943387987502116419498891846156328125724179972560696506842341359."))
        }
        async block_7e983831d01741ec(args) {
            return (("1.6180339887498948482045868343656381177203091798057628621354486227052604628189024497072072041893911374"))
        }
        async block_81b896028a5f6cec(args) {
            return (Scratch.vm.runtime.turboMode)
        }
        async block_42039d7c18f2450c(args) {
            Scratch.vm.runtime.turboMode = args["c6144764297ea51e"];
        }
        async block_52e8048e71458788(args) {
            Scratch.vm.runtime.frameLoop.setFramerate(args["00432fc0dd4fcc9b"]);
        }
        async block_53db03f01b9356e2(args) {
            return ((Scratch.vm.runtime.threads.length > 0))
        }
        async block_551b4a53c6f58861(args) {
            return ((Math.log(args["7d118e0291c5a32d"]) / Math.log(args["08a7e418efb6a33f"])))
        }
        async block_2f5746cb943780cf(args) {
            return ((Math.random() > .5))
        }
        async block_dc9a1023c93286b0(args) {
            return (String.prototype.concat(String("[\""), String.prototype.concat((Scratch.vm.runtime.ioDevices.keyboard.getAllKeysPressed().join(("\",\""))), String("\"]"))))
        }
        async block_12903ef5f16db4c0(args) {
            return ((args["db813788a602ceb2"].repeat(args["3c19480aec47d306"])))
        }
        async block_0ef68ce7074ed9c2(args) {
            eval(String.prototype.concat(String("alert(\""), String.prototype.concat(args["19cdab96c2a228f8"], String("\")"))))
        }
        async block_d78bc5c06c7d1b18(args) {
            return (eval(String.prototype.concat(String("prompt(\""), String.prototype.concat(String.prototype.concat(args["7ff36d161e7d0c91"], String.prototype.concat(String("\",\""), args["a7ed70b0d9f38518"])), String("\")")))))
        }
        async block_39f2c8f5ef151f04(args) {
            return (eval(String.prototype.concat(String("confirm(\""), String.prototype.concat(args["010684a47f6b3d4a"], String("\")")))))
        }
        async block_4c3d8c9876cdf48f(args) {
            ExtForge.Variables.set("counter", (ExtForge.Variables.get("counter") +
                (1)))
        }
        async block_c5782cbd1176c15a(args) {
            ExtForge.Variables.set("counter", Scratch.Cast.toNumber((0)))
        }
        async block_3311c85bcfb3e7c1(args) {
            ExtForge.Variables.set("counter", (ExtForge.Variables.get("counter") -
                (1)))
        }
        async block_4e37d33d82aa8244(args) {
            return (ExtForge.Variables.get("counter"))
        }
    }

    let extension = new Extension();
    // code compiled from extforge

    Scratch.extensions.register(extension);
})(Scratch);
