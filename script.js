
/* HTML ELEMENTS */
const sceneBackground = document.querySelector(".scene-background");
const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-button");

const dialogueBox = document.getElementById("dialogue-box");
const dialogueText = document.getElementById("dialogue-text");
const continueButton = document.getElementById("continue-button");

const choicesContainer = document.getElementById("choices-container");

const endingScreen = document.getElementById("ending-screen");
const replayButton = document.getElementById("replay-button");

const audioSettingsButton = document.getElementById("audio-settings-button");
const audioSettingsPanel = document.getElementById("audio-settings-panel");

const musicVolumeSlider = document.getElementById("music-volume");
const effectsVolumeSlider = document.getElementById("effects-volume");

const characterContainer = document.getElementById("character-container");

/* AUDIO */

    // bg music
    const backgroundMusic = new Audio("assets/audio/snowman.mp3");
    backgroundMusic.loop = true;
    // snow ambience
    const fallingSnow = new Audio("assets/audio/falling-snow.mp3");
    fallingSnow.loop = true;
    // sfx
    const snowFootsteps = new Audio("assets/audio/snow-footsteps.mp3");
    const owlHoot = new Audio("assets/audio/hoot.mp3");
    const doorOpen = new Audio("assets/audio/door-open.mp3");
    const leavesRustling = new Audio("assets/audio/leaves-rustling.mp3");
    const uiClick = new Audio("assets/audio/ui-click.mp3");


        // volume levels
        let musicVolume = 0.25;
        let effectsVolume = 0.50;

        backgroundMusic.volume = musicVolume;
        fallingSnow.volume = effectsVolume;


        // play sfx
        function playSound(sound) {

            sound.currentTime = 0;
            sound.volume = effectsVolume;

            sound.play().catch(function(error) {
                console.log("Audio playback failed:", error);
            });

        }

        /* AUDIO CONTROLS */

        // open/close settings
        audioSettingsButton.addEventListener("click", function() {
            playSound(uiClick);

            audioSettingsPanel.hidden = !audioSettingsPanel.hidden;

        });


            // change volume slider
            musicVolumeSlider.addEventListener("input", function() {

                musicVolume = musicVolumeSlider.value / 100;

                backgroundMusic.volume = musicVolume;

            });

            // change sfx slider
            effectsVolumeSlider.addEventListener("input", function() {

                effectsVolume = effectsVolumeSlider.value / 100;

                fallingSnow.volume = effectsVolume;

            });

    /* STORY VARIABLES */
    // animals joining mitten
    let companions = [];

    // scene tracking
    let currentScene = 0;
        let endingStartIndex = null;


    /* HELPER FUNCTIONS */
    // animal names
    function getCompanionNames() {

        return companions.map(function(animal) {
            return animal.name;
        });
    }

    function getCompanionPhrase() {

        if (companions.length === 0) {
            return "alone";
        }

        return "with its friends";

    }

/* BACKGROUND */

function changeBackground(image) {
    if (sceneBackground.dataset.currentBackground === image) {
        return;
    }

    // fade out
    sceneBackground.classList.add("fade-out");

    setTimeout(function() {
        sceneBackground.style.backgroundImage =
            `url("assets/images/backgrounds/${image}")`;

        sceneBackground.dataset.currentBackground = image;

        sceneBackground.classList.remove("fade-out");
    }, 800);
}


function showCharacter(characters) {

    characterContainer.innerHTML = "";

    if (typeof characters === "function") {
        characters = characters();
    }

    if (!characters) {
        characterContainer.hidden = true;
        return;
    }

    if (!Array.isArray(characters)) {
        characters = [characters];
    }

    // character images
    characters.forEach(function(character) {
        const sprite = document.createElement("img");

        sprite.src =
            `assets/images/characters/${character.name}.png`;

        sprite.alt = "";
        sprite.className =
            `character-sprite ${character.position || "center"}`;

        sprite.onerror = function() {
            console.error("Could not load character image:", sprite.src);
        };
        characterContainer.appendChild(sprite);
    });
    characterContainer.hidden = false;
}

/* DIALOGUE */

function showDialogue(text) {

    dialogueText.textContent = text;

    dialogueBox.hidden = false;
    choicesContainer.hidden = true;

}

/* CHOICES */

function showChoices(choices) {

    dialogueBox.hidden = true;
    choicesContainer.hidden = false;

    choicesContainer.innerHTML = "";

    choices.forEach(function(choice) {

        const button = document.createElement("button");

        button.textContent = choice.text;
        button.classList.add("choice-button");

        button.addEventListener("click", function() {
            playSound(uiClick);

            if ("character" in choice) {
    showCharacter(choice.character);
}

if (choice.action) {
    choice.action();
}
if (choice.background) {
    changeBackground(choice.background);
}
const response = typeof choice.response === "function"
    ? choice.response()
    : choice.response;

showDialogue(response);

        });
        choicesContainer.appendChild(button);
    });
}

// STORY

const story = [
    {
        type: "dialogue",
        text: "On a snowy Christmas Eve evening, families hurried home with bags of presents and all sorts of treats.",
        background: "village.png"
    },
    {
        type: "dialogue",
        text: "Among them was a little girl walking home with her parents after a day of shopping, wearing her favorite pair of bright red mittens.",
        background: "village.png"
    },
    {
        type: "dialogue",
        text: "But as the family walked along the snowy path, one little mitten slipped from the girl's hand. It landed softly under a tall evergreen tree.",
        background: "cabin-day.png",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        text: "She didn't notice, and soon, the sound of footsteps faded into the distance.",
        background: "cabin-day.png",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        text: "The little mitten was all alone!",
        background: "forest-tree.png",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        text: "It seemed that the mitten was lost now. But perhaps someone in these snowy woods could help.",
        background: "forest-tree.png",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        text: "The little mitten sat quietly under the tree, watching snowflakes fall and drift around it.",
        background: "forest-tree.png",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        text: "Suddenly, a small bunny came hopping through the snow.",
        background: "forest-tree.png",
        sound: snowFootsteps,
        character: {
            name: "bibi",
            position: "left"
        }
    },
    {
        type: "dialogue",
        text: "\"Hello there!\" the bunny chirped.",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ]
    },
    {
        type: "dialogue",
        text: "Her name was Bibi, and she had never seen a mitten sitting all by itself in the forest before.",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ]
    },

    {
        type: "dialogue",
        text: "She picked it up gently, brushing away the snow.",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ]
    },
    {
        type: "dialogue",
        text: "\"Oh no! You're freezing!\"",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ]
    },
    {
        type: "dialogue",
        text: "Bibi glanced toward her cozy little burrow under the pine tree.",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ]
    },
    {
        type: "dialogue",
        text: "\"Would you like to come inside for a little while? I have some pine needle tea!\"",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ]
    },
    {
        type: "choice",
        choices: [
            {
                text: "Accept Bibi's invitation",
                background: "bunny-burrow.png",
                response: "Bibi smiled and happily carried the mitten into her burrow. Inside, little candles flickered and soft blankets were laid around. \"Make yourself comfortable!\" Bibi said.",  
                character: [
                    {
                    name: "mitten",
                    position: "center"
                    },
                    {
                    name: "bibi",
                    position: "left"
                    }
                ],
                action: function() {
                    companions.push({
                        id: "bibi",
                        name: "Bibi"
                    });
                }          
            },
            {
                text: "Decline Bibi's invitation",
                background: "forest-bunny.png",
                response: "The mitten appreciated Bibi's kindness, but it was eager to find its way home. Bibi nodded understandingly. \"Of course! Just be careful. The snow can be very slippery!\"",
                character: [
                {
                name: "mitten",
                position: "center"
                },
                {
                name: "bibi",
                position: "left"
                }
                ], 
                action: function() {
                }
            }
        ]
    },
    {
        type: "dialogue",
        text: "After a little rest, Bibi pointed toward a winding path leading further into the woods.",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ],
        condition: function() {
            return companions.some(animal => animal.id === "bibi");
        }
    },
    {
        type: "dialogue",
        text: "\"I think I saw some lights over that way. I'll come with you!\"",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ],  
        condition: function() {
            return companions.some(animal => animal.id === "bibi");
        }
    },
    {
        type: "dialogue",
        text: "With a little wave from Bibi, the mitten continued along the snowy path.",
        background: "forest-bunny.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "bibi",
            position: "left"
            }
        ],
        condition: function() {
            return !companions.some(animal => animal.id === "bibi");
        },
        sound: snowFootsteps
    },
    {
        type: "dialogue",
        text: "As the mitten wandered further into the forest, the evening sky grew darker. Little stars began to shine above the snowy treetops.",
        background: "forest-owl.png",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        text: "A quiet hoot came from a nearby branch. \"Hoo...and where might you be going?\" The mitten looked up to find a round owl wearing a pair of tiny glasses.",
        sound: owlHoot,
        background: "forest-owl.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "oliver",
            position: "right"
            }
        ]
    },
    {
        type: "dialogue",
        text: "His name was Oliver. He had lived in the forest for many winters and knew its paths better than anyone.",
        background: "forest-owl.png", 
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "oliver",
            position: "right"
            }
        ]     
    },
    {
        type: "dialogue",
        text: "\"Are you lost?\" Oliver asked curiously, adjusting his glasses.",
        background: "forest-owl.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "oliver",
            position: "right"
            }
        ]   
    },
    {
        type: "dialogue",
        text: "The mitten gave a little wiggle.",
        background: "forest-owl.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "oliver",
            position: "right"
            }
        ]
    },
    {
        type: "dialogue",
        text: "\"I thought so! I believe I know where you need to go,\" the owl hooted. \"There's a cottage near the edge of the forest, decorated with Christmas lights!\"",
        background: "forest-owl.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "oliver",
            position: "right"
            }
        ]
    },
    {
        type: "dialogue",
        text: "Oliver pointed one wing toward the distant trees. \"But it is getting rather late. Would you like me to come with you?\"",
        background: "forest-owl.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
            name: "oliver",
            position: "right"
            }
        ]
    },
    {
        type: "choice",
        choices: [
            {
                text: "Accept Oliver's help",
                background: "forest-owl.png",
                character: [
                    {
                    name: "mitten",
                    position: "center"
                    },
                    {
                    name: "oliver",
                    position: "right"
                    }
                ],
                response: "Oliver pointed out a hidden path beneath the snow. \"Follow the little row of pine trees. They will lead you in the right direction!\" The mitten felt much more hopeful. With Oliver by its side, the journey seemed a little less lonely. \"I'll make sure you get there safely!\" Oliver promised.",
                action: function() {
                    companions.push({
                        id: "oliver",
                        name: "Oliver"
                    });
                }
            },
            {
                text: "Decline Oliver's help",
                background: "forest-owl.png",
                character: [
                    {
                    name: "mitten",
                    position: "center"
                    },
                    {
                    name: "oliver",
                    position: "right"
                    }
                ],
                response: "The mitten appreciated Oliver's help, but it wanted to stop and rest for a bit. Oliver nodded and watched over the mitten as it settled under the tree. \"Get some sleep! A little rest is always helpful.\"",
                action: function() {
                }
            }
        ]
    },

    {
        type: "dialogue",
        text: "After a short nap, the mitten continued on its way, now feeling refreshed.",
        condition: function() {
            return !companions.some(animal => animal.id === "oliver");
        },
        sound: snowFootsteps,
        background: "forest-owl.png",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        text: function() {
            if (companions.length === 0) {
                return "The mitten continued through the forest alone, following the winding paths between the snowy trees.";
            }
            return "The mitten continued through the forest with its friends, following the winding paths between the snowy trees.";
        },
        background: "forest-fox.png",
        character: function() {
            if (companions.length === 0) {
                return {
                    name: "mitten",
                    position: "center"
                };
            }
        return companions.map(function(animal, index) {
            return {
                name: animal.id,
                position: index === 0 ? "left" : "right"
            };
            }).concat({
                name: "mitten",
                position: "center"
            });
        }
    },
    {
        type: "dialogue",
        text: "Suddenly, a pair of bright eyes appeared from behind a bush.",
        background: "forest-fox.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
                name: "felix",
                position: "right"
            }
        ]
    },
    {
        type: "dialogue",
        text: "\"Oh hello! What have we here?\" Out popped a cheerful orange fox with a green knitted scarf.",
        sound: leavesRustling,
        background: "forest-fox.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
                name: "felix",
                position: "right"
            }
        ]   
    },
    {
        type: "dialogue",
        text: "His name was Felix, and he seemed very pleased to have found someone to talk to.",
        background: "forest-fox.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
                name: "felix",
                position: "right"
            }
        ]   
    },
    {
        type: "dialogue",
        text: "\"A little mitten, lost in the woods? Now that's unusual!\" Felix circled the mitten curiously before giving it a friendly grin.",
        background: "forest-fox.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
                name: "felix",
                position: "right"
            }
        ]   
    },
    {
        type: "dialogue",
        text: "\"Are you looking for the way out? I know a shortcut! I can get you to the edge of the forest in no time!\" He pointed his nose toward a narrow path between the trees.",
        background: "forest-fox.png",
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
                name: "felix",
                position: "right"
            }
        ]   
    },
    {
        type: "choice",
        choices: [
            {
                text: "Accept Felix's shortcut",
                background: "forest-end.png",
                character: [ 
                    {
                    name: "mitten",
                    position: "center"
                    },
                    {
                        name: "felix",
                        position: "right"
                    }
                ],
                response: "Felix bounced ahead, stopping every so often to point out interesting things along the way. \"Look! A pinecone! And there's a bunny footprint! And I think I smell cookies!\"",

                action: function() {
                    companions.push({
                        id: "felix",
                        name: "Felix"
                    });
                }
            },
            {
                text: "Decline Felix's shortcut",
                background: "forest-fox.png",
                character: [ 
                    {
                    name: "mitten",
                    position: "center"
                    },
                    {
                        name: "felix",
                        position: "right"
                    }
                ],
                response: "The mitten hesitated. Felix seemed friendly, but perhaps a familiar path was a safer choice. Felix shrugged with a playful smile. \"That's okay! Suit yourself! Just don't take too long—it's Christmas Eve!\" With a flick of his tail, Felix disappeared between the trees.",

                action: function() {
                    playSound(leavesRustling);
                }
            }

        ]
    },
    {
        type: "dialogue",
        background: "forest-end.png",
        text: "Felix bounded ahead, guiding the mitten and its friends through the winding trees. Before long, the trees began to thin, and a faint glow appeared in the distance. \"See? I told you I knew the way!\"",
        condition: function() {
            return companions.some(animal => animal.id === "felix");
        },
        character: [
            {
            name: "mitten",
            position: "center"
            },
            {
                name: "felix",
                position: "right"
            }
        ]
    },
    {
        type: "dialogue",
        background: "forest-fox.png",
        text: "The mitten continued along the safer path, determined to find its way home.",
        condition: function() {
            return !companions.some(animal => animal.id === "felix");
        },
        character: [
            {
            name: "mitten",
            position: "center"
            }
        ]
    },
    {
        type: "dialogue",
        background: "forest-end.png",
        text: function() {
            if (companions.length === 0) {
                return "At last, the mitten was out of the forest.";
            }
            return "At last, the mitten and its friends were out of the forest.";
        }
    },
    {
        type: "dialogue",
        background: "cabin-night.png",
        text: "Beyond the snowy branches stood a little cottage, its windows glowing with warm lights and its walls sparkling with colorful Christmas lights.",
        character: null
    },
    {
        type: "dialogue",
        background: "cabin-night.png",
        text: "The mitten recognized the place immediately. It was home!",
        character: null
    },
    {
        type: "dialogue",
        background: "cabin-night.png",
        text: "But the little girl wasn't outside, and the cottage was quiet. The mitten wondered how it would ever get back inside.",
        character: null
    },
    {
        type: "dialogue",
        background: "cabin-night.png",
        text: "But after a minute, the front door began to open. The girl stepped outside, holding a little lantern.",
        sound: doorOpen,
        character: null
    },
    {
        type: "dialogue",
        background: "cabin-night.png",
        text: "\"Wait...my mitten!\" She rushed forward and scooped up the little red mitten. \"I thought I'd lost you forever!\"",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "dialogue",
        background: "cabin-night.png",
        text: "The mitten wiggled happily as the girl slipped it back onto her hand.",
        character: {
            name: "mitten",
            position: "center"
        }
    },
    {
        type: "ending"
    }

];


/* STORY ENDINGS */

function getEndingScenes() {
    const count = companions.length;

    // ENDING A: THREE HELPERS
    if (count === 3) {
        return [
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "Then, she noticed the three little visitors standing nearby. \"Oh! Hello there! Would you like some treats?\"",
                character: [
                    {
                        name: "mitten",
                        position: "center"
                    },
                    {
                        name: "bibi",
                        position: "left"
                    },
                    {
                        name: "oliver",
                        position: "top"
                    },
                    { 
                        name: "felix",
                        position: "right"
                    }    
                ]
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "Bibi's ears perked up, Oliver blinked sleepily, and Felix's tail wagged.",
                character: [
                    {
                        name: "mitten",
                        position: "center"
                    },
                    {
                        name: "bibi",
                        position: "left"
                    },
                    {
                        name: "oliver",
                        position: "top"
                    },
                    { 
                        name: "felix",
                        position: "right"
                    }    
                ]
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "The girl rushed inside before returning with a basket of treats, water, and blankets for the woodland animals."
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "\"Thank you for helping my mitten come back home!\" she said gratefully."
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "And so, the little mitten returned home just in time for Christmas with three new friends!"
            }
        ];
    }


    // ENDING B: TWO HELPERS
    if (count === 2) {
        const names = getCompanionNames();
        const characters = companions.map(function(helper, index) {
    return {
        name: helper.id,
        position: index === 0 ? "left" : "right"
    };
});

        return [
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "Then, she noticed two little visitors standing nearby and watching curiously from the snow.",
                character: characters
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "\"Did you two look after my mitten?\" she asked.",
                character: characters
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: names.join(" and ") + " exchanged a glance. They didn't say anything, but their happy faces gave it away.",
                character: characters
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "The girl smiled and waved. \"Thank you! Merry Christmas!\"",
                character: characters
            },
            {
                type: "dialogue",
                background: "cabin-night.png",
                text: "The mitten felt warm and happy once again. It had found its way home, and it had made some wonderful friends!"
            }
        ];
    }


    // ENDING C: ONE HELPER
    if (count === 1) {
        const helper = companions[0];
        let gesture = "";
        if (helper.id === "bibi") {
            gesture = "twitched her nose";
        }
        else if (helper.id === "oliver") {
            gesture = "fluttered his wing";
        }
        else if (helper.id === "felix") {
            gesture = "swished his tail";
        }
        return [
            {
                type: "dialogue",
                background: "forest-fox.png",
                text: "Then, she noticed " + helper.name + " peeking out from behind a nearby tree.",
                character: {
                    name: helper.id,
                    position: "right"
                }
            },
            {
                type: "dialogue",
                background: "forest-fox.png",
                text: "\"Did you bring my mitten all the way here?\" the girl asked.",
                character: {
                    name: helper.id,
                    position: "right"
                }
            },
            {
                type: "dialogue",
                background: "forest-fox.png",
                text: helper.name + " " + gesture + " before turning and heading back into the forest.",
                character: {
                    name: helper.id,
                    position: "right"
                }
            },
            {
                type: "dialogue",
                background: "forest-fox.png",
                text: "\"Thank you! Merry Christmas!\" the girl called out."
            }
        ];
    }


    // ENDING D: ZERO HELPERS
    return [
        {
            type: "dialogue",
            background: "forest-fox.png",
            text: "It had made it home, all by itself!",
            character: {
                name: "mitten",
                position: "center"
            }
        },
        {
            type: "dialogue",
            background: "forest-fox.png",
            text: "Nearby, a rabbit, an owl, and a fox peeked out from between the trees, all watching the reunion as the girl headed back inside the cottage.",
            character: [
                {
                    name: "bibi",
                    position: "left"
                },
                {
                    name: "oliver",
                    position: "top"
                },
                {
                    name: "felix",
                    position: "right"
                }
            ]
        },
        {
            type: "dialogue",
            background: "forest-fox.png",
            text: "The mitten was safely home again."
        }
    ];
}


/* STORY PROGRESSION */

function continueStory() {
    if (currentScene >= story.length) {
        dialogueBox.hidden = true;
        choicesContainer.hidden = true;
        endingScreen.hidden = false;
        return;
    }

const scene = story[currentScene];
currentScene++;

if (scene.condition && !scene.condition()) {
    continueStory();
    return;
}

if (scene.background) {
    changeBackground(scene.background);
}
if ("character" in scene) {
    showCharacter(scene.character);
}

if (scene.type === "dialogue") {

if (scene.sound) {
    playSound(scene.sound);
}

const text = typeof scene.text === "function"
    ? scene.text()
    : scene.text;

showDialogue(text);
    }

    else if (scene.type === "choice") {

        showChoices(scene.choices);

    }
    else if (scene.type === "ending") {

        const ending = getEndingScenes();

        endingStartIndex = currentScene;

        story.splice(currentScene, 0, ...ending);

        continueStory();

    }

}


/* START SCREEN */

dialogueBox.hidden = true;

startButton.addEventListener("click", function() {
    playSound(uiClick);


    // start music
    backgroundMusic.play().catch(function(error) {
        console.log("Background music could not play:", error);
    });

    fallingSnow.play().catch(function(error) {
        console.log("Snowfall ambience could not play:", error);
    });


    startScreen.classList.add("fade-out");


    setTimeout(function() {

        startScreen.hidden = true;

        continueStory();

        dialogueBox.classList.add("fade-in");

    }, 1200);

});

continueButton.addEventListener("click", function() {

    continueStory();

});

/* REPLAY BUTTON */

replayButton.addEventListener("click", function() {
    playSound(uiClick);

    if (endingStartIndex !== null) {

        story.splice(
            endingStartIndex,
            story.length - endingStartIndex
        );

    }

    // reset the story
    currentScene = 0;
    companions = [];
    endingStartIndex = null;
    showCharacter(null);

    endingScreen.hidden = true;

    continueStory();

});
