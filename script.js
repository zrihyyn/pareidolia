document.addEventListener("DOMContentLoaded", () => {

    const introTitle = document.getElementById("intro-title");

const titleColors = [
    "#2238FF",
    "#FF3333",
    "#FF69B4",
    "#009944",
    "#FF8800",
    "#9933FF"
];

function randomizeTitle() {
    const title = "find your holiday Jamie";

    introTitle.textContent = "";

    [...title].forEach((letter) => {
        const span = document.createElement("span");

        span.textContent = letter;

        span.style.color = titleColors[
            Math.floor(Math.random() * titleColors.length)
        ];

        introTitle.appendChild(span);
    });
}

randomizeTitle();

    const images = Array.from(
        { length: 34 },
        (_, i) => `images/ch${i + 1}.png`
    );

    const inputScreen =
        document.getElementById("input-screen");

    const resultScreen =
        document.getElementById("result-screen");

    const nameInput =
        document.getElementById("name-input");

    const findButton =
        document.getElementById("find-button");

    const againButton =
        document.getElementById("again-button");

    const holidayImage =
        document.getElementById("holiday-image");

    const holidayMessage =
        document.getElementById("holiday-message");

    let lastImage = -1;

    function findHoliday() {

        const name = nameInput.value.trim();

        if (!name) {
            nameInput.focus();
            return;
        }

        let randomIndex;

        do {
            randomIndex = Math.floor(
                Math.random() * images.length
            );
        } while (
            randomIndex === lastImage &&
            images.length > 1
        );

        lastImage = randomIndex;

        holidayImage.src = images[randomIndex];

        const colors = [
            "#2238FF",
            "#FF3333",
            "#FF69B4",
            "#009944",
            "#FF8800",
            "#9933FF"
        ];
        
        const randomColor =
            colors[Math.floor(Math.random() * colors.length)];
        
        holidayMessage.textContent = "happy winter holidays, ";
        
        const nameSpan = document.createElement("span");
        
        nameSpan.textContent = name;
        nameSpan.style.color = randomColor;
        
        holidayMessage.appendChild(nameSpan);


        inputScreen.hidden = true;
        resultScreen.hidden = false;
    }

    findButton.addEventListener("click", findHoliday);


    nameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            findHoliday();
        }
    });


    againButton.addEventListener("click", () => {

        resultScreen.hidden = true;
        inputScreen.hidden = false;

        nameInput.value = "";
        nameInput.focus();

    });

});