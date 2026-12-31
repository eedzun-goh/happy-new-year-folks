// Goh Ee Dzun - Happy New Year, Folks.

// Find the universe
const universe = document.getElementById("universe");

// Draw with stardust
const stardust = universe.getContext("2d");

// Find the message & buttons
const message = document.getElementById("message");
const sky = document.getElementById("sky");
const reboot = document.getElementById("reboot");
const surprise = document.getElementById("surprise");
const buttons = document.querySelectorAll("button");

// Ocean blue felt more alive than plain black.
// A little lemon gold to keep the universe warm.
const night = {
    background: "#152B48",
    text: "#FFF0C4",
    land: "#FFF39A",
    green: "#BDEB8B",
    stem: "#A9C89B",
    whale: "#9AF4EF",
    sea: "#83D5DF",
    ufo: "#FFBD83",
    pink: "#FF91AD",
    purple: "#DDB5FF",
    red: "#FF7474",
    gold: "#FFF39A",
    rocket: "#C5DBFF",
    cat: "#FFF3CC",
    star: "#729BA6",
    floor: "#527C89",

    // Tropical visitors (our legendary fruits)
    durianGreen: "#A9C89B",
    mangosteenPurple: "#DDB5FF",
    rambutanPink: "#FF91AD",
    mangoGold: "#FFF39A",
    coconutPeach: "#FFBD83",
    starfruitCoral: "#FF7474",

    // Flag colours of two countries connected to my life (Malaysia & Ireland)
    flagRed: "#FF7185",
    flagBlue: "#8CAEFF",
    flagYellow: "#FFE36C",
    flagGreen: "#65E5A0",
    flagWhite: "#FFF9E9",
    flagOrange: "#FFAA65"
};

// A softer, fresher universe.
// Even outer space deserves a little sunshine.
const day = {
    background: "#EAF6FC",
    text: "#193E59",
    land: "#20794D",
    green: "#419326",
    stem: "#65A66D",
    whale: "#4CA7AC",
    sea: "#1457AC",
    ufo: "#E49B68",
    pink: "#D87599",
    purple: "#9581C5",
    red: "#DB7C79",
    gold: "#C5A044",
    rocket: "#648BC7",
    cat: "#B28D70",
    star: "#7896B0",
    floor: "#79A99A",

    // Tropical visitors (cute tropical baby aliens)
    durianGreen: "#65A66D",
    mangosteenPurple: "#9581C5",
    rambutanPink: "#D87599",
    mangoGold: "#C5A044",
    coconutPeach: "#E49B68",
    starfruitCoral: "#DB7C79",

    // The colours of two countries
    flagGreen: "#20A66F",
    flagWhite: "#FFFFFF",
    flagOrange: "#F29442",
    flagRed: "#E85D78",
    flagBlue: "#397FD4",
    flagYellow: "#E5B52D"
};

// Keep track of the universe
let currentPalette = night;
let isDay = false;
let time = 0;
let previousFrame = 0;
let lastFirework = 0;
let mapStart = -100;
let rebootStart = -1;
let opacity = 1;
let themeClicks = 0;
let dayAmount = 0;

// Things that live in our universe
let particles = [];
let extraStars = [];
let flowers = [];
let travellers = [];
let visitors = [];
let celebrations = [];

// It will generate a random number between two values
function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

// This will pick a random item from an array
function randomItem(items) {
    let index = Math.floor(Math.random() * items.length);
    return items[index];
}

// It will keep a number within a certain range
function clamp(number, min, max) {
    return Math.max(min, Math.min(max, number));
}

// Let there be stars
const stars = [];

for (let i = 0; i < 135; i++) {
    let star = {
        x: randomBetween(0, 640),
        y: randomBetween(0, 460),
        phase: randomBetween(0, Math.PI * 2)
    };

    stars.push(star);
}

// Who says whales can only swim in oceans?
// That's our Secret Space Security Guard!
const whale = [
    "       .   .",
    "       |   |",
    "\\     .-------.",
    " \\___/         `-.",
    " /   \\       o    )",
    "/     `----------\\"
];

// No idea where they're going.
// They probably don't know either.
const ufo = [
    "    ___",
    "  _/o o\\_",
    " (=======)",
    "   -----"
];

// A rocket for those who feel like going somewhere.
const rocket = [
    "   /\\",
    "  |oo|",
    " /|  |\\",
    "   **"
];

// Apparently, curiosity goes beyond Earth.
const cat = [
    "  /\\_/\\",
    " ( o.o )",
    "  > ^ <"
];

// A little bit of Malaysia in outer space.
// Tropical fruits already look quite alien, don't they?
const aliens = [

    // Durian: The king of fruits. Now conquering space.
    {
        lines: [
            "  |",
            " /^^\\",
            "<o o>",
            " \\v/",
            " / \\"
        ],
        colour: "durianGreen"
    },

    // Mangosteen: The queen deserves a space trip too.
    {
        lines: [
            " \\|/",
            " .-.",
            "(o o)",
            " `-'",
            " / \\"
        ],
        colour: "mangosteenPurple"
    },

    // Rambutan: Having a permanent bad hair day.
    {
        lines: [
            "\\ | /",
            "~o o~",
            "~ w ~",
            "/ | \\"
        ],
        colour: "rambutanPink"
    },

    // Mango: Just here for the sunshine.
    {
        lines: [
            " .--.",
            "(o o)",
            "(   )",
            " '--'",
            "  vv"
        ],
        colour: "mangoGold"
    },

    // Coconut: On holiday. Indefinitely.
    {
        lines: [
            "  /",
            " .--.",
            "(o o )",
            " `--'",
            "  vv"
        ],
        colour: "coconutPeach"
    },

    // Starfruit: Finally, a fruit in its natural habitat.
    {
        lines: [
            "  ^",
            "<o o>",
            " /w\\",
            " v v"
        ],
        colour: "starfruitCoral"
    }

];

// Colours for flowers & fireworks
const sparkColours = ["gold", "pink", "stem", "whale", "purple", "ufo"];

// A few words for humanity (blessings & a bit of humour)
const wishes = [

    // HOPE
    [
        "More stars, fewer bad days.",
        "May tomorrow be a pleasant plot twist.",
        "Less doom, more sparkle.",
        "May the universe send you something good, not another bill."
    ],

    // GROW
    [
        "May you grow without losing your weirdness.",
        "Bloom whenever. It's not a competition.",
        "May you find your sunshine every day.",
        "Even plants have unproductive days."
    ],

    // JOY
    [
        "More belly laughs, fewer awkward moments.",
        "May you find joy in absolutely ridiculous things.",
        "Life is short. More fireworks, please.",
        "May even ordinary workdays be worth celebrating."
    ],

    // COURAGE
    [
        "May getting lost lead somewhere good.",
        "May your curiosity be bigger than your doubts.",
        "No clue? Go anyway.",
        "May your comfort zone have an escape hatch."
    ],

    // PEACE
    [
        "May your brain have fewer tabs open.",
        "May your worries get lost in space.",
        "May doing nothing feel like enough.",
        "May you sleep like gravity doesn't exist."
    ],

    // REBOOT
    [
        "New year, same human. That's perfectly fine.",
        "New universe. Same wonderful mess.",
        "May your fresh starts come with fewer bugs.",
        "A fresh start doesn't need a factory reset."
    ]

];

// Remember how many wishes have been made
let wishCounts = [0, 0, 0, 0, 0, 0];

// Let the universe speak
function showMessage(text) {
    message.textContent = text;
}

// Draw with stardust
function drawText(text, x, y, colour, size, bold = isDay) {
    stardust.fillStyle = currentPalette[colour];

    if (bold) {
        stardust.font = "bold " + size + "px monospace";
    } else {
        stardust.font = size + "px monospace";
    }

    stardust.fillText(text, x, y);
}

// This will draw each creature line by line
function drawCreature(lines, x, y, colour, size) {

    // Save the current drawing settings
    stardust.save();

    // A little glow for our creatures at night
    if (!isDay) {
        stardust.shadowColor = currentPalette[colour];
        stardust.shadowBlur = 3;
    }

    for (let i = 0; i < lines.length; i++) {
        drawText(lines[i], x, y + i * size, colour, size);
    }

    // Restore the previous drawing settings
    stardust.restore();
}

// This will blend two colours together
function mixColour(first, second, amount) {

    // Read the red, green & blue pairs from a hex colour
    let firstRed = parseInt(first.slice(1, 3), 16);
    let firstGreen = parseInt(first.slice(3, 5), 16);
    let firstBlue = parseInt(first.slice(5, 7), 16);

    let secondRed = parseInt(second.slice(1, 3), 16);
    let secondGreen = parseInt(second.slice(3, 5), 16);
    let secondBlue = parseInt(second.slice(5, 7), 16);

    // Gradually blend each colour component
    let red = Math.round(firstRed * (1 - amount) + secondRed * amount);
    let green = Math.round(firstGreen * (1 - amount) + secondGreen * amount);
    let blue = Math.round(firstBlue * (1 - amount) + secondBlue * amount);

    return "rgb(" + red + "," + green + "," + blue + ")";
}

// This will slowly change the colours between day & night
function updateTheme(deltaTime) {
    let target;

    if (isDay) {
        target = 1;
    } else {
        target = 0;
    }

    // No need to blend the colours again once the transition is done
    if (dayAmount === target) {
        return;
    }

    // I wanted a gradual change, so the transition takes around 0.8 seconds
    if (isDay) {
        dayAmount = Math.min(1, dayAmount + deltaTime / 0.8);
    } else {
        dayAmount = Math.max(0, dayAmount - deltaTime / 0.8);
    }

    // Go through the palette & blend each colour
    currentPalette = {};

    let colourNames = Object.keys(night);

    for (let i = 0; i < colourNames.length; i++) {
        let colour = colourNames[i];

        currentPalette[colour] = mixColour(night[colour], day[colour], dayAmount);
    }

    // This will change the page colours too
    document.body.style.background = currentPalette.background;
    document.body.style.color = currentPalette.text;

    surprise.style.color = mixColour("#FFF39A", "#356BA5", dayAmount);
}

// Time to draw the stars
function drawStars() {

    for (let i = 0; i < stars.length; i++) {
        let star = stars[i];

        let baseBrightness;

        if (isDay) {
            baseBrightness = 0.4;
        } else {
            baseBrightness = 0.2;
        }

        // Every star has its own rhythm
        let brightness = baseBrightness + 0.55 * (0.5 + 0.5 * Math.sin(time * 1.3 + star.phase));

        stardust.globalAlpha = brightness;

        let colour;

        if (i % 7 === 0) {
            colour = "gold";
        } else {
            colour = "star";
        }

        // Some stars are bigger & brighter than others
        if (i % 5 === 0) {
            drawText("+", star.x, star.y, colour, 12);
        } else {
            drawText(".", star.x, star.y, colour, 9);
        }
    }

    stardust.globalAlpha = 1;
}

// Not quite the real Earth, but still our little home.
function drawEarth() {

    for (let y = -23; y <= 23; y++) {

        for (let x = -27; x <= 27; x++) {

            // Convert the coordinates to a range from -1 to 1
            let xx = x / 27;
            let yy = y / 23;

            let distance = xx * xx + yy * yy;

            // Skip points outside the planet
            if (distance > 1) {
                continue;
            }

            // Calculate the depth of the sphere to make Earth look round
            let z = Math.sqrt(1 - distance);

            // This will make Earth rotate
            let longitude = Math.atan2(xx, z) + time * 0.16;
            let latitude = Math.asin(yy);

            let terrain = Math.sin(longitude * 3 + Math.sin(latitude * 4) * 1.7)
                + 0.7 * Math.cos(latitude * 7 - longitude * 2)
                + 0.4 * Math.sin(longitude * 8 + latitude * 5);

            // Simulate light & shadow
            let brightness;

            if (isDay) {
                brightness = clamp(0.83 + 0.17 * z - 0.05 * xx, 0.78, 1);

            } else if (terrain > 0.65) {
                brightness = 0.72 + 0.26 * z;

            } else {
                brightness = clamp(0.38 + 0.6 * z - 0.24 * xx - 0.1 * yy, 0.08, 1);
            }

            stardust.globalAlpha = brightness;

            // Choose the colour of the terrain
            let colour;

            if (terrain > 0.65) {
                colour = "land";
            } else if (terrain > 0.05) {
                colour = "green";
            } else {
                colour = "sea";
            }

            // Different characters create different levels of density
            let character;

            if (terrain > 0.55) {
                character = "@";

            } else if (terrain > 0.25) {
                character = "O";

            } else if (terrain > 0.05) {
                character = "o";

            } else if (terrain > -0.3) {
                character = "+";

                if (isDay) {
                    character = "o";
                }

            } else if (terrain > -0.7) {
                character = ":";

                if (isDay) {
                    character = "+";
                }

            } else {
                character = ".";

                if (isDay) {
                    character = ":";
                }
            }

            // This will make the characters clearer during the day
            let size = 9.4;

            if (isDay) {
                size = 10.3;
            }

            // It will paint the Earth with stardust
            drawText(character, 320 + x * 5.7, 218 + y * 6.5, colour, size);
        }
    }

    stardust.globalAlpha = 1;
}

// Our whale is here to guide & protect our Mother Earth, with peace & love.
function drawWhale() {
    let x = (time * 43) % 950 - 190;
    let y = 67 + Math.sin(time * 1.2) * 24;

    drawCreature(whale, x, y, "whale", 12);
}

// An unidentified flying object
// Friends who keep visiting Earth, but we still have no idea who they are...
function drawUFO() {
    let x = 680 - (time * 32) % 850;
    let y = 340 + Math.sin(time * 1.7) * 25;

    drawCreature(ufo, x, y, "ufo", 11);

    // Even the aliens are confused
    if (Math.floor(time) % 17 < 3) {
        drawText("?", x + 58, y - 8, "pink", 16);
    }
}

// A little landscape for the bottom of the universe
function drawLandscape() {
    stardust.globalAlpha = 1;

    for (let i = 0; i < 108; i++) {
        let x = i * 6;
        let y = 458 + Math.sin(i * 0.8 + time) * 3;

        if (i % 3 === 0) {
            drawText("^", x, y, "floor", 10);
        } else {
            drawText("|", x, y, "floor", 10);
        }
    }
}

// Create the fireworks (what is New Year without them?)
function createFirework(x, y, type = 0) {
    let colour = randomItem(sparkColours);

    // Create 96 little sparks
    for (let i = 0; i < 96; i++) {
        let angle = i * Math.PI / 48;

        let shape;

        // A little inspiration from the Peranakan floral tiles in Penang.
        // Two different shapes so the fireworks are not always the same.
        if (type % 2 === 0) {
            shape = 0.55 + 0.45 * Math.abs(Math.cos(angle * 4));
        } else {
            shape = 0.7 + 0.3 * Math.cos(angle * 6);
        }

        let speed = randomBetween(45, 135) * shape;

        let sparkColour = colour;

        if (i % 5 === 0) {
            sparkColour = "gold";
        }

        // Create a particle with its own speed, colour & lifespan
        let particle = {
            x: x,
            y: y,
            speedX: Math.cos(angle) * speed,
            speedY: Math.sin(angle) * speed,
            life: randomBetween(2.4, 4.1),
            colour: sparkColour,
            character: randomItem(["*", "+", "o", ".", "x"])
        };

        particles.push(particle);
    }

    // Keep the universe from getting too crowded (max. 2400 particles)
    particles = particles.slice(-2400);
}

// Bring the fireworks to life
function drawFireworks(deltaTime) {

    // Remove expired particles from the array
    for (let i = particles.length - 1; i >= 0; i--) {
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }

    for (let i = 0; i < particles.length; i++) {
        let particle = particles[i];

        // Time flies (reduce the remaining life of each particle)
        particle.life -= deltaTime;

        // Move the particle
        particle.x += particle.speedX * deltaTime;
        particle.y += particle.speedY * deltaTime;

        // This will slow down the horizontal movement
        particle.speedX *= Math.pow(0.72, deltaTime);

        // Gravity pulls the sparks down
        particle.speedY += 12 * deltaTime;

        // The sparks fade as they reach the end of their lifespan
        stardust.globalAlpha = opacity * clamp(particle.life * 0.65, 0, 1);

        drawText(particle.character, particle.x, particle.y, particle.colour, 13);
    }

    stardust.globalAlpha = 1;
}

// A celebration every now & then
function automaticFireworks() {

    if (time - lastFirework >= 8) {
        let x = randomBetween(60, 580);
        let y = randomBetween(45, 165);
        let type = Math.floor(randomBetween(0, 2));

        createFirework(x, y, type);

        lastFirework = time;
    }
}

// HOPE: A little more light
function createHope() {

    // Let twelve new stars be born
    for (let i = 0; i < 12; i++) {
        let star = {
            x: randomBetween(35, 605),
            y: randomBetween(20, 410),
            phase: randomBetween(0, 6.28)
        };

        extraStars.push(star);
    }

    extraStars = extraStars.slice(-90);

    createFirework(320, 55, 1);
}

function drawHope() {
    stardust.globalAlpha = opacity;

    for (let i = 0; i < extraStars.length; i++) {
        let star = extraStars[i];

        // Every star has its own rhythm
        let size = 12 + 5 * Math.sin(time * 2 + star.phase);

        drawText("*", star.x, star.y, "gold", size);
    }
}

// GROW: Wonderful things take time
function createGrowth() {

    // Plant five little flowers
    for (let i = 0; i < 5; i++) {
        let flower = {
            x: randomBetween(30, 610),
            maxHeight: randomBetween(20, 120),
            birth: time,
            colour: randomItem(sparkColours)
        };

        flowers.push(flower);
    }

    flowers = flowers.slice(-40);
}

function drawFlowers() {
    stardust.globalAlpha = opacity;

    for (let i = 0; i < flowers.length; i++) {
        let flower = flowers[i];

        // Calculate how old the flower is
        let age = Math.max(0, time - flower.birth);

        // Each flower grows at its own pace until it reaches its maximum height
        let height = Math.min(flower.maxHeight, 8 + age * 38);

        // Draw the stem
        for (let j = 0; j < height; j += 9) {
            let x = flower.x + Math.sin(time * 2 + j * 0.05) * j * 0.12;

            let y = 447 - j;

            if (j % 18 === 0) {
                drawText("Y", x, y, "stem", 12);
            } else {
                drawText("|", x, y, "stem", 12);
            }
        }

        // Let the flower bloom
        if (height > 8) {
            let x = flower.x + Math.sin(time * 2 + height * 0.05) * height * 0.12;

            let y = 447 - height;

            drawText("*", x, y, flower.colour, 18);
        }
    }

    stardust.globalAlpha = 1;
}

// JOY: More fireworks, because why not?
function createJoy() {

    // Begin with two fireworks
    createFirework(110, 120);
    createFirework(525, 110, 1);

    let celebration = {
        birth: time,
        count: 0
    };

    celebrations.push(celebration);

    celebrations = celebrations.slice(-5);
}

function drawCelebrations() {

    // Remove completed celebrations
    for (let i = celebrations.length - 1; i >= 0; i--) {
        if (celebrations[i].count >= 7) {
            celebrations.splice(i, 1);
        }
    }

    for (let i = 0; i < celebrations.length; i++) {
        let celebration = celebrations[i];

        // Release another firework every 0.7 seconds
        if (time - celebration.birth >= celebration.count * 0.7) {
            let x = randomBetween(75, 565);
            let y = randomBetween(55, 315);

            createFirework(x, y, celebration.count);

            celebration.count++;
        }
    }
}

// COURAGE: Destination somewhere
function createCourage() {

    let traveller = {
        x: 35,
        y: randomBetween(60, 280),
        birth: time,
        isCat: Math.random() < 0.5
    };

    travellers.push(traveller);

    travellers = travellers.slice(-30);

    createFirework(60, 200, 1);
}

function drawTravellers(deltaTime) {
    stardust.globalAlpha = opacity;

    // Remove travellers that have left the universe
    for (let i = travellers.length - 1; i >= 0; i--) {
        if (travellers[i].x >= 700) {
            travellers.splice(i, 1);
        }
    }

    for (let i = 0; i < travellers.length; i++) {
        let traveller = travellers[i];

        // Move across the universe (who knows where they will end up?)
        traveller.x += 70 * deltaTime;

        let y = traveller.y + Math.sin(time * 2 + traveller.birth) * 25;

        // Who is going on an adventure?
        if (traveller.isCat) {
            drawCreature(cat, traveller.x, y, "cat", 11);
        } else {
            drawCreature(rocket, traveller.x, y, "rocket", 11);
        }
    }
}
// PEACE: Welcome a visitor
function createPeace() {

    // Each visitor gets a random direction & speed
    let angle = randomBetween(0, Math.PI * 2);
    let speed = randomBetween(15, 35);

    let x;

    // Visitors can arrive from either side
    if (Math.random() < 0.5) {
        x = randomBetween(45, 145);
    } else {
        x = randomBetween(495, 595);
    }

    let visitor = {
        x: x,
        y: randomBetween(55, 270),
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        phase: randomBetween(0, 6.28),
        alienIndex: Math.floor(randomBetween(0, aliens.length)),
        birth: time,
        tilt: randomBetween(0.15, 0.4)
    };

    visitors.push(visitor);

    // Keep enough space for everyone (max. 24 visitors)
    visitors = visitors.slice(-24);
}

function drawVisitors(deltaTime) {

    for (let i = 0; i < visitors.length; i++) {
        let visitor = visitors[i];

        // Let the visitors float around
        visitor.x += visitor.speedX * deltaTime;
        visitor.y += visitor.speedY * deltaTime;

        // This will bounce the visitor off the left or right edge
        if (visitor.x < 24 || visitor.x > 616) {
            visitor.speedX = -visitor.speedX;
            visitor.x = clamp(visitor.x, 24, 616);
        }

        // Same thing for the top & bottom edges
        if (visitor.y < 30 || visitor.y > 285) {
            visitor.speedY = -visitor.speedY;
            visitor.y = clamp(visitor.y, 30, 285);
        }

        // Find out which fruit has arrived
        let alien = aliens[visitor.alienIndex];

        // Our little aliens blink too (replace their eyes with dashes)
        let face = alien.lines;

        if (Math.sin(time * 1.6 + visitor.phase) > 0.985) {
            face = [];

            for (let j = 0; j < alien.lines.length; j++) {
                face.push(alien.lines[j].replaceAll("o", "-"));
            }
        }

        let age = Math.max(0, time - visitor.birth);

        // This will make them float instead of moving in a straight line
        let x = visitor.x + Math.sin(time * 0.8 + visitor.phase) * 8;

        let y = visitor.y + Math.sin(time * 1.1 + visitor.phase) * 10;

        stardust.globalAlpha = opacity;

        // Save the current drawing settings
        stardust.save();

        // Move the drawing origin so each visitor can rotate around its own position
        stardust.translate(x, y);

        // Let the visitor tilt gently
        let rotation = Math.sin(time * 0.7 + visitor.phase) * visitor.tilt;

        stardust.rotate(rotation);

        // A little pop when a new visitor arrives
        let scale = 1 + 0.22 * Math.exp(-age * 8);

        stardust.scale(scale, scale);

        drawCreature(face, -13, -18, alien.colour, 9);

        // Restore the original drawing settings
        stardust.restore();

        // A few sparks to welcome the new visitor
        if (age < 0.65) {
            stardust.globalAlpha = opacity * (1 - age / 0.65);

            for (let j = 0; j < 6; j++) {
                let angle = j * Math.PI / 3;
                let distance = 22 + age * 38;

                let sparkX = x + Math.cos(angle) * distance;
                let sparkY = y + Math.sin(angle) * distance;

                let character = "*";

                if (j % 2 === 0) {
                    character = "+";
                }

                drawText(character, sparkX, sparkY, alien.colour, 11);
            }
        }
    }
}

// Malaysia, where I'm from.
// Ireland, where I'm right now (2026 & 2027).
// Two places, one little universe.

// A simplified outline of Ireland
const ireland = [
    [0.42, 0.02],
    [0.61, 0.06],
    [0.72, 0.19],
    [0.62, 0.29],
    [0.78, 0.42],
    [0.73, 0.65],
    [0.63, 0.88],
    [0.46, 0.98],
    [0.21, 0.94],
    [0.27, 0.82],
    [0.08, 0.77],
    [0.18, 0.63],
    [0.03, 0.54],
    [0.19, 0.43],
    [0.16, 0.29],
    [0.34, 0.22],
    [0.30, 0.09]
];

// A simplified outline of Peninsular Malaysia (West Malaysia)
const peninsula = [
    [0.12, 0.03],
    [0.32, 0.08],
    [0.38, 0.22],
    [0.58, 0.35],
    [0.63, 0.54],
    [0.78, 0.69],
    [0.91, 0.90],
    [0.83, 0.98],
    [0.65, 0.85],
    [0.47, 0.74],
    [0.39, 0.58],
    [0.25, 0.44],
    [0.17, 0.23]
];

// A simplified outline of Malaysian Borneo (East Malaysia)
const borneo = [
    [0.04, 0.81],
    [0.22, 0.75],
    [0.34, 0.57],
    [0.47, 0.58],
    [0.58, 0.36],
    [0.69, 0.29],
    [0.78, 0.05],
    [0.88, 0.17],
    [0.97, 0.25],
    [0.84, 0.41],
    [0.96, 0.47],
    [0.72, 0.57],
    [0.61, 0.72],
    [0.41, 0.84],
    [0.23, 0.94]
];

// This will check if a point is inside the map outline
function isInsideMap(x, y, polygon) {
    let isInside = false;

    // Check each edge of the polygon
    let j = polygon.length - 1;

    for (let i = 0; i < polygon.length; i++) {
        let first = polygon[i];
        let second = polygon[j];

        // Check whether the edge crosses the horizontal ray
        let crosses =
            (first[1] > y) !== (second[1] > y) &&
            x < (second[0] - first[0]) *
            (y - first[1]) /
            (second[1] - first[1]) + first[0];

        if (crosses) {
            isInside = !isInside;
        }

        j = i;
    }

    return isInside;
}

// Little pieces of Malaysia & Ireland
let mapDots = [];

// Turn each map outline into a constellation
function createMapDots(polygon, x, y, width, height, kind) {
    let palette;

    // Ireland
    if (kind === 0) {
        palette = ["flagGreen", "flagWhite", "flagOrange"];

    // Malaysia
    } else {
        palette = ["flagRed", "flagWhite", "flagBlue", "flagYellow"];
    }

    // Fill the map with stars
    for (let yy = 0; yy <= height; yy += 4.5) {

        for (let xx = 0; xx <= width; xx += 4.5) {

            // Only keep the points inside the map
            if (!isInsideMap(xx / width, yy / height, polygon)) {
                continue;
            }

            // Mix the flag colours rather than drawing literal flags
            let pattern = (Math.sin(xx * 0.12 + yy * 0.09) + Math.cos(yy * 0.14 - xx * 0.08) + 2) / 4;

            let colourIndex = Math.min(palette.length - 1, Math.floor(pattern * palette.length));

            let colour = palette[colourIndex];

            // Each star has a random starting point & a position on the map
            let dot = {
                x: x + xx + randomBetween(-0.8, 0.8),
                y: y + yy + randomBetween(-0.8, 0.8),
                startX: randomBetween(0, 640),
                startY: randomBetween(0, 390),
                colour: colour,
                character: randomItem([".", "+", "*", "✦"]),
                size: randomBetween(6.5, 9),
                phase: randomBetween(0, 6.28)
            };

            mapDots.push(dot);
        }
    }
}

// Prepare the constellations
createMapDots(ireland, 25, 133, 91, 125, 0);
createMapDots(peninsula, 485, 145, 43, 105, 1);
createMapDots(borneo, 535, 163, 91, 74, 1);

// Bring the two countries together
function drawMaps() {
    let age = time - mapStart;

    // The maps stay visible for up to 11 seconds, including the transitions
    if (age < 0 || age > 11) {
        return;
    }

    let progress;

    // The stars take 2.8 seconds to form the maps
    if (age < 2.8) {
        progress = clamp(age / 2.8, 0, 1);

    // Keep the maps on screen until 8 seconds have passed
    } else if (age < 8) {
        progress = 1;

    // After that, the stars scatter again
    } else {
        progress = clamp((11 - age) / 3, 0, 1);
    }

    // This will make the movement smoother
    progress = progress * progress * (3 - 2 * progress);

    for (let i = 0; i < mapDots.length; i++) {
        let dot = mapDots[i];

        // Move each star towards its destination
        let x = dot.startX + (dot.x - dot.startX) * progress;
        let y = dot.startY + (dot.y - dot.startY) * progress;

        // Make the stars twinkle while the maps are visible
        stardust.globalAlpha =
            opacity *
            Math.min(1, progress * 2) *
            (0.86 + 0.14 * Math.sin(time * 2 + dot.phase));

        // White stars need an outline so they are not lost in daylight
        if (isDay && dot.colour === "flagWhite") {
            stardust.font = "bold " + dot.size + "px monospace";
            stardust.strokeStyle = "#9CBFD3";
            stardust.lineWidth = 0.65;

            stardust.strokeText(dot.character, x, y);
        }

        drawText(dot.character, x, y, dot.colour, dot.size, true);
    }

    stardust.globalAlpha = 1;
}

// Make a wish, folks
function makeWish(wish) {

    // No new wishes while rebooting
    if (rebootStart >= 0) {
        return;
    }

    // Keep track of how many times this button has been clicked
    let count = wishCounts[wish];

    wishCounts[wish]++;

    // Cycle through the messages so they are not always the same
    let text = wishes[wish][count % wishes[wish].length];

    // HOPE
    if (wish === 0) {
        createHope();

    // GROW
    } else if (wish === 1) {
        createGrowth();

        if (count === 7) {
            text = "This is a forest now.";
        }

        if (count === 11) {
            text = "Look at you, making things grow.";
        }

    // JOY
    } else if (wish === 2) {
        createJoy();

        if (count === 8) {
            text = "Hey, are you okay?";
        }

    // COURAGE
    } else if (wish === 3) {
        createCourage();

    // PEACE
    } else if (wish === 4) {
        createPeace();

        if (count === 5) {
            text = "Everyone deserves a little space.";
        }

        if (count === 12) {
            text = "It's getting cosy in here.";
        }
    }

    showMessage(text);
}

// This will connect each wish button to its animation
const wishButtons = document.querySelectorAll("[data-w]");

for (let i = 0; i < wishButtons.length; i++) {
    let button = wishButtons[i];

    button.addEventListener("click", function() {
        let wish = Number(button.dataset.w);

        makeWish(wish);
    });
}

// Switch between day & night
sky.addEventListener("click", function() {

    if (rebootStart >= 0) {
        return;
    }

    isDay = !isDay;

    // Change the button icon
    if (isDay) {
        sky.textContent = "☾";
    } else {
        sky.textContent = "☀";
    }

    themeClicks++;

    // Even the Sun gets confused sometimes
    if (themeClicks % 5 === 0) {
        showMessage("The Sun is getting confused.");

    } else if (isDay) {
        showMessage("Good morning, wherever you are.");

    } else {
        showMessage("Somewhere, someone is still awake.");
    }
});

// SURPRISE: Two countries, one sky
surprise.addEventListener("click", function() {

    if (rebootStart >= 0) {
        return;
    }

    mapStart = time;

    // Random starting points so the maps form a bit differently each time
    for (let i = 0; i < mapDots.length; i++) {
        let dot = mapDots[i];

        dot.startX = randomBetween(0, 640);
        dot.startY = randomBetween(0, 390);
    }

    showMessage("Same planet. Different dinner times.");
});

// REBOOT: A fresh start
reboot.addEventListener("click", function() {

    // One reboot at a time, please.
    if (rebootStart >= 0) {
        return;
    }

    rebootStart = time;

    // Stop ongoing celebrations
    celebrations = [];

    // Disable the buttons while the universe reboots
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    reboot.textContent = "REBOOTING...";

    showMessage("Rebooting the universe. Please remain human.");
});

// Give the universe a fresh start
function updateReboot() {

    // Nothing to do if the universe is not rebooting
    if (rebootStart < 0) {
        return;
    }

    let elapsed = time - rebootStart;

    // Fade out everything added by the wishes
    opacity = clamp(1 - elapsed / 1.8, 0, 1);

    // Complete the reboot after 1.8 seconds
    if (elapsed >= 1.8) {
        particles = [];
        extraStars = [];
        flowers = [];
        travellers = [];
        visitors = [];
        celebrations = [];

        // Reset the animation state
        rebootStart = -1;
        opacity = 1;
        lastFirework = time;
        mapStart = -100;

        // Enable the buttons again
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].disabled = false;
        }

        reboot.textContent = "↺ REBOOT";

        // A little reminder for humanity
        let count = wishCounts[5];

        wishCounts[5]++;

        showMessage(wishes[5][count % wishes[5].length]);
    }
}

// Click anywhere in the sky to set off a firework
universe.addEventListener("click", function(event) {

    if (rebootStart >= 0) {
        return;
    }

    let rectangle = universe.getBoundingClientRect();

    // This will also work when the canvas is resized
    let x = (event.clientX - rectangle.left) * 640 / rectangle.width;

    let y = (event.clientY - rectangle.top) * 460 / rectangle.height;

    let type = Math.floor(randomBetween(0, 2));

    createFirework(x, y, type);
});

// Record when the animation starts
const startTime = performance.now() / 1000;

// Bring the universe to life
function animate(now) {

    // Convert milliseconds into seconds
    time = now / 1000 - startTime;

    // Calculate the time between frames
    let deltaTime;

    if (previousFrame) {
        deltaTime = clamp(now / 1000 - previousFrame, 0, 0.04);
    } else {
        deltaTime = 0.016;
    }

    previousFrame = now / 1000;

    // Update the sky & reboot animation
    updateTheme(deltaTime);
    updateReboot();

    // Repaint the canvas for each frame
    stardust.globalAlpha = 1;
    stardust.fillStyle = currentPalette.background;
    stardust.fillRect(0, 0, 640, 460);

    // Draw the universe
    drawStars();
    drawEarth();

    // Draw the extra stars & flowers
    drawHope();
    drawFlowers();

    // Celebrate unless the universe is rebooting
    if (rebootStart < 0) {
        automaticFireworks();
        drawCelebrations();
    }

    drawFireworks(deltaTime);

    // Bring the two countries together
    drawMaps();

    // Our whale & UFO are still going about their day
    drawWhale();
    drawUFO();

    // Draw the travellers & tropical visitors
    drawTravellers(deltaTime);
    drawVisitors(deltaTime);

    // Draw the landscape
    drawLandscape();

    // Keep the animation going
    requestAnimationFrame(animate);
}

// And so it begins
requestAnimationFrame(animate);

// Pass a little wish on to someone else
const shareButton = document.getElementById("share");
const postcardLink = "https://eedzun-goh.github.io/happy-new-year-folks/";

shareButton.addEventListener("click", async function() {

    // Open the sharing menu if the browser supports it
    if (navigator.share) {
        try {
            await navigator.share({
                title: "Happy New Year, Folks.",
                text: "A little wish for the coming year.",
                url: postcardLink
            });

            return;

        } catch (error) {
            if (error.name === "AbortError") {
                return;
            }
        }
    }

    // Otherwise, copy the link
    try {
        await navigator.clipboard.writeText(postcardLink);

        shareButton.textContent = "Link copied!";

        setTimeout(function() {
            shareButton.textContent = "Pass it on";
        }, 2000);

    } catch (error) {
        window.prompt("Copy the link & pass it on:", postcardLink);
    }
});
