// script.js - un petit exemple d'interaction
document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("clickMe");
    button.addEventListener("click", () => {
        alert("Bravo ! Tu as cliqué sur le bouton !");
    });
});
