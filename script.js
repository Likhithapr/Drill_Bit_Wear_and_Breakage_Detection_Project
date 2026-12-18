function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting our Drill Detection System project website!";
}

// Component image popup
document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");
    const closeButton = document.getElementById("modalClose");

    const componentCards =
        document.querySelectorAll("#components .card");

    if (!modal || !modalImage || !modalCaption || !closeButton) {
        return;
    }

    // Open image
    function openPreview(card) {

        const image = card.querySelector("img");
        const heading = card.querySelector("h3");

        if (!image) return;

        if (!image.complete) {
            image.addEventListener("load", () => {
                openPreview(card);
            }, { once: true });

            image.addEventListener("error", () => {
                alert("Image not found. Check the images folder.");
            }, { once: true });

            return;
        }

        if (image.naturalWidth === 0) {
            alert("Image not found. Check the image filename.");
            return;
        }

        modalImage.src = image.src;

        modalImage.alt = image.alt ||
            (heading ? heading.textContent.trim() : "Component image");

        modalCaption.textContent = heading
            ? heading.textContent.trim()
            : modalImage.alt;

        modal.classList.add("is-open");

        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeButton.focus();
    }

    // Close image
    function closePreview() {

        modal.classList.remove("is-open");

        modal.setAttribute("aria-hidden", "true");

        modalImage.src = "";

        document.body.style.overflow = "";
    }

    // Click each component card
    componentCards.forEach((card) => {

        card.setAttribute("role", "button");

        card.setAttribute("tabindex", "0");

        card.setAttribute(
            "aria-label",
            "View " +
            (card.querySelector("h3")?.textContent.trim() || "component") +
            " image"
        );

        card.addEventListener("click", () => {
            openPreview(card);
        });

        // Keyboard support
        card.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openPreview(card);
            }
        });
    });

    // Close button
    closeButton.addEventListener("click", closePreview);

    // Click outside image
    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closePreview();
        }
    });

    // ESC key closes popup
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("is-open")
        ) {
            closePreview();
        }
    });

});

function showContact() {
    document.getElementById("contactDetails")
        .classList.toggle("show");
}




function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting our Drill Detection System project website!";
}

// COMPONENT IMAGE POPUP

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");
    const closeButton = document.getElementById("modalClose");

    const cards = document.querySelectorAll("#components .card");

    if (!modal || !modalImage || !modalCaption || !closeButton) {
        console.error("Image popup HTML elements are missing.");
        return;
    }

    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            const image = card.querySelector("img");
            const heading = card.querySelector("h3");

            if (!image) return;

            modalImage.src = image.src;
            modalImage.alt = image.alt;

            modalCaption.textContent =
                heading ? heading.textContent : image.alt;

            modal.classList.add("is-open");
            document.body.style.overflow = "hidden";
        });

    });

    function closePopup() {
        modal.classList.remove("is-open");
        modalImage.src = "";
        document.body.style.overflow = "";
    }

    closeButton.addEventListener("click", closePopup);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closePopup();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closePopup();
        }
    });

});