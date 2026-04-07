function goToLoading() {
    window.location.href = "loading.html";
}

function submitForm(event) {
    event.preventDefault();
    playSound();
    window.location.href = "thankyou.html";
}

function goHome() {
    window.location.href = "index.html";
}

function playSound() {
    var sound = document.getElementById("clickSound");
    if(sound) sound.play();
}