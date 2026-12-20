
document.addEventListener("DOMContentLoaded", () => {

    // Color palette

    const colors = [
        "#2238FF",
        "#FF3333",
        "#FF69B4",
        "#009944",
        "#FF8800",
        "#9933FF"
    ];


    // Random color function

    function getRandomColor() {
        return colors[
            Math.floor(Math.random() * colors.length)
        ];
    }


    // Random title colors

    const introTitle =
        document.getElementById("intro-title");

    function randomizeTitle() {

        const title = "find your holiday Jamie";

        introTitle.textContent = "";

        [...title].forEach((letter) => {

            const span = document.createElement("span");

            span.textContent = letter;
            span.style.color = getRandomColor();

            introTitle.appendChild(span);

        });

    }

    randomizeTitle();


    // 53 Jamie images

    const images = Array.from(
        { length: 52 },
        (_, i) => `images/ch${i + 1}.png`
    );


    // Elements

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


    // Gallery elements

    const galleryButton =
        document.getElementById("gallery-button");

    const galleryScreen =
        document.getElementById("gallery-screen");

    const galleryGrid =
        document.getElementById("gallery-grid");

    const closeGallery =
        document.getElementById("close-gallery");


    // Random Jamie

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


        // Holiday message

        holidayMessage.textContent =
            "happy winter holidays, ";

        const nameSpan = document.createElement("span");

        nameSpan.textContent = name;
        nameSpan.style.color = getRandomColor();

        holidayMessage.appendChild(nameSpan);


        // Show result screen

        inputScreen.hidden = true;
        resultScreen.hidden = false;

    }


    // Find button

    findButton.addEventListener("click", findHoliday);


    // Enter key

    nameInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            findHoliday();
        }

    });


    // Again button

    againButton.addEventListener("click", () => {

        resultScreen.hidden = true;
        inputScreen.hidden = false;

        nameInput.value = "";
        nameInput.focus();

        randomizeTitle();

    });


    // Create gallery images

    let galleryCreated = false;

    function createGallery() {

        if (galleryCreated) {
            return;
        }

        images.forEach((src, index) => {

            const img = document.createElement("img");

            img.src = src;
            img.alt = `Jamie ${index + 1}`;
            img.loading = "lazy";

            galleryGrid.appendChild(img);

        });

        galleryCreated = true;

    }


    // Open gallery

    galleryButton.addEventListener("click", () => {

        createGallery();

        galleryScreen.hidden = false;
        galleryScreen.scrollTop = 0;

        closeGallery.focus();

    });


    // Close gallery

    function hideGallery() {

        galleryScreen.hidden = true;

        galleryButton.focus();

    }

    closeGallery.addEventListener("click", hideGallery);


    // Close gallery with Escape key

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            !galleryScreen.hidden
        ) {
            hideGallery();
        }

    });

});
