const starsContainer = document.querySelector(".stars");

let ashiFound = false;
let nikuFound = false;


// =================================
// CREATE BACKGROUND STARS
// =================================

for (let i = 0; i < 80; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}


// =================================
// START THE JOURNEY
// =================================
function startJourney() {

    const sky = document.querySelector(".sky");
    const welcome = document.querySelector(".welcome");

    // Start the sky journey
    sky.classList.add("journey-started");

    // Hide opening heading
    welcome.style.opacity = "0";
    welcome.style.visibility = "hidden";
    welcome.style.pointerEvents = "none";
}


// =================================
// SHOW ASHI / NIKU MESSAGE
// =================================

function showMessage(type) {

    const messageBox =
        document.getElementById("messageBox");

    const messageContent =
        document.getElementById("messageContent");


    // Remove previous selection

    document
        .querySelectorAll(".star-ashi, .star-niku")
        .forEach(star => {

            star.classList.remove("selected");

        });


    // =================================
    // MARK THE STAR AS DISCOVERED
    // =================================

    if (type === "ashi") {

        ashiFound = true;

    }

    if (type === "niku") {

        nikuFound = true;

    }


    // Select clicked star

    const selectedStar =
        document.querySelector(
            type === "ashi"
                ? ".star-ashi"
                : ".star-niku"
        );


    if (selectedStar) {

        selectedStar.classList.add("selected");

    }


    // =================================
    // MESSAGE CONTENT
    // =================================

    if (type === "ashi") {

        messageContent.innerHTML = `
            <h2>Ashi ✨</h2>

            <p>
                One little star with a beautiful place
                in someone's heart.
            </p>
        `;

    }


    else if (type === "niku") {

        messageContent.innerHTML = `
            <h2>Niku ✨</h2>

            <p>
                Another little star who will always
                shine beside her sister.
            </p>
        `;

    }


    // Show popup

    messageBox.classList.add("show");


    // =================================
    // CHECK BOTH STARS
    // =================================

    if (ashiFound && nikuFound) {

        setTimeout(() => {

            checkConstellation();

        }, 1200);

    }

}


// =================================
// CLOSE STAR MESSAGE
// =================================

function closeMessage() {

    document
        .getElementById("messageBox")
        .classList.remove("show");


    document
        .querySelectorAll(".star-ashi, .star-niku")
        .forEach(star => {

            star.classList.remove("selected");

        });

}


// =================================
// START CONSTELLATION
// =================================
function checkConstellation() {

    if (ashiFound && nikuFound) {

        setTimeout(() => {

            drawConstellation();

            positionConstellationDots();

            drawExtraConstellationLines();


            document
                .querySelector(".constellation-stars")
                .classList.add("show");


            document
                .querySelector(".constellation-message")
                .classList.add("show");


            // Birthday reveal

            setTimeout(() => {

                document
                    .getElementById("birthdayReveal")
                    .classList.add("show");

            }, 5000);


        }, 800);

    }

}


// =================================
// DRAW MAIN CONSTELLATION LINE
// =================================

function drawConstellation() {

    const ashi =
        document.querySelector(".star-ashi");

    const niku =
        document.querySelector(".star-niku");


    const ashiRect =
        ashi.getBoundingClientRect();

    const nikuRect =
        niku.getBoundingClientRect();


    const x1 =
        ashiRect.left +
        ashiRect.width / 2;

    const y1 =
        ashiRect.top +
        ashiRect.height / 2;


    const x2 =
        nikuRect.left +
        nikuRect.width / 2;

    const y2 =
        nikuRect.top +
        nikuRect.height / 2;


    const distance =
        Math.sqrt(
            Math.pow(x2 - x1, 2) +
            Math.pow(y2 - y1, 2)
        );


    const angle =
        Math.atan2(
            y2 - y1,
            x2 - x1
        ) * 180 / Math.PI;


    const line =
        document.createElement("div");


    line.classList.add("constellation-line");


    line.style.left =
        x1 + "px";

    line.style.top =
        y1 + "px";

    line.style.width =
        distance + "px";


    line.style.transform =
        `rotate(${angle}deg)`;


    document.body.appendChild(line);


    setTimeout(() => {

        line.classList.add("show");

    }, 50);

}


// =================================
// POSITION CONSTELLATION DOTS
// =================================

function positionConstellationDots() {

    const ashi =
        document.querySelector(".star-ashi");

    const niku =
        document.querySelector(".star-niku");


    const ashiRect =
        ashi.getBoundingClientRect();

    const nikuRect =
        niku.getBoundingClientRect();


    const x1 =
        ashiRect.left +
        ashiRect.width / 2;

    const y1 =
        ashiRect.top +
        ashiRect.height / 2;


    const x2 =
        nikuRect.left +
        nikuRect.width / 2;

    const y2 =
        nikuRect.top +
        nikuRect.height / 2;


    const dots =
        document.querySelectorAll(
            ".constellation-dot"
        );


    const positions = [
        0.30,
        0.55,
        0.75
    ];


    dots.forEach((dot, index) => {

        const percentage =
            positions[index];


        const x =
            x1 +
            (x2 - x1) *
            percentage;


        const y =
            y1 +
            (y2 - y1) *
            percentage;


        dot.style.left =
            x + "px";

        dot.style.top =
            y + "px";

    });

}


// =================================
// DRAW EXTRA CONSTELLATION LINES
// =================================

function drawExtraConstellationLines() {

    const dots =
        document.querySelectorAll(
            ".constellation-dot"
        );


    const lines =
        document.querySelectorAll(
            ".constellation-line-extra"
        );


    const positions = [];


    dots.forEach(dot => {

        const rect =
            dot.getBoundingClientRect();


        positions.push({

            x:
                rect.left +
                rect.width / 2,

            y:
                rect.top +
                rect.height / 2

        });

    });


    const connections = [

        [0, 1],
        [1, 2],
        [0, 2]

    ];


    lines.forEach((line, index) => {

        const start =
            positions[
                connections[index][0]
            ];


        const end =
            positions[
                connections[index][1]
            ];


        const dx =
            end.x - start.x;

        const dy =
            end.y - start.y;


        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy
            );


        const angle =
            Math.atan2(
                dy,
                dx
            ) * 180 / Math.PI;


        line.style.left =
            start.x + "px";

        line.style.top =
            start.y + "px";


        line.style.width =
            distance + "px";


        line.style.transform =
            `rotate(${angle}deg)`;

    });

}


// =================================
// OPEN LETTER
// =================================
function openLetter() {

    const letterScreen =
        document.getElementById("letterScreen");


    const paragraphs =
        document.querySelectorAll(
            ".letter-content p"
        );


    // Hide birthday screen

    document
        .getElementById("birthdayReveal")
        .classList.remove("show");


    // Open letter

    letterScreen.classList.add("show");


    // Reveal paragraphs one by one

    paragraphs.forEach((paragraph, index) => {

        setTimeout(() => {

            paragraph.classList.add("visible");

        }, 700 + index * 1400);

    });

}

// =================================
// CLOSE LETTER
// =================================

function closeLetter() {

    const letterScreen =
        document.getElementById("letterScreen");


    // Close letter

    letterScreen.classList.remove("show");


    // Hide birthday reveal

    document
        .getElementById("birthdayReveal")
        .classList.remove("show");


    // Return to final sky

    setTimeout(() => {

        document
            .querySelector(".sky")
            .classList.add("final-moment");


        document
            .querySelector(".constellation-message")
            .classList.add("show");


        document
            .querySelector(".star-ashi")
            .classList.add("final-glow");


        document
            .querySelector(".star-niku")
            .classList.add("final-glow");


    }, 1500);

}