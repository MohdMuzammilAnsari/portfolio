document.addEventListener("DOMContentLoaded", function () {
    let header = document.querySelector("header");

    let button = document.createElement("button");
    button.textContent = "Click me";
    button.style.marginTop = "20px";
    button.style.padding = "10px 16px";
    button.style.border = "none";
    button.style.borderRadius = "8px";
    button.style.cursor = "pointer";
    button.style.backgroundColor = "#2563eb";
    button.style.color = "white";

    button.addEventListener("click", function () {
        alert("Hello! Thanks for visiting my portfolio.");
        button.textContent = "Thanks for clicking!";
    });

    header.appendChild(button);
});