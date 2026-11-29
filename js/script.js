
function setLight() {
    document.body.classList.add("light-mode");
}

function setDark() {
    document.body.classList.remove("light-mode");
}

function showMessage(name) {
    document.getElementById("message").innerText =
        name + " button clicked!";
}
