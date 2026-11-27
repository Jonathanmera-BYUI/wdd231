
import { discoverItems } from "../data/discover.mjs";

const discoverContainer = document.querySelector("#discoverContainer");

discoverItems.forEach((item) => {
    const card = document.createElement("article");
    card.classList.add("discover-card");

    card.innerHTML = `
        <h2>${item.name}</h2>
        <figure>
            <img
                src="images/${item.image}"
                alt="${item.name}"
                loading="lazy"
                width="300"
                height="200"
            >
        </figure>
        <address>${item.address}</address>
        <p>${item.description}</p>
        <button type="button">Learn More</button>
    `;

    discoverContainer.appendChild(card);
});


// Mobile navigation
const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");

menuButton.addEventListener("click", () => {
    mainNav.classList.toggle("open");
});


// Visitor message using localStorage
const visitorMessage = document.querySelector("#visitorMessage");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (!lastVisit) {
    visitorMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const elapsedTime = currentVisit - Number(lastVisit);
    const oneDay = 24 * 60 * 60 * 1000;

    if (elapsedTime < oneDay) {
        visitorMessage.textContent =
            "Back so soon! Awesome!";
    } else {
        const days = Math.floor(elapsedTime / oneDay);
        const dayWord = days === 1 ? "day" : "days";

        visitorMessage.textContent =
            `You last visited ${days} ${dayWord} ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);
