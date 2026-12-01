
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function sendMessage(event) {
    event.preventDefault();

    document.getElementById("response").textContent =
        "Thank you! Your message has been recorded in this demo.";

    event.target.reset();
}
